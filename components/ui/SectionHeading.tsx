import type { ReactNode } from "react";
import { RevealText } from "./RevealText";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  action?: ReactNode;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, tone = "light", align = "left", action, id }: Props) {
  const dark = tone === "dark";
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${centered ? "items-center text-center md:flex-col md:items-center" : ""}`}>
      <div className={centered ? "max-w-3xl" : "max-w-2xl"}>
        <p className={`eyebrow ${dark ? "text-blue-on-dark" : "text-blue"}`} data-reveal>
          {eyebrow}
        </p>
        <RevealText id={id} text={title} className={`mt-4 text-h2 ${dark ? "text-white" : "text-navy"}`} />
        {intro && (
          <p className={`mt-5 max-w-[56ch] ${dark ? "text-white/72" : "text-navy/72"} ${centered ? "mx-auto" : ""}`} data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            {intro}
          </p>
        )}
      </div>
      {action && (
        <div className="shrink-0" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
          {action}
        </div>
      )}
    </div>
  );
}
