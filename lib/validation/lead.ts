import { z } from "zod";

/**
 * Single source of truth for lead validation — imported by BOTH the client
 * form (instant per-field feedback) and the API route (authoritative check).
 * Keep messages user-facing: they are shown next to the fields verbatim.
 */
export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name looks too long — 100 characters max."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(200, "Email looks too long — 200 characters max.")
    .pipe(z.email("Please enter a valid work email address.")),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(150, "Company name looks too long — 150 characters max."),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** Optional attribution accepted alongside the lead. Everything is clamped:
 * attribution must never make a submission fail. */
export const attributionSchema = z.object({
  sourcePath: z.string().max(300).optional(),
  utmSource: z.string().max(200).optional(),
  utmMedium: z.string().max(200).optional(),
  utmCampaign: z.string().max(200).optional(),
  utmTerm: z.string().max(200).optional(),
  utmContent: z.string().max(200).optional(),
});

export type LeadFieldErrors = Partial<Record<keyof LeadInput, string>>;

/** Map a Zod error to { field: firstMessage } — same shape on client and server. */
export function toFieldErrors(error: z.ZodError): LeadFieldErrors {
  const out: LeadFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof LeadInput | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
