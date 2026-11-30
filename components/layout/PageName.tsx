"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { whatsappHref } from "@/config/site";
import { TrackedLink, type TrackedLinkProps } from "@/components/ui/TrackedLink";

const PageNames = createContext<Record<string, string>>({});

/** Lets layout-level WhatsApp buttons pre-fill the current page's name without shipping the content data. */
export function PageNameProvider({ names, children }: { names: Record<string, string>; children: ReactNode }) {
  return <PageNames value={names}>{children}</PageNames>;
}

export function useWhatsappHref() {
  const names = useContext(PageNames);
  return whatsappHref(names[usePathname()]);
}

export function WhatsAppLink(props: Omit<TrackedLinkProps, "href" | "event">) {
  return <TrackedLink href={useWhatsappHref()} event="whatsapp_click" {...props} />;
}
