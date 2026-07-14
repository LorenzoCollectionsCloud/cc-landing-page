import { log } from "@/lib/logger";

/**
 * Isolated notification module. The rest of the system depends ONLY on this
 * interface — swapping the destination (Caspio, a CRM, transactional email)
 * must never require touching the API route or the database layer.
 *
 * Contract with the caller (app/api/leads/route.ts):
 *  - The lead is ALREADY persisted before notify() is called.
 *  - notify() must never throw; report failure via { ok: false }.
 *  - On failure the lead's `notified_at` stays NULL, which is the
 *    reprocessing queue (`SELECT ... WHERE notified_at IS NULL`).
 */

export type LeadNotification = {
  leadId: string;
  name: string;
  email: string;
  company: string;
  sourcePath?: string | null;
};

export type NotifyResult = { ok: true } | { ok: false; error: string };

export interface LeadNotifier {
  notify(lead: LeadNotification): Promise<NotifyResult>;
}

/**
 * TODO(notifications): connect the real destination here.
 * Pending business decision — candidates: Caspio, a CRM, or a transactional
 * email provider (e.g. Resend/Postmark). Implement a new class satisfying
 * `LeadNotifier`, wire any API keys through env vars, and swap the export
 * below. Nothing else in the codebase needs to change.
 */
class StubLeadNotifier implements LeadNotifier {
  async notify(lead: LeadNotification): Promise<NotifyResult> {
    // Deliberately logs only the id — the stub must not leak PII into logs.
    log.info("lead_notification_stub", { leadId: lead.leadId });
    return { ok: true };
  }
}

export const leadNotifier: LeadNotifier = new StubLeadNotifier();
