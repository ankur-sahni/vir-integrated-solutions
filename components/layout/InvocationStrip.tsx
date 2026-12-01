import Image from "next/image";
import { site } from "@/config/site";

export function InvocationStrip() {
  return (
    <aside aria-label="Invocation" className="flex h-[var(--strip-h)] items-center justify-center bg-navy">
      <Image
        src="/brand/invocation.svg"
        alt={site.invocation}
        width={98}
        height={18}
        unoptimized
        priority
        className="h-[18px] w-auto"
      />
    </aside>
  );
}
