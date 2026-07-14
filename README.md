# cc-landing-page

Public marketing site for **Collections Cloud** (collectionscloud.org) — credit control & debt recovery SaaS for UK SMEs. Next.js replacement for the previous WordPress site.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** (CSS-first config in `app/globals.css` via `@theme`)
- **Supabase Postgres** (leads + cookie-consent records) via **Drizzle ORM** (`postgres-js` driver, transaction pooler, `prepare: false`)
- **Zod** validation shared between client and server
- Hosting: **Vercel**

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values (see comments in the file)
npm run dev
```

Database migrations (once `db/schema.ts` exists):

```bash
npx drizzle-kit generate   # generate SQL migration from schema changes
npx drizzle-kit migrate    # apply migrations to the database
```

## Project layout

| Path | Purpose |
|---|---|
| `app/` | Routes (App Router). `app/api/leads` is the only dynamic endpoint; everything else is static. |
| `components/` | UI: `cta/` (single Free Trial CTA), `layout/`, `consent/` (cookie banner), `forms/`, `seo/`, `sections/` |
| `content/` | Typed page copy (FAQs, testimonials, integrations) — edit copy here, not in JSX |
| `db/` | Drizzle schema, client and migrations |
| `lib/` | `validation/` (Zod), `notifications/` (lead notifier), `seo/` (metadata helper), logging, rate limiting |

## Conventions

- **Single primary CTA**: every page funnels to "Start Your Free Trial" (`/free-trial`). No competing CTAs.
- **Consent-first tracking**: no third-party script loads before explicit cookie consent (default deny).
- **Leads are never lost**: the lead row is written before any notification fires; failed notifications are recoverable via `notified_at IS NULL`.
- **No PII in logs**: server logs carry ids and error codes, never names/emails/IPs in clear text.
