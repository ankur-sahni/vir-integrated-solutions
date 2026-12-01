"use client";

import { useEffect, useRef, useState, type ComponentType, type FormEvent } from "react";
import type { FieldErrors } from "@/lib/enquiry";
import { trackLead } from "@/lib/analytics";
import { site, whatsappHref } from "@/config/site";
import { buttonClass } from "@/components/ui/button";
import {
  ArrowRightIcon,
  BuildingIcon,
  ChevronDownIcon,
  LayersIcon,
  LockIcon,
  MailIcon,
  MessageIcon,
  PhoneIcon,
  PinIcon,
  UserIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import "./form.css";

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
      <div className="cf-card p-8 lg:p-12" role="status">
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
    <form ref={formRef} onSubmit={onSubmit} onFocus={markStarted} noValidate className="cf-card flex flex-col p-5 sm:p-8 lg:p-10">
      <div className="mb-7 border-b border-navy/8 pb-6">
        <h3 className="font-display text-[1.25rem] font-semibold text-navy">Your project details</h3>
        <p className="mt-1 text-small text-navy/65">
          Fields marked <span className="text-blue">*</span> are required.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" icon={UserIcon} autoComplete="name" required error={errors.name} />
        <Field label="Company" name="company" icon={BuildingIcon} autoComplete="organization" required error={errors.company} />
        <Field label="Phone" name="phone" icon={PhoneIcon} type="tel" inputMode="tel" autoComplete="tel" required error={errors.phone} />
        <Field label="Email" name="email" icon={MailIcon} type="email" inputMode="email" autoComplete="email" error={errors.email} />

        <div className="cf-field sm:col-span-2">
          <Label htmlFor="requirement" required>
            Requirement
          </Label>
          <div className="cf-control">
            <LayersIcon size={18} className="cf-icon" />
            <select
              id="requirement"
              name="requirement"
              defaultValue={defaultRequirement}
              required
              aria-invalid={!!errors.requirement}
              aria-describedby={errors.requirement ? "requirement-error" : undefined}
              className="cf-input cf-select"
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
            <ChevronDownIcon size={18} className="cf-chevron" />
          </div>
          {errors.requirement && <ErrorText id="requirement-error">{errors.requirement}</ErrorText>}
        </div>

        <Field label="City" name="city" icon={PinIcon} autoComplete="address-level2" className="sm:col-span-2" error={errors.city} />

        <div className="cf-field sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <div className="cf-control">
            <MessageIcon size={18} className="cf-icon cf-icon-top" />
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Devices, quantities, timeline. Anything that helps."
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="cf-input cf-textarea"
            />
          </div>
          {errors.message && <ErrorText id="message-error">{errors.message}</ErrorText>}
        </div>

        {/* Honeypot: hidden from people, often filled by bots. */}
        <div className="absolute -left-[9999px]" aria-hidden>
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "group disabled:opacity-60")}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowRightIcon size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <p className="inline-flex items-center gap-2 text-small text-navy/70" aria-live="polite">
          <LockIcon size={16} className="shrink-0 text-blue" />
          {status === "error" ? "Something went wrong. Please call or WhatsApp us." : "We never share your details."}
        </p>
      </div>
    </form>
  );
}

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-small font-medium text-navy">
      {children}
      {required && (
        <span className="ml-0.5 text-blue" aria-hidden>
          *
        </span>
      )}
    </label>
  );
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
  icon: ComponentType<{ size?: number; className?: string }>;
  type?: string;
  inputMode?: "tel" | "email" | "text";
  autoComplete?: string;
  required?: boolean;
  className?: string;
  error?: string;
};

function Field({ label, name, icon: Icon, type = "text", inputMode, autoComplete, required, className = "", error }: FieldProps) {
  return (
    <div className={`cf-field ${className}`}>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <div className="cf-control">
        <Icon size={18} className="cf-icon" />
        <input
          id={name}
          name={name}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className="cf-input"
        />
      </div>
      {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
    </div>
  );
}
