// Builds the v2 VIR logo set: `node scripts/brand-v2/build2.mjs .` (needs harfbuzzjs and @resvg/resvg-js).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import { mark2, markBox, NAVY, BLUE, WHITE, SAFFRON } from "./mark2.mjs";
import { textPath, textGlyphs } from "../brand/text.mjs";

const font = (f) => fileURLToPath(new URL(`../brand/fonts/${f}`, import.meta.url));
const ROOT = process.argv[2];
const SVG_DIR = join(ROOT, "public", "brand", "v2");
const PNG_DIR = join(ROOT, "docs", "brand", "v2");
mkdirSync(SVG_DIR, { recursive: true });
mkdirSync(PNG_DIR, { recursive: true });

const CAP = 0.73;
const r = (n) => Number(n.toFixed(2));
const TITLE = "VIR Integrated Solutions";
const svg = (vb, body, title = TITLE) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(r).join(" ")}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

const B = markBox(true);
const L0 = markBox(false);
const COLOR = (id) => mark2({ id });
const ON_DARK = (id) => mark2({ id, ink: WHITE, ring: BLUE, led: "knockout", spark: SAFFRON });
const MONO = (id, ink) => mark2({ id, ink, ring: ink, led: "knockout", spark: ink });
const place = (body, box, x, y, w) => {
  const s = w / box.w;
  return `<g transform="translate(${r(x - box.x * s)} ${r(y - box.y * s)}) scale(${r(s)})">${body}</g>`;
};

const out = {};
const save = (name, content) => {
  writeFileSync(join(SVG_DIR, name), content);
  out[name] = content;
};

// Mark
const mvb = [B.x, B.y, B.w, B.h];
save("vir2-mark.svg", svg(mvb, COLOR("m")));
save("vir2-mark-on-dark.svg", svg(mvb, ON_DARK("md")));
save("vir2-mark-navy.svg", svg(mvb, MONO("mn", NAVY)));
save("vir2-mark-white.svg", svg(mvb, MONO("mw", WHITE)));

// Horizontal lock-up: mark + two-line name, name block centred on the letters' cap height.
function horizontal(markBody, ink) {
  const size = 36;
  const opts = { size, tracking: 0.16 };
  const l1 = textPath(font("sora600.ttf"), "INTEGRATED", opts);
  const l2 = textPath(font("sora600.ttf"), "SOLUTIONS", opts);
  const cap = size * CAP;
  const lead = 12;
  const top = 50 - (cap * 2 + lead) / 2;
  const x = B.x + B.w + 26;
  const w = x + Math.max(l1.width, l2.width) + 2 - B.x;
  return svg(
    [B.x, B.y, w, B.h],
    markBody +
      `<g fill="${ink}"><path transform="translate(${r(x)} ${r(top + cap)})" d="${l1.d}"/>` +
      `<path transform="translate(${r(x)} ${r(top + cap * 2 + lead)})" d="${l2.d}"/></g>`
  );
}
save("vir2-logo-horizontal.svg", horizontal(COLOR("h"), NAVY));
save("vir2-logo-horizontal-on-dark.svg", horizontal(ON_DARK("hd"), WHITE));

// Stacked lock-up: mark, name, rule, tagline.
function stacked(markBody, ink) {
  const name = textPath(font("sora600.ttf"), "INTEGRATED SOLUTIONS", { size: 26, tracking: 0.28 });
  const tag = textPath(font("sora500.ttf"), "Technology. Perfected.", { size: 22, tracking: 0.04 });
  const W = Math.max(B.w, name.width);
  const cx = W / 2;
  const markY = 0;
  const nameBase = B.h + 34 + 26 * CAP;
  const ruleY = nameBase + 26;
  const tagBase = ruleY + 26 + 22 * CAP;
  const body =
    place(markBody, B, cx - B.w / 2, markY, B.w) +
    `<path fill="${ink}" transform="translate(${r(cx - name.width / 2)} ${r(nameBase)})" d="${name.d}"/>` +
    `<path d="M${r(cx - 60)} ${r(ruleY)}H${r(cx - 14)}M${r(cx + 14)} ${r(ruleY)}H${r(cx + 60)}" stroke="${ink}" stroke-opacity="0.3" stroke-width="1.5" stroke-linecap="round"/>` +
    `<circle cx="${r(cx)}" cy="${r(ruleY)}" r="3.5" fill="${SAFFRON}"/>` +
    `<path fill="${SAFFRON}" transform="translate(${r(cx - tag.width / 2)} ${r(tagBase)})" d="${tag.d}"/>`;
  return svg([-6, -6, W + 12, tagBase + 12], body);
}
save("vir2-logo-stacked.svg", stacked(COLOR("s"), NAVY));
save("vir2-logo-stacked-on-dark.svg", stacked(ON_DARK("sd"), WHITE));

// Seal: name on the upper arc, tagline on the lower arc, mark in the centre.
function arcText(file, text, { size, tracking, radius, bottom, fill }) {
  const { glyphs, width } = textGlyphs(file, text, { size, tracking });
  return glyphs
    .filter((g) => g.d)
    .map((g) => {
      const c = g.x + g.adv / 2 - width / 2;
      const a = bottom ? 90 - (c / radius) * (180 / Math.PI) : -90 + (c / radius) * (180 / Math.PI);
      const rad = (a * Math.PI) / 180;
      const x = 300 + radius * Math.cos(rad);
      const y = 300 + radius * Math.sin(rad);
      const rot = bottom ? a - 90 : a + 90;
      return `<path fill="${fill}" transform="translate(${r(x)} ${r(y)}) rotate(${r(rot)}) translate(${r(-g.adv / 2)} 0)" d="${g.d}"/>`;
    })
    .join("");
}
function seal({ dark }) {
  const ink = dark ? WHITE : NAVY;
  const size = 24;
  const band = [246, 246 + size * CAP];
  const markBody = dark ? ON_DARK("sl") : COLOR("sl");
  const body =
    `<circle cx="300" cy="300" r="296" fill="${dark ? NAVY : WHITE}"/>` +
    `<circle cx="300" cy="300" r="288" fill="none" stroke="${ink}" stroke-width="3"/>` +
    `<circle cx="300" cy="300" r="232" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
    arcText(font("sora600.ttf"), "INTEGRATED SOLUTIONS", { size, tracking: 0.26, radius: band[0], bottom: false, fill: ink }) +
    arcText(font("sora500.ttf"), "TECHNOLOGY · PERFECTED", { size, tracking: 0.26, radius: band[1], bottom: true, fill: ink }) +
    `<circle cx="${r(300 - (band[0] + band[1]) / 2)}" cy="300" r="5" fill="${SAFFRON}"/>` +
    `<circle cx="${r(300 + (band[0] + band[1]) / 2)}" cy="300" r="5" fill="${SAFFRON}"/>` +
    place(markBody, B, 300 - 190, 300 - (B.h * (380 / B.w)) / 2, 380);
  return svg([0, 0, 600, 600], body, `${TITLE} — Technology. Perfected.`);
}
save("vir2-seal.svg", seal({ dark: false }));
save("vir2-seal-dark.svg", seal({ dark: true }));

// App icon (with orbit) and favicon (letters only, legible at 16–32px).
save(
  "vir2-icon.svg",
  svg([0, 0, 512, 512], `<rect width="512" height="512" rx="112" fill="${NAVY}"/>` + place(ON_DARK("ic"), B, 56, 256 - (B.h * (400 / B.w)) / 2, 400))
);
save(
  "vir2-favicon.svg",
  svg(
    [0, 0, 512, 512],
    `<rect width="512" height="512" rx="112" fill="${NAVY}"/>` +
      place(mark2({ id: "fv", ink: WHITE, led: "knockout", withOrbit: false }), L0, 76, 256 - (L0.h * (360 / L0.w)) / 2, 360)
  )
);

// Invocation stays as in v1 (it is lettering, not part of the mark).

const png = (name, file, width) =>
  writeFileSync(join(PNG_DIR, file), new Resvg(out[name], { fitTo: { mode: "width", value: width } }).render().asPng());
png("vir2-seal.svg", "vir2-seal-1024.png", 1024);
png("vir2-seal-dark.svg", "vir2-seal-dark-1024.png", 1024);
png("vir2-logo-horizontal.svg", "vir2-logo-horizontal-1600.png", 1600);
png("vir2-logo-horizontal-on-dark.svg", "vir2-logo-horizontal-on-dark-1600.png", 1600);
png("vir2-logo-stacked.svg", "vir2-logo-stacked-1200.png", 1200);
png("vir2-logo-stacked-on-dark.svg", "vir2-logo-stacked-on-dark-1200.png", 1200);
png("vir2-mark.svg", "vir2-mark-1200.png", 1200);
png("vir2-icon.svg", "vir2-icon-512.png", 512);
png("vir2-icon.svg", "vir2-icon-192.png", 192);
png("vir2-icon.svg", "vir2-icon-180.png", 180);
png("vir2-favicon.svg", "vir2-favicon-32.png", 32);
png("vir2-favicon.svg", "vir2-favicon-16.png", 16);
console.log("built:", Object.keys(out).join(", "));
