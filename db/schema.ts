import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * One row per consent decision (accept/reject/change) made in the cookie
 * banner. `visitorId` is an anonymous first-party id stored in a functional
 * cookie — it never identifies a person by itself.
 */
export const consentEvents = pgTable(
  "consent_events",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    visitorId: uuid("visitor_id").notNull(),
    functional: boolean("functional").notNull().default(true),
    preferences: boolean("preferences").notNull().default(false),
    statistics: boolean("statistics").notNull().default(false),
    marketing: boolean("marketing").notNull().default(false),
    // Version of the cookie/privacy policy text the user actually saw.
    policyVersion: text("policy_version").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("consent_events_visitor_idx").on(t.visitorId, t.createdAt)]
  // RLS with no policies: Supabase's auto-generated REST API (anon key) can
  // never read these rows; our server connects as table owner and bypasses it.
).enableRLS();

/**
 * Source of truth for Free Trial leads. A lead is written BEFORE any
 * notification fires; `notifiedAt IS NULL` marks rows whose notification
 * failed or is pending, so they can be reprocessed — a lead is never lost.
 */
export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    name: text("name").notNull(),
    email: text("email").notNull(),
    company: text("company").notNull(),

    // Attribution (functional data: needed to fulfil the requested service).
    sourcePath: text("source_path"),
    utmSource: text("utm_source"),
    utmMedium: text("utm_medium"),
    utmCampaign: text("utm_campaign"),
    utmTerm: text("utm_term"),
    utmContent: text("utm_content"),

    // Consent snapshot at conversion time.
    marketingConsent: boolean("marketing_consent").notNull().default(false),
    consentId: uuid("consent_id").references(() => consentEvents.id),

    // Salted SHA-256 of the submitter's IP, for rate limiting. Raw IPs are
    // never stored (GDPR data minimisation).
    ipHash: text("ip_hash"),

    status: text("status").notNull().default("new"),
    notifiedAt: timestamp("notified_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    // Case-insensitive uniqueness: a duplicate submit is answered with the
    // same success message, never a DB error surfaced to the user.
    uniqueIndex("leads_email_lower_idx").on(sql`lower(${t.email})`),
    index("leads_ip_hash_created_idx").on(t.ipHash, t.createdAt),
    // Reprocessing queue for failed notifications.
    index("leads_notified_at_idx")
      .on(t.createdAt)
      .where(sql`${t.notifiedAt} IS NULL`),
  ]
).enableRLS();

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
export type ConsentEvent = typeof consentEvents.$inferSelect;
export type NewConsentEvent = typeof consentEvents.$inferInsert;
