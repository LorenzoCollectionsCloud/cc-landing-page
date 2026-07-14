/**
 * Cookie-consent model shared by the banner (client), the tracking loader and
 * the API routes (server). Framework-agnostic: no React, no DB imports.
 */

export const CONSENT_COOKIE = "cc_consent";
/** Bump when the cookie/privacy policy text changes materially — the banner
 * re-appears for everyone so consent is re-collected against the new text. */
export const CONSENT_POLICY_VERSION = "2026-07";
export const CONSENT_MAX_AGE_DAYS = 365;

export type ConsentCategories = {
  /** Always true — strictly necessary for the requested service. */
  functional: true;
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
};

export type ConsentState = {
  /** Anonymous first-party visitor id (uuid). Functional: lets us link a
   * lead to its consent record; identifies a browser, not a person. */
  visitorId: string;
  categories: ConsentCategories;
  policyVersion: string;
  /** ISO timestamp of the decision. */
  decidedAt: string;
};

export const REJECT_ALL: ConsentCategories = {
  functional: true,
  preferences: false,
  statistics: false,
  marketing: false,
};

export const ACCEPT_ALL: ConsentCategories = {
  functional: true,
  preferences: true,
  statistics: true,
  marketing: true,
};

/**
 * Parse the raw cookie value. Returns null for anything invalid or from an
 * older policy version — treated exactly like "never consented" (default
 * deny), so a corrupt cookie can never enable tracking.
 */
export function parseConsent(raw: string | undefined | null): ConsentState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(decodeURIComponent(raw));
    if (
      typeof data !== "object" ||
      data === null ||
      typeof data.visitorId !== "string" ||
      typeof data.decidedAt !== "string" ||
      data.policyVersion !== CONSENT_POLICY_VERSION ||
      typeof data.categories !== "object" ||
      data.categories === null
    ) {
      return null;
    }
    const c = data.categories;
    return {
      visitorId: data.visitorId,
      decidedAt: data.decidedAt,
      policyVersion: data.policyVersion,
      categories: {
        functional: true,
        preferences: c.preferences === true,
        statistics: c.statistics === true,
        marketing: c.marketing === true,
      },
    };
  } catch {
    return null;
  }
}

export function serializeConsent(state: ConsentState): string {
  return encodeURIComponent(JSON.stringify(state));
}
