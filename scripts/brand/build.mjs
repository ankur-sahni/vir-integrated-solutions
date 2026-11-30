// Builds every VIR logo variant: `node scripts/brand/build.mjs .` (needs harfbuzzjs and @resvg/resvg-js).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { markColor, markMono, MARK_VIEWBOX as MV, LETTERS_BOX as LB, NAVY, BLUE, WHITE, SAFFRON } from "./mark.mjs";
import { textPath } from "./text.mjs";
import { fileURLToPath } from "node:url";

const font = (f) => fileURLToPath(new URL(`./fonts/${f}`, import.meta.url));

const ROOT = process.argv[2];
const SVG_DIR = join(ROOT, "public", "brand");
const PNG_DIR = join(ROOT, "docs", "brand");
mkdirSync(SVG_DIR, { recursive: true });
mkdirSync(PNG_DIR, { recursive: true });

const CAP = 0.73;
const r = (n) => Number(n.toFixed(2));
const svg = (vb, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(r).join(" ")}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

function bboxY(d) {
  const nums = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  const ys = nums.filter((_, i) => i % 2 === 1);
  return { min: Math.min(...ys), max: Math.max(...ys) };
}

const out = {};
const save = (name, content) => {
  writeFileSync(join(SVG_DIR, name), content);
  out[name] = content;
};

// Mark
const markVB = [MV.x, MV.y, MV.w, MV.h];
save("vir-mark.svg", svg(markVB, markColor("vm"), "VIR Integrated Solutions"));
save("vir-mark-white.svg", svg(markVB, markMono(WHITE, { id: "vmw" }), "VIR Integrated Solutions"));
save("vir-mark-navy.svg", svg(markVB, markMono(NAVY, { id: "vmn" }), "VIR Integrated Solutions"));

// Horizontal lock-up: mark | INTEGRATED / SOLUTIONS
function horizontal(markBody, textColor, ruleColor) {
  const size = 42;
  const opts = { size, tracking: 0.1 };
  const l1 = textPath(font("sora600.ttf"), "INTEGRATED", opts);
  const l2 = textPath(font("sora600.ttf"), "SOLUTIONS", opts);
  const x = 366;
  const base2 = 146;
  const base1 = 66 + size * CAP;
  const width = x + Math.max(l1.width, l2.width) + 4;
  const body =
    markBody +
    `<path d="M342 62V150" stroke="${ruleColor}" stroke-width="2" stroke-linecap="round"/>` +
    `<g fill="${textColor}"><path transform="translate(${x} ${r(base1)})" d="${l1.d}"/>` +
    `<path transform="translate(${x} ${base2})" d="${l2.d}"/></g>`;
  return svg([0, MV.y, width, MV.h], body, "VIR Integrated Solutions");
}
save("vir-logo-horizontal.svg", horizontal(markColor("vh"), NAVY, BLUE));
save("vir-logo-horizontal-white.svg", horizontal(markMono(WHITE, { id: "vhw" }), WHITE, BLUE));

// Round badge
function badge({ dark }) {
  const s = 1.3;
  const markW = MV.w * s;
  const tx = 300 - markW / 2 - MV.x * s;
  const ty = 140 - MV.y * s;
  const markBody = dark ? markMono(WHITE, { id: "vbd" }) : markColor("vb");
  const name = textPath(font("sora600.ttf"), "INTEGRATED SOLUTIONS", { size: 30, tracking: 0.06 });
  const nameScale = Math.min(1, 420 / name.width);
  const tag = textPath(font("sora500.ttf"), "Technology. Perfected.", { size: 30, tracking: 0.01 });
  const ink = dark ? WHITE : NAVY;
  const body =
    `<circle cx="300" cy="300" r="290" fill="${dark ? NAVY : WHITE}"/>` +
    `<circle cx="300" cy="300" r="284" fill="none" stroke="${BLUE}" stroke-width="12"/>` +
    `<circle cx="300" cy="300" r="266" fill="none" stroke="${ink}" stroke-opacity="${dark ? 0.35 : 1}" stroke-width="2.5"/>` +
    `<g transform="translate(${r(tx)} ${r(ty)}) scale(${s})">${markBody}</g>` +
    `<path fill="${ink}" transform="translate(${r(300 - (name.width * nameScale) / 2)} 394) scale(${r(nameScale)})" d="${name.d}"/>` +
    `<path d="M178 420H276M324 420H422" stroke="${ink}" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M286 420H314" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>` +
    `<path fill="${SAFFRON}" transform="translate(${r(300 - tag.width / 2)} 470)" d="${tag.d}"/>`;
  return svg([0, 0, 600, 600], body, "VIR Integrated Solutions — Technology. Perfected.");
}
save("vir-badge.svg", badge({ dark: false }));
save("vir-badge-dark.svg", badge({ dark: true }));

// App icon / favicon: minimal letters on a navy tile
{
  const s = 380 / LB.w;
  const tx = 256 - (LB.x + LB.w / 2) * s;
  const ty = 256 - (LB.y + LB.h / 2) * s + 6;
  const body =
    `<rect width="512" height="512" rx="112" fill="${NAVY}"/>` +
    `<g transform="translate(${r(tx)} ${r(ty)}) scale(${r(s)})">${markMono(WHITE, { id: "vi", minimal: true })}</g>`;
  save("vir-icon.svg", svg([0, 0, 512, 512], body, "VIR"));
}

// Invocation lettering
{
  const inv = textPath(font("tiro.ttf"), "शिव सदा सहायते", { size: 100 });
  const { min, max } = bboxY(inv.d);
  const pad = 4;
  save(
    "invocation.svg",
    svg([-pad, min - pad, inv.width + pad * 2, max - min + pad * 2], `<path fill="${SAFFRON}" d="${inv.d}"/>`, "शिव सदा सहायते")
  );
}

// PNG exports for print, WhatsApp, social and favicons
const png = (name, file, width, background) =>
  writeFileSync(
    join(PNG_DIR, file),
    new Resvg(out[name], { fitTo: { mode: "width", value: width }, background }).render().asPng()
  );
png("vir-badge.svg", "vir-badge-1024.png", 1024);
png("vir-badge-dark.svg", "vir-badge-dark-1024.png", 1024);
png("vir-logo-horizontal.svg", "vir-logo-horizontal-1600.png", 1600);
png("vir-logo-horizontal-white.svg", "vir-logo-horizontal-white-1600.png", 1600);
png("vir-mark.svg", "vir-mark-1200.png", 1200);
png("vir-icon.svg", "vir-icon-512.png", 512);
png("vir-icon.svg", "vir-icon-192.png", 192);
png("vir-icon.svg", "vir-icon-180.png", 180);
png("vir-icon.svg", "vir-icon-32.png", 32);
png("invocation.svg", "invocation-1200.png", 1200);
console.log("built:", Object.keys(out).join(", "));
