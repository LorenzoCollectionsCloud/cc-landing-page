import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { consentEvents, leads } from "@/db/schema";
import { parseConsent } from "@/lib/consent";
import { errorCode, log } from "@/lib/logger";
import { leadNotifier } from "@/lib/notifications/leadNotifier";
import { clientIp, hashIp, isRateLimited } from "@/lib/rateLimit";
import {
  attributionSchema,
  leadSchema,
  toFieldErrors,
  type LeadFieldErrors,
} from "@/lib/validation/lead";

export const runtime = "nodejs";

/* ---------------------------------------------------------------------------
 * POST /api/leads — the single entry point of the Free Trial funnel.
 *
 * Accepts BOTH application/json (the enhanced client form) and
 * application/x-www-form-urlencoded (the no-JS fallback: a plain HTML form
 * posts here directly and we answer with redirects instead of JSON).
 *
 * Error-handling contract:
 *  - Validation errors    → 422 { fieldErrors } / redirect ?error=validation
 *  - Rate limited         → 429 { formError }   / redirect ?error=rate
 *  - DB down (post-retry) → 503 { formError }   / redirect ?error=server
 *  - Duplicate email      → treated as SUCCESS (idempotent; nothing leaked)
 *  - Notification failure → still SUCCESS; lead stays queued for reprocess
 * ------------------------------------------------------------------------- */

const PG_UNIQUE_VIOLATION = "23505";
/** Transient network/availability errors worth one retry with backoff. */
const TRANSIENT_CODES = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "ETIMEDOUT",
  "ENOTFOUND",
  "CONNECT_TIMEOUT",
  "CONNECTION_ENDED",
  "CONNECTION_CLOSED",
  "CONNECTION_DESTROYED",
  "57P01", // admin_shutdown
  "53300", // too_many_connections
]);

type ParsedBody = {
  values: { name: string; email: string; company: string };
  honeypot: string;
  attribution: Record<string, string | undefined>;
  isFormPost: boolean;
};

async function parseBody(req: Request): Promise<ParsedBody | null> {
  const contentType = req.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("application/json")) {
      const data = await req.json();
      return {
        values: {
          name: String(data.name ?? ""),
          email: String(data.email ?? ""),
          company: String(data.company ?? ""),
        },
        honeypot: String(data.website ?? ""),
        attribution: {
          sourcePath: data.sourcePath ? String(data.sourcePath) : undefined,
          utmSource: data.utmSource ? String(data.utmSource) : undefined,
          utmMedium: data.utmMedium ? String(data.utmMedium) : undefined,
          utmCampaign: data.utmCampaign ? String(data.utmCampaign) : undefined,
          utmTerm: data.utmTerm ? String(data.utmTerm) : undefined,
          utmContent: data.utmContent ? String(data.utmContent) : undefined,
        },
        isFormPost: false,
      };
    }
    // No-JS fallback: classic form post.
    const form = await req.formData();
    const referer = req.headers.get("referer");
    let sourcePath: string | undefined;
    if (referer) {
      try {
        sourcePath = new URL(referer).pathname;
      } catch {
        /* ignore bad referer */
      }
    }
    return {
      values: {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        company: String(form.get("company") ?? ""),
      },
      honeypot: String(form.get("website") ?? ""),
      attribution: { sourcePath },
      isFormPost: true,
    };
  } catch {
    return null; // malformed body
  }
}

function jsonError(
  status: number,
  body: { fieldErrors?: LeadFieldErrors; formError?: string }
) {
  return NextResponse.json({ ok: false, ...body }, { status });
}

function redirectTo(req: Request, path: string) {
  return NextResponse.redirect(new URL(path, req.url), 303);
}

async function insertLeadOnce(input: {
  name: string;
  email: string;
  company: string;
  attribution: Record<string, string | undefined>;
  marketingConsent: boolean;
  consentSnapshot: {
    visitorId: string;
    preferences: boolean;
    statistics: boolean;
    marketing: boolean;
    policyVersion: string;
  } | null;
  ipHash: string;
}): Promise<string> {
  // One transaction: consent snapshot (if any) + lead referencing it. If the
  // lead insert fails, no orphan consent row is left behind.
  return db.transaction(async (tx) => {
    let consentId: string | null = null;
    if (input.consentSnapshot) {
      const [c] = await tx
        .insert(consentEvents)
        .values(input.consentSnapshot)
        .returning({ id: consentEvents.id });
      consentId = c?.id ?? null;
    }
    const [lead] = await tx
      .insert(leads)
      .values({
        name: input.name,
        email: input.email,
        company: input.company,
        sourcePath: input.attribution.sourcePath,
        utmSource: input.attribution.utmSource,
        utmMedium: input.attribution.utmMedium,
        utmCampaign: input.attribution.utmCampaign,
        utmTerm: input.attribution.utmTerm,
        utmContent: input.attribution.utmContent,
        marketingConsent: input.marketingConsent,
        consentId,
        ipHash: input.ipHash,
      })
      .returning({ id: leads.id });
    return lead!.id;
  });
}

export async function POST(req: Request) {
  const parsed = await parseBody(req);
  if (!parsed) {
    return jsonError(400, { formError: "We couldn't read that submission. Please try again." });
  }
  const { values, honeypot, attribution, isFormPost } = parsed;

  // 1. Honeypot: bots fill the invisible "website" field. Answer with a fake
  //    success so the bot learns nothing; insert nothing.
  if (honeypot.trim() !== "") {
    log.warn("lead_honeypot_triggered", { path: attribution.sourcePath ?? null });
    return isFormPost
      ? redirectTo(req, "/free-trial/success")
      : NextResponse.json({ ok: true });
  }

  // 2. Authoritative validation (client validation is UX only).
  const result = leadSchema.safeParse(values);
  if (!result.success) {
    const fieldErrors = toFieldErrors(result.error);
    log.info("lead_validation_failed", { fields: Object.keys(fieldErrors).join(",") });
    return isFormPost
      ? redirectTo(req, "/free-trial?error=validation")
      : jsonError(422, { fieldErrors });
  }
  const attr = attributionSchema.safeParse(attribution);
  const safeAttribution = attr.success ? attr.data : {};

  // 3. Rate limiting by hashed IP. Fails open (see lib/rateLimit.ts).
  const ipHash = hashIp(clientIp(req));
  try {
    if (await isRateLimited(ipHash)) {
      log.warn("lead_rate_limited", {});
      return isFormPost
        ? redirectTo(req, "/free-trial?error=rate")
        : jsonError(429, {
            formError:
              "Too many submissions from your network. Please wait an hour and try again, or email info@collectionscloud.org.",
          });
    }
  } catch (e) {
    log.warn("lead_rate_limit_check_failed", { code: errorCode(e) });
  }

  // 4. Consent snapshot from the first-party cookie (server-readable).
  const cookieHeader = req.headers.get("cookie") ?? "";
  const rawConsent = cookieHeader
    .split("; ")
    .find((c) => c.startsWith("cc_consent="))
    ?.slice("cc_consent=".length);
  const consent = parseConsent(rawConsent);

  // 5. Persist the lead — retry ONCE on transient failures with a short
  //    backoff, then give a clear 503. The lead is the source of truth; only
  //    after it is safely stored do we attempt any notification.
  let leadId: string | null = null;
  let duplicate = false;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      leadId = await insertLeadOnce({
        ...result.data,
        attribution: safeAttribution,
        marketingConsent: consent?.categories.marketing ?? false,
        consentSnapshot: consent
          ? {
              visitorId: consent.visitorId,
              preferences: consent.categories.preferences,
              statistics: consent.categories.statistics,
              marketing: consent.categories.marketing,
              policyVersion: consent.policyVersion,
            }
          : null,
        ipHash,
      });
      break;
    } catch (e) {
      const code = errorCode(e);
      if (code === PG_UNIQUE_VIOLATION) {
        // Same email already registered: idempotent success. No DB details
        // leak to the user, and we avoid confirming account existence loudly.
        duplicate = true;
        log.info("lead_duplicate_email", {});
        break;
      }
      if (TRANSIENT_CODES.has(code) && attempt === 0) {
        log.warn("lead_insert_retrying", { code });
        await new Promise((r) => setTimeout(r, 400));
        continue;
      }
      log.error("lead_insert_failed", { code });
      return isFormPost
        ? redirectTo(req, "/free-trial?error=server")
        : jsonError(503, {
            formError:
              "We couldn't save your request right now. Your details were NOT lost from this page — please press \"Try again\" in a moment.",
          });
    }
  }

  // 6. Notification — fire AFTER persistence, failure is non-fatal by design.
  if (leadId) {
    try {
      const notifyResult = await leadNotifier.notify({
        leadId,
        ...result.data,
        sourcePath: safeAttribution.sourcePath ?? null,
      });
      if (notifyResult.ok) {
        await db
          .update(leads)
          .set({ notifiedAt: sql`now()`, status: "notified" })
          .where(eq(leads.id, leadId));
      } else {
        log.error("lead_notify_failed", { leadId, reason: notifyResult.error });
      }
    } catch (e) {
      // Belt and braces: even a notifier that violates its no-throw contract
      // cannot break the user's successful submission.
      log.error("lead_notify_threw", { leadId, code: errorCode(e) });
    }
  }

  log.info("lead_created", { leadId, duplicate });
  return isFormPost
    ? redirectTo(req, "/free-trial/success")
    : NextResponse.json({ ok: true });
}
