import Image from "next/image";
import Link from "next/link";
import badge from "@/public/brand/client/vir-badge.png";

type Props = { tone: "light" | "dark"; size?: number; onNavigate?: () => void };

/** Client-supplied badge with a type lock-up beside it, since the badge's own text is illegible at header size. */
export function Logo({ tone, size = 48, onNavigate }: Props) {
  const ink = tone === "dark" ? "text-white" : "text-navy";
  return (
    <Link href="/" onClick={onNavigate} className="group inline-flex min-w-0 items-center gap-3 rounded-lg">
      <Image src={badge} alt="" width={size} height={size} sizes={`${size}px`} className="shrink-0 rounded-full" />
      {/* The subtitle may wrap so enlarged browser text never pushes the menu button off-screen. */}
      <span className={`flex min-w-0 flex-col leading-none transition-colors duration-300 ${ink}`}>
        <span className="font-display text-[1.375rem] font-semibold tracking-[0.04em]">VIR</span>{" "}
        <span className="mt-1 text-xs leading-tight font-medium uppercase tracking-[0.14em] opacity-75">Integrated Solutions</span>
        <span className="sr-only">, home</span>
      </span>
    </Link>
  );
}
