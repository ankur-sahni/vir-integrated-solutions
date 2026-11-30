"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { FieldErrors } from "@/lib/enquiry";
import { trackLead } from "@/lib/analytics";
import { site, whatsappHref } from "@/config/site";
import { buttonClass } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";

type Status = "idle" | "sending" | "sent" | "error";

type Props = {
  options: string[];
  defaultRequirement?: string;
  pageName: string;
  /** Maps `?for=` keys to Requirement options, so links from other pages arrive pre-selected. */
  presets?: Record<string, string>;
};

export function ContactForm({ options, defaultRequirement = "", pageName, presets }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("for");
    const select = formRef.current?.elements.namedItem("requirement");
    if (key && presets?.[key] && select instanceof HTMLSelectElement) select.value = presets[key];
  }, [presets]);

  // The validator (zod) loads when someone starts filling the form, keeping it out of first load.
  const loadValidator = () => import("@/lib/enquiry");

  const markStarted = () => {
    if (startedAt.current) return;
    startedAt.current = Date.now();
    void loadValidator();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { validate, whatsappSummary } = await loadValidator();
    const raw = Object.fromEntries(new FormData(form)) as Record<string, unknown>;
    raw.startedAt = startedAt.current || Date.now();
    const { data, errors: found } = validate(raw);
    if (!data) {
      setErrors(found);
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = (await res.json()) as { ok: boolean; fallback?: string; errors?: FieldErrors };
      if (body.ok) {
        trackLead("enquiry_submit", pageName);
        setStatus("sent");
        return;
      }
      if (body.errors) {
        setErrors(body.errors);
        setStatus("idle");
        return;
      }
      if (body.fallback === "whatsapp") {
        trackLead("whatsapp_click", "form-fallback");
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappSummary(data))}`, "_blank", "noopener");
        setStatus("sent");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-panel bg-white p-8 shadow-md lg:p-12" role="status">
        <h3 className="text-h3 text-navy">Thanks, we&apos;ll call you within one business day.</h3>
        <p className="mt-3 text-navy/70">Need us sooner? Message us on WhatsApp.</p>
        <a href={whatsappHref(pageName)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg", "mt-8")}>
          <WhatsAppIcon size={20} />
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={markStarted} noValidate className="rounded-panel bg-white p-6 shadow-md sm:p-8 lg:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Company" name="company" autoComplete="organization" required error={errors.company} />
        <Field label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required error={errors.phone} />
        <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" error={errors.email} />

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="requirement" className="text-small font-medium text-navy">
            Requirement <span className="text-blue" aria-hidden>*</span>
          </label>
          <select
            id="requirement"
            name="requirement"
            defaultValue={defaultRequirement}
            required
            aria-invalid={!!errors.requirement}
            aria-describedby={errors.requirement ? "requirement-error" : undefined}
            className={inputClass(!!errors.requirement)}
          >
            <option value="" disabled>
              Choose one
            </option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errors.requirement && <ErrorText id="requirement-error">{errors.requirement}</ErrorText>}
        </div>

        <Field label="City" name="city" autoComplete="address-level2" className="sm:col-span-2" error={errors.city} />

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="message" className="text-small font-medium text-navy">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputClass(!!errors.message)} h-auto resize-y py-3`}
          />
          {errors.message && <ErrorText id="message-error">{errors.message}</ErrorText>}
        </div>

        {/* Honeypot: hidden from people, often filled by bots. */}
        <div className="absolute -left-[9999px]" aria-hidden>
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "disabled:opacity-60")}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-small text-navy/60" aria-live="polite">
          {status === "error" ? "Something went wrong. Please call or WhatsApp us." : "We never share your details."}
        </p>
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return [
    "h-12 w-full rounded-control border bg-white px-4 text-base text-navy transition-[border-color,box-shadow] duration-200",
    "focus:border-blue focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--blue)_18%,transparent)] focus:outline-none",
    invalid ? "border-navy ring-1 ring-navy" : "border-navy/15",
  ].join(" ");
}

function ErrorText({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="text-small text-navy">
      <span className="mr-1.5 inline-block size-1.5 -translate-y-0.5 rounded-full bg-blue" aria-hidden />
      {children}
    </p>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  inputMode?: "tel" | "email" | "text";
  autoComplete?: string;
  required?: boolean;
  className?: string;
  error?: string;
};

function Field({ label, name, type = "text", inputMode, autoComplete, required, className = "", error }: FieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={name} className="text-small font-medium text-navy">
        {label}
        {required && (
          <span className="ml-0.5 text-blue" aria-hidden>
            *
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
      />
      {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
    </div>
  );
}
