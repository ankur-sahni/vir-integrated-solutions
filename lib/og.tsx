import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/config/site";

const root = process.cwd();
const [tokens, sora500, sora600, icon] = await Promise.all([
  readFile(join(root, "styles/tokens.css"), "utf8"),
  readFile(join(root, "scripts/brand/fonts/sora500.ttf")),
  readFile(join(root, "scripts/brand/fonts/sora600.ttf")),
  readFile(join(root, "public/brand/client/vir-icon-512.png"), "base64"),
]);

// Colours come from tokens.css so hex values still live in one place.
function token(name: string) {
  const match = tokens.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!match) throw new Error(`Missing colour token --${name}`);
  return match[1];
}

function mixWithWhite(hex: string, amount: number) {
  const channel = (i: number) => Math.round(parseInt(hex.slice(i, i + 2), 16) * amount + 255 * (1 - amount));
  return `rgb(${channel(1)}, ${channel(3)}, ${channel(5)})`;
}

const navy = token("navy");
const blue = token("blue");
const blueOnDark = mixWithWhite(blue, 0.45);

export const ogSize = { width: 1200, height: 630 };

/** Branded 1200×630 share card: logo, eyebrow and page title on the navy grid. */
export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: navy,
          backgroundImage: `radial-gradient(circle at 88% 18%, ${blue}66 0%, transparent 45%), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
          fontFamily: "Sora",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
          <img src={`data:image/png;base64,${icon}`} width={84} height={84} alt="" style={{ borderRadius: 42 }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: "0.02em" }}>VIR</span>
            <span style={{ fontSize: 16, fontWeight: 500, letterSpacing: "0.22em", color: "rgba(255,255,255,0.75)" }}>INTEGRATED SOLUTIONS</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: blueOnDark }}>{eyebrow}</span>
          <span style={{ marginTop: 20, fontSize: 76, fontWeight: 600, lineHeight: 1.06, letterSpacing: "-0.02em" }}>{title}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,0.14)",
            fontSize: 22,
            fontWeight: 500,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <span>{site.domain.replace("https://", "")}</span>
          <span>Chandigarh · Mohali · North India</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Sora", data: sora500, weight: 500, style: "normal" },
        { name: "Sora", data: sora600, weight: 600, style: "normal" },
      ],
    },
  );
}
