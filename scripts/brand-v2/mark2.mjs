// VIR monogram v2: constructed on a 100-unit cap height with one stroke weight.
export const NAVY = "#0A1F44";
export const BLUE = "#1366E8";
export const SAFFRON = "#F26B1D";
export const WHITE = "#FFFFFF";

const S = 22; // vertical stroke
const r2 = (n) => Number(n.toFixed(2));

// V: symmetric, flat apex, arms exactly S thick (measured perpendicular).
function vPath(x0) {
  const W = 104;
  const foot = 26;
  const run = (W - foot) / 2;
  const slope = run / 100;
  const hw = S / Math.cos(Math.atan(slope));
  const vy = (W - 2 * hw) / (2 * slope);
  const vx = x0 + hw + slope * vy;
  return {
    d: `M${x0} 0H${r2(x0 + hw)}L${r2(vx)} ${r2(vy)}L${r2(x0 + W - hw)} 0H${x0 + W}L${r2(x0 + run + foot)} 100H${r2(x0 + run)}Z`,
    right: x0 + W,
  };
}

// I: stem plus a three-unit server stack as the tittle.
function iParts(cx) {
  const stem = `M${cx - S / 2} 40H${cx + S / 2}V100H${cx - S / 2}Z`;
  const w = 34;
  const units = [0, 12, 24].map((y) => ({ x: cx - w / 2, y, w, h: 8 }));
  return { stem, units };
}

// R: bowl with S-weight stem, 20-unit horizontals, leg at S perpendicular weight.
function rPath(x0) {
  const cx = x0 + 46;
  const R = 30;
  const legDx = 0.39 * 40; // same slope as the V arms
  const legW = S / Math.cos(Math.atan(legDx / 40));
  const legTopX = x0 + 32;
  const legRightBottom = legTopX + legW + legDx;
  // Where the leg's right edge meets the bowl arc.
  let y = 58;
  for (let i = 0; i < 40; i++) {
    const lineX = legRightBottom - (legDx / 40) * (100 - y);
    const arcX = cx + Math.sqrt(Math.max(0, R * R - (y - 30) ** 2));
    y += (arcX - lineX) * 0.25;
  }
  const meetX = cx + Math.sqrt(R * R - (y - 30) ** 2);
  return {
    d:
      `M${x0} 0H${cx}A${R} ${R} 0 0 1 ${r2(meetX)} ${r2(y)}L${r2(legRightBottom)} 100H${r2(legRightBottom - legW)}` +
      `L${legTopX} 60H${x0 + S}V100H${x0}Z` +
      `M${x0 + S} 20H${cx}A10 10 0 0 1 ${cx} 40H${x0 + S}Z`,
    right: legRightBottom,
  };
}

export function buildLetters() {
  const v = vPath(0);
  const iCx = v.right + 10 + 17;
  const i = iParts(iCx);
  const r = rPath(iCx + S / 2 + S);
  return { v: v.d, i, r: r.d, width: r.right, iCx };
}

// Orbit parameters found by fit-orbit.mjs: the ring passes behind only the V and the R,
// 180° apart, and keeps a clear margin from every other stroke, so no letter is ever cut.
export const ORBIT = { rx: 160, ry: 74, tilt: -10, cy: 50, dcx: 0, front: null };

export function orbit(L, { rx, ry, tilt, cy, dcx, front } = ORBIT) {
  const cx = L.width / 2 + dcx;
  const t = (tilt * Math.PI) / 180;
  const pt = (deg) => {
    const a = (deg * Math.PI) / 180;
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    return [r2(cx + x * Math.cos(t) - y * Math.sin(t)), r2(cy + x * Math.sin(t) + y * Math.cos(t))];
  };
  const seg = (from, to) => {
    const [x1, y1] = pt(from);
    const [x2, y2] = pt(to);
    return `M${x1} ${y1}A${rx} ${ry} ${tilt} ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
  };
  const samples = Array.from({ length: 360 }, (_, d) => pt(d));
  const xs = samples.map((p) => p[0]);
  const ys = samples.map((p) => p[1]);
  const pad = 6;
  return {
    front: front ? seg(front[0], front[1]) : "",
    back: front ? seg(front[1], front[0] + 360) : seg(0, 180) + seg(180, 360),
    point: pt,
    bounds: {
      x: Math.min(...xs, 0) - pad,
      y: Math.min(...ys, 0) - pad,
      w: Math.max(...xs, L.width) - Math.min(...xs, 0) + pad * 2,
      h: Math.max(...ys, 100) - Math.min(...ys, 0) + pad * 2,
    },
  };
}

const GAP = 4.5;
const RING = 5;

/**
 * ink: letter colour; ring: orbit colour; led: server LED colour; spark: node colour.
 * Knock-outs are real transparency via masks, so every variant works on any background.
 */
export function mark2({ ink = NAVY, ring = BLUE, led = BLUE, spark = SAFFRON, id = "m2", withOrbit = true, orbitParams = ORBIT, sparkDeg = 300 } = {}) {
  const L = buildLetters();
  const O = orbit(L, orbitParams);
  const ledDots = L.i.units.map((u) => `<circle cx="${u.x + u.w - 6}" cy="${u.y + 4}" r="1.9"/>`).join("");
  const unitRects = (fill) => L.i.units.map((u) => `<rect x="${u.x}" y="${u.y}" width="${u.w}" height="${u.h}" rx="2.5" fill="${fill}"/>`).join("");
  const letters = (fill) =>
    `<path d="${L.v}" fill="${fill}"/><path d="${L.i.stem}" fill="${fill}"/>${unitRects(fill)}<path d="${L.r}" fill="${fill}" fill-rule="evenodd"/>`;
  const box = withOrbit ? O.bounds : { x: -4, y: -4, w: L.width + 8, h: 108 };
  const maskRect = `<rect x="${box.x - 20}" y="${box.y - 20}" width="${box.w + 40}" height="${box.h + 40}" fill="#fff"/>`;

  const ledsLayer =
    led === "knockout" ? "" : `<g fill="${led}">${ledDots}</g>`;
  const lettersMaskExtra =
    (led === "knockout" ? `<g fill="#000">${ledDots}</g>` : "") +
    (withOrbit ? `<path d="${O.front}" fill="none" stroke="#000" stroke-width="${RING + GAP * 2}"/>` : "");

  if (!withOrbit) {
    return (
      `<defs><mask id="${id}-l" maskUnits="userSpaceOnUse" x="${box.x - 20}" y="${box.y - 20}" width="${box.w + 40}" height="${box.h + 40}">${maskRect}${lettersMaskExtra}</mask></defs>` +
      `<g mask="url(#${id}-l)">${letters(ink)}</g>${ledsLayer}`
    );
  }

  const [sx, sy] = O.point(sparkDeg);
  const sparkR = 6;
  return (
    `<defs>` +
    `<mask id="${id}-b" maskUnits="userSpaceOnUse" x="${box.x - 20}" y="${box.y - 20}" width="${box.w + 40}" height="${box.h + 40}">${maskRect}` +
    `<g stroke="#000" stroke-width="${GAP * 2}" stroke-linejoin="round">${letters("#000")}</g>` +
    `<circle cx="${sx}" cy="${sy}" r="${sparkR + GAP}" fill="#000"/></mask>` +
    `<mask id="${id}-l" maskUnits="userSpaceOnUse" x="${box.x - 20}" y="${box.y - 20}" width="${box.w + 40}" height="${box.h + 40}">${maskRect}${lettersMaskExtra}</mask>` +
    `</defs>` +
    `<path d="${O.back}" fill="none" stroke="${ring}" stroke-width="${RING}" stroke-linecap="butt" mask="url(#${id}-b)"/>` +
    `<g mask="url(#${id}-l)">${letters(ink)}</g>${ledsLayer}` +
    `<path d="${O.front}" fill="none" stroke="${ring}" stroke-width="${RING}" stroke-linecap="butt"/>` +
    `<circle cx="${sx}" cy="${sy}" r="${sparkR}" fill="${spark}"/>`
  );
}

export function markBox(withOrbit = true, orbitParams = ORBIT) {
  const L = buildLetters();
  return withOrbit ? orbit(L, orbitParams).bounds : { x: -2, y: -2, w: L.width + 4, h: 104 };
}
