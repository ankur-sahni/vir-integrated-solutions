"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackLead, type LeadEvent } from "@/lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  event: LeadEvent;
  location: string;
};

/** Outbound lead link (tel:, wa.me) that records an analytics event. */
export function TrackedLink({ event, location, onClick, ...props }: Props) {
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
