import * as z from "zod/mini";

// Indian mobile or landline: optional +91/0 prefix, then 10 digits.
const PHONE = /^(?:\+?91|0)?[6-9]\d{9}$|^(?:\+?91|0)?[1-9]\d{9}$/;

export const MIN_FILL_MS = 3000;

const TEXT_FIELDS = ["name", "company", "phone", "email", "requirement", "city", "message", "website"] as const;

export const enquirySchema = z.object({
  name: z.string().check(z.minLength(2, { error: "Please enter your name." }), z.maxLength(80)),
  company: z.string().check(z.minLength(2, { error: "Please enter your company." }), z.maxLength(120)),
  phone: z.string().check(z.regex(PHONE, { error: "Please enter a valid Indian phone number." })),
  email: z.union([z.literal(""), z.email({ error: "Please enter a valid email or leave it blank." })]),
  requirement: z.string().check(z.minLength(1, { error: "Please choose a requirement." }), z.maxLength(80)),
  city: z.string().check(z.maxLength(80)),
  message: z.string().check(z.maxLength(1000, { error: "Please keep the message under 1000 characters." })),
  website: z.string(),
  startedAt: z.number(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

/** Normalise raw form values (trim, compact phone) before validation. */
export function normalise(raw: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) out[k] = typeof v === "string" ? v.trim() : v;
  // An unselected <select> is absent from FormData; treat missing text fields as empty.
  for (const k of TEXT_FIELDS) out[k] ??= "";
  if (typeof out.phone === "string") out.phone = out.phone.replace(/[\s()-]/g, "");
  return out;
}

export function validate(raw: Record<string, unknown>) {
  const result = enquirySchema.safeParse(normalise(raw));
  if (result.success) return { data: result.data, errors: null };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof Enquiry;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}

export function whatsappSummary(e: Enquiry) {
  return [
    `Enquiry: ${e.requirement}`,
    `Name: ${e.name}`,
    `Company: ${e.company}`,
    `Phone: ${e.phone}`,
    e.email && `Email: ${e.email}`,
    e.city && `City: ${e.city}`,
    e.message && `Message: ${e.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}
