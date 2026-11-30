// Monogram geometry for the VIR mark, shared by every logo variant.
export const NAVY = "#0A1F44";
export const BLUE = "#1366E8";
export const MIST = "#EEF2F7";
export const SAFFRON = "#F26B1D";
export const WHITE = "#FFFFFF";

export const MARK_VIEWBOX = { x: 0, y: 30, w: 316, h: 142 };
// Letters only (no swooshes), used for the favicon.
export const LETTERS_BOX = { x: 6, y: 36, w: 284, h: 114 };

const V = "M6 58H46L82.9 120.8L108 58H128L91.2 150H60Z";
const I_BAR = "M140 88H164V150H140Z";
const R =
  "M180 58H236A30 30 0 0 1 254 112L290 150H260L229 118H206V150H180Z" +
  "M206 80H236A8 8 0 0 1 236 96H206Z";
const SWOOSH_LOW = "M2 112C14 170 140 182 215 143C140 170 30 160 2 112Z";
const SWOOSH_HIGH = "M218 47C262 22 310 36 312 92C300 54 262 40 218 47Z";

// Circuit traces cut into the V's thick left arm, echoing the original artwork.
const TRACES = [
  { c: [22, 68], d: "M22 71.5V80L36 104" },
  { c: [32, 64], d: "M32 67.5V78L48 106" },
  { c: [40, 76], d: "M40 79.5L52 99" },
];
const SERVER_Y = [36, 52, 68];
const PLUG_T = "translate(224 137) rotate(-28)";

const serverUnits = (fill) =>
  SERVER_Y.map((y) => `<rect x="136" y="${y}" width="40" height="12" rx="3" fill="${fill}"/>`).join("");

const serverDetails = (slot, led, slotOpacity = 1) =>
  SERVER_Y.map(
    (y) =>
      `<path d="M142 ${y + 6}H156" stroke="${slot}" stroke-opacity="${slotOpacity}" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="164" cy="${y + 6}" r="1.9" fill="${led}"/><circle cx="170" cy="${y + 6}" r="1.9" fill="${led}"/>`
  ).join("");

const traces = (color) =>
  TRACES.map(
    (t) =>
      `<circle cx="${t.c[0]}" cy="${t.c[1]}" r="3.2" fill="none" stroke="${color}" stroke-width="1.8"/>` +
      `<path d="${t.d}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
  ).join("");

const plugBody = (fill) =>
  `<g transform="${PLUG_T}"><rect x="-10" y="-8.5" width="17" height="17" rx="5.5" fill="${fill}"/>` +
  `<path d="M7 -4H13M7 4H13" stroke="${fill}" stroke-width="3" stroke-linecap="round"/></g>`;

const plugBolt = (fill) =>
  `<g transform="${PLUG_T}"><path d="M-0.5 -6L-5 1H-1.8L-3.2 6L2.6 -1.4H-0.6Z" fill="${fill}"/></g>`;

/** Full-colour mark for light backgrounds. */
export function markColor(id = "vir") {
  const fill = `url(#${id}-grad)`;
  return (
    `<defs><linearGradient id="${id}-grad" x1="0" y1="40" x2="290" y2="160" gradientUnits="userSpaceOnUse">` +
    `<stop offset="0" stop-color="${NAVY}"/><stop offset="1" stop-color="${BLUE}"/></linearGradient></defs>` +
    `<path d="${SWOOSH_HIGH}" fill="${BLUE}"/>` +
    `<path d="${V}" fill="${fill}"/>` +
    traces(WHITE) +
    `<path d="${I_BAR}" fill="${fill}"/>` +
    serverUnits(NAVY) +
    serverDetails(BLUE, BLUE, 0.6) +
    `<path d="${R}" fill="${fill}" fill-rule="evenodd"/>` +
    `<path d="${SWOOSH_LOW}" fill="${BLUE}"/>` +
    plugBody(NAVY) +
    plugBolt(WHITE)
  );
}

/** Single-colour mark; details are true transparent knock-outs via a mask. */
export function markMono(ink, { id = "virm", minimal = false } = {}) {
  const b = minimal ? LETTERS_BOX : MARK_VIEWBOX;
  const knockouts =
    (minimal ? "" : traces("#000")) + serverDetails("#000", "#000") + (minimal ? "" : plugBolt("#000"));
  const shapes =
    (minimal ? "" : `<path d="${SWOOSH_LOW}"/><path d="${SWOOSH_HIGH}"/>`) +
    `<path d="${V}"/><path d="${I_BAR}"/>` +
    serverUnits(ink) +
    `<path d="${R}" fill-rule="evenodd"/>` +
    (minimal ? "" : plugBody(ink));
  return (
    `<defs><mask id="${id}-k" maskUnits="userSpaceOnUse" x="${b.x - 4}" y="${b.y - 4}" width="${b.w + 8}" height="${b.h + 8}">` +
    `<rect x="${b.x - 4}" y="${b.y - 4}" width="${b.w + 8}" height="${b.h + 8}" fill="#fff"/>${knockouts}</mask></defs>` +
    `<g fill="${ink}" mask="url(#${id}-k)">${shapes}</g>`
  );
}
