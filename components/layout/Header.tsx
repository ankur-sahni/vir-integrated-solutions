"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavEntry } from "@/config/nav";
import { whatsappHref } from "@/config/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { buttonClass } from "@/components/ui/button";
import { ChevronDownIcon, ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";

const CLOSE_DELAY = 140;

export function Header({ nav }: { nav: NavEntry[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      navRef.current?.querySelector<HTMLButtonElement>(`[data-trigger="${openMenu}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openMenu]);

  const solid = scrolled || openMenu !== null;
  const tone = solid ? "light" : "dark";

  const hoverOpen = (label: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY);
  };

  return (
    <header
      className={[
        "sticky top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow,backdrop-filter] duration-300",
        solid
          ? "bg-white/85 shadow-[inset_0_-1px_0_var(--hairline)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="container-x flex h-full items-center justify-between gap-6">
        <Logo tone={tone} size={44} />

        <nav ref={navRef} aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-1">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative flex h-full items-center"
                onPointerEnter={item.menu ? hoverOpen(item.label) : undefined}
                onPointerLeave={item.menu ? hoverClose : undefined}
              >
                {item.menu ? (
                  <>
                    <button
                      type="button"
                      data-trigger={item.label}
                      aria-expanded={openMenu === item.label}
                      aria-controls={`menu-${item.label}`}
                      onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                      className={navLinkClass(tone, isActive(pathname, item.href))}
                    >
                      {item.label}
                      <ChevronDownIcon
                        size={16}
                        className={`transition-transform duration-300 ease-out-expo ${openMenu === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    <MegaMenu item={item} open={openMenu === item.label} onNavigate={() => setOpenMenu(null)} />
                  </>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={navLinkClass(tone, isActive(pathname, item.href))}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <TrackedLink
            href={whatsappHref()}
            event="whatsapp_click"
            location="header"
            className={buttonClass("whatsapp", "md", "max-md:hidden")}
          >
            <WhatsAppIcon size={18} />
            WhatsApp
          </TrackedLink>
          <MobileMenu tone={tone} nav={nav} />
        </div>
      </div>
    </header>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function navLinkClass(tone: "light" | "dark", active: boolean) {
  const ink = tone === "dark" ? "text-white/80 hover:text-white" : "text-navy/70 hover:text-navy";
  const current = active ? (tone === "dark" ? "text-white" : "text-navy") : "";
  return `inline-flex h-10 items-center gap-1 rounded-control px-3.5 text-[0.9375rem] font-medium transition-colors duration-200 ${ink} ${current}`;
}

function MegaMenu({ item, open, onNavigate }: { item: NavEntry; open: boolean; onNavigate: () => void }) {
  const menu = item.menu!;
  const cols = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" }[menu.columns];
  const width = { 1: "w-[360px]", 2: "w-[640px]", 3: "w-[820px]" }[menu.columns];
  return (
    <div
      id={`menu-${item.label}`}
      inert={!open}
      className={[
        "absolute top-[calc(100%-8px)] left-1/2 -translate-x-1/2 pt-2",
        "transition-[opacity,translate] duration-300 ease-out-expo",
        open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
      ].join(" ")}
    >
      <div className={`${width} rounded-card bg-white p-3 shadow-md ring-1 ring-[var(--hairline)]`}>
        <ul className={`grid ${cols} gap-1`}>
          {menu.items.map((sub) => (
            <li key={sub.href}>
              <Link
                href={sub.href}
                onClick={onNavigate}
                className="group block rounded-control px-4 py-3 transition-colors duration-200 hover:bg-mist"
              >
                <span className="block text-[0.9375rem] font-medium text-navy">{sub.label}</span>
                <span className="mt-0.5 block text-small text-navy/65">{sub.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-2 border-t border-[var(--hairline)] px-4 pt-3 pb-1">
          <Link
            href={menu.allHref}
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 text-small font-medium text-blue hover:gap-2.5 transition-[gap] duration-300"
          >
            {menu.allLabel}
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
