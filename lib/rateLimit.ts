import { createHash } from "node:crypto";
import { and, count, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { leads } from "@/db/schema";

/**
 * DB-backed rate limiting: counts recent leads from the same (hashed) IP.
 * Deliberately no extra infra (Redis etc.) — at lead-form volume, one indexed
 * COUNT query is plenty, and the data lives where the leads live.
 */
const WINDOW_MINUTES = 60;
const MAX_PER_WINDOW = 5;

/** Salted one-way hash. The raw IP is never stored or logged (GDPR). */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function clientIp(req: Request): string {
  // Vercel sets x-forwarded-for; first entry is the client.
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

/** True if this ipHash is over the limit. Fails OPEN: if the check itself
 * errors the caller proceeds — never lose a legitimate lead because the
 * rate limiter hiccuped (the insert has its own error handling). */
export async function isRateLimited(ipHash: string): Promise<boolean> {
  const since = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000);
  const [row] = await db
    .select({ n: count() })
    .from(leads)
    .where(and(eq(leads.ipHash, ipHash), gt(leads.createdAt, since)));
  return (row?.n ?? 0) >= MAX_PER_WINDOW;
}
