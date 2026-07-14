/**
 * Structured JSON logging for server code (readable in Vercel's log drain).
 *
 * GDPR rule of thumb enforced here by convention: log EVENTS and IDS, never
 * PERSONS. Allowed: lead ids, visitor ids, error codes, paths, counts.
 * NEVER log: names, emails, company names, raw IPs, form payloads.
 */

type LogFields = Record<string, string | number | boolean | null | undefined>;

function emit(level: "info" | "warn" | "error", event: string, fields: LogFields) {
  const line = JSON.stringify({
    level,
    event,
    ts: new Date().toISOString(),
    ...fields,
  });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const log = {
  info: (event: string, fields: LogFields = {}) => emit("info", event, fields),
  warn: (event: string, fields: LogFields = {}) => emit("warn", event, fields),
  error: (event: string, fields: LogFields = {}) => emit("error", event, fields),
};

/** Extract a safe, loggable code/message from unknown errors — no payloads. */
export function errorCode(e: unknown): string {
  if (e && typeof e === "object") {
    const anyE = e as { code?: unknown; name?: unknown };
    if (typeof anyE.code === "string") return anyE.code;
    if (typeof anyE.name === "string") return anyE.name;
  }
  return "unknown";
}
