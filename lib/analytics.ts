import { track } from "@vercel/analytics";

export type LeadEvent = "whatsapp_click" | "call_click" | "email_click" | "enquiry_submit";

export function trackLead(event: LeadEvent, location: string) {
  track(event, { location });
}
