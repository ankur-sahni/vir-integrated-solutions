import Image from "next/image";
import Link from "next/link";
import badge from "@/public/brand/client/vir-badge.png";
import { site } from "@/config/site";

type Props = { tone: "light" | "dark"; size?: number; onNavigate?: () => void };

/** Client-supplied badge with a type lock-up beside it, since the badge's own text is illegible at header size. */
export function Logo({ tone, size = 48, onNavigate }: Props) {
  const ink = tone === "dark" ? "text-white" : "text-navy";
  return (
    <Link href="/" onClick={onNavigate} className="group inline-flex items-center gap-3 rounded-lg" aria-label={`${site.name}, home`}>
      <Image src={badge} alt="" width={size} height={size} sizes={`${size}px`} className="shrink-0 rounded-full" />
      <span className={`flex flex-col leading-none whitespace-nowrap transition-colors duration-300 ${ink}`}>
        <span className="font-display text-[1.375rem] font-semibold tracking-[0.04em]">VIR</span>
        <span className="mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] opacity-75">Integrated Solutions</span>
      </span>
    </Link>
  );
}
