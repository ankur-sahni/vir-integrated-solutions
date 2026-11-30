"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { NavEntry } from "@/config/nav";
import { site, telHref, whatsappHref } from "@/config/site";
import { Logo } from "./Logo";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { ChevronDownIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

export function MobileMenu({ tone, nav }: { tone: "light" | "dark"; nav: NavEntry[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const trigger = triggerRef.current;
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter(
        (el) => el.offsetParent !== null,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const ink = tone === "dark" ? "text-white" : "text-navy";

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className={`inline-flex size-11 items-center justify-center rounded-control lg:hidden ${ink}`}
      >
        <MenuIcon size={24} />
      </button>

      {open &&
        createPortal(
          <div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="mobile-menu fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white lg:hidden"
          >
            <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
              <Logo tone="light" size={44} onNavigate={close} />
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="inline-flex size-11 items-center justify-center rounded-control text-navy"
              >
                <CloseIcon size={24} />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-x flex-1 pt-4 pb-8">
              <ul className="divide-y divide-[var(--hairline)]">
                {nav.map((item, i) => (
                  <li key={item.label} className="mobile-menu-item" style={{ "--i": i } as React.CSSProperties}>
                    {item.menu ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={expanded === item.label}
                          aria-controls={`m-${item.label}`}
                          onClick={() => setExpanded((x) => (x === item.label ? null : item.label))}
                          className="flex min-h-16 w-full items-center justify-between font-display text-2xl font-semibold tracking-[-0.02em] text-navy"
                        >
                          {item.label}
                          <ChevronDownIcon
                            size={22}
                            className={`text-blue transition-transform duration-300 ${expanded === item.label ? "rotate-180" : ""}`}
                          />
                        </button>
                        <div
                          id={`m-${item.label}`}
                          className={`grid transition-[grid-template-rows] duration-450 ease-out-expo ${expanded === item.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                        >
                          <ul className="overflow-hidden" inert={expanded !== item.label}>
                            {item.menu.items.map((sub) => (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={close}
                                  className="flex min-h-11 items-center py-1.5 text-[1.0625rem] text-navy/75"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                            <li className="pb-4">
                              <Link href={item.menu.allHref} onClick={close} className="flex min-h-11 items-center font-medium text-blue">
                                {item.menu.allLabel}
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={close}
                        className="flex min-h-16 items-center font-display text-2xl font-semibold tracking-[-0.02em] text-navy"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="container-x grid shrink-0 grid-cols-2 gap-3 pt-2 pb-[max(20px,env(safe-area-inset-bottom))]">
              <TrackedLink href={telHref(site.phones[0])} event="call_click" location="mobile-menu" className={buttonClass("secondary", "lg")}>
                <PhoneIcon size={18} />
                Call now
              </TrackedLink>
              <TrackedLink href={whatsappHref()} event="whatsapp_click" location="mobile-menu" className={buttonClass("whatsapp", "lg")}>
                <WhatsAppIcon size={18} />
                WhatsApp
              </TrackedLink>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
