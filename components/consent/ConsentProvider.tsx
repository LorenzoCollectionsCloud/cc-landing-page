"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_DAYS,
  CONSENT_POLICY_VERSION,
  parseConsent,
  serializeConsent,
  type ConsentCategories,
  type ConsentState,
} from "@/lib/consent";

type ConsentContextValue = {
  /** null = no valid decision stored (default deny). */
  consent: ConsentState | null;
  /** False during SSR/hydration — nothing consent-dependent may render yet. */
  ready: boolean;
  bannerOpen: boolean;
  openBanner: () => void;
  save: (categories: ConsentCategories) => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

/* The consent cookie as an external store: reads stay in sync everywhere and
 * there is no setState-in-effect. The server snapshot is "no cookie", which
 * is exactly the default-deny posture we want for SSR output. */
const CHANGE_EVENT = "cc:consent-change";

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  return () => window.removeEventListener(CHANGE_EVENT, cb);
}

function getCookieSnapshot(): string {
  return (
    document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
      ?.slice(CONSENT_COOKIE.length + 1) ?? ""
  );
}

function writeCookie(state: ConsentState) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${CONSENT_COOKIE}=${serializeConsent(state)}; path=/; ` +
    `max-age=${CONSENT_MAX_AGE_DAYS * 24 * 3600}; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const rawCookie = useSyncExternalStore(subscribe, getCookieSnapshot, () => "");
  // true once hydrated on the client, false in SSR output.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const consent = useMemo(() => parseConsent(rawCookie || null), [rawCookie]);
  const [forcedOpen, setForcedOpen] = useState(false);

  const save = useCallback(
    (categories: ConsentCategories) => {
      const prev = parseConsent(getCookieSnapshot() || null);
      const state: ConsentState = {
        visitorId: prev?.visitorId ?? crypto.randomUUID(),
        categories,
        policyVersion: CONSENT_POLICY_VERSION,
        decidedAt: new Date().toISOString(),
      };
      writeCookie(state);
      setForcedOpen(false);

      // Consent record for GDPR accountability. Fire-and-forget: a failure
      // here must never block the user (the cookie is the operative record;
      // the DB row is the audit trail).
      fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
        keepalive: true,
      }).catch(() => {});

      // If a previously granted tracking category was revoked, reload so
      // already-loaded third-party scripts are actually unloaded.
      if (
        prev &&
        ((prev.categories.statistics && !categories.statistics) ||
          (prev.categories.marketing && !categories.marketing))
      ) {
        window.location.reload();
      }
    },
    []
  );

  const value = useMemo(
    () => ({
      consent,
      ready,
      bannerOpen: ready && (forcedOpen || consent === null),
      openBanner: () => setForcedOpen(true),
      save,
    }),
    [consent, ready, forcedOpen, save]
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>");
  return ctx;
}
