"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackLead, type LeadEvent } from "@/lib/analytics";

export type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  event: LeadEvent;
  location: string;
};

/** Outbound lead link (tel:, wa.me, mailto:) that records an analytics event. */
export function TrackedLink({ event, location, onClick, ...props }: TrackedLinkProps) {
  const external = props.href.startsWith("http");
  return (
    <a
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
      onClick={(e) => {
        trackLead(event, location);
        onClick?.(e);
      }}
    />
  );
}
