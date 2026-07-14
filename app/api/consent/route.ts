import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { consentEvents } from "@/db/schema";
import { errorCode, log } from "@/lib/logger";

export const runtime = "nodejs";

/**
 * POST /api/consent — GDPR accountability record for cookie-banner decisions.
 * Fire-and-forget from the client: the cookie is the operative consent; this
 * row is the audit trail. Failures here must never affect the visitor.
 */
const consentEventSchema = z.object({
  visitorId: z.uuid(),
  policyVersion: z.string().max(20),
  categories: z.object({
    functional: z.literal(true),
    preferences: z.boolean(),
    statistics: z.boolean(),
    marketing: z.boolean(),
  }),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = consentEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  try {
    await db.insert(consentEvents).values({
      visitorId: parsed.data.visitorId,
      preferences: parsed.data.categories.preferences,
      statistics: parsed.data.categories.statistics,
      marketing: parsed.data.categories.marketing,
      policyVersion: parsed.data.policyVersion,
    });
  } catch (e) {
    // Log-and-degrade: the visitor's cookie still holds their choice.
    log.error("consent_record_failed", { code: errorCode(e) });
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
