import { Resend } from "resend";
import { requirementOptions } from "@/config/enquiry";
import { MIN_FILL_MS, validate } from "@/lib/enquiry";
import { site } from "@/config/site";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validate(body);
  if (!data) return Response.json({ ok: false, errors }, { status: 400 });
  if (!requirementOptions.includes(data.requirement)) {
    return Response.json({ ok: false, errors: { requirement: "Please choose a requirement." } }, { status: 400 });
  }

  // Bots fill the hidden field or submit instantly; answer as if it worked so they learn nothing.
  if (data.website || Date.now() - data.startedAt < MIN_FILL_MS) return Response.json({ ok: true });

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    return Response.json({ ok: false, fallback: "whatsapp" }, { status: 503 });
  }

  const lines = [
    ["Requirement", data.requirement],
    ["Name", data.name],
    ["Company", data.company],
    ["Phone", data.phone],
    ["Email", data.email],
    ["City", data.city],
    ["Message", data.message],
  ].filter(([, v]) => v);

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: ENQUIRY_FROM_EMAIL,
    to: ENQUIRY_TO_EMAIL,
    replyTo: data.email || undefined,
    subject: `Website enquiry: ${data.requirement} — ${data.company}`,
    text: `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nSent from the ${site.name} website.`,
  });

  if (error) return Response.json({ ok: false, fallback: "whatsapp" }, { status: 502 });
  return Response.json({ ok: true });
}
