// Searches orbit parameters so the ring never grazes a letter: every sample either
// sits inside a stroke (a deliberate crossing) or keeps a clear margin.
import { buildLetters } from "./mark2.mjs";

const L = buildLetters();

function polyFromPath(d) {
  // Flatten M/H/V/L/A/Z subpaths of our own letter paths into polygons.
  const polys = [];
  let cur = [];
  let x = 0;
  let y = 0;
  const re = /([MHVLAZ])([^MHVLAZ]*)/g;
  let m;
  while ((m = re.exec(d))) {
    const n = m[2].trim().split(/[\s,]+/).filter(Boolean).map(Number);
    switch (m[1]) {
      case "M": if (cur.length) polys.push(cur); cur = [[n[0], n[1]]]; x = n[0]; y = n[1]; break;
      case "H": x = n[0]; cur.push([x, y]); break;
      case "V": y = n[0]; cur.push([x, y]); break;
      case "L": x = n[0]; y = n[1]; cur.push([x, y]); break;
      case "A": {
        const [rx, , , , sweep, ex, ey] = n;
        // Circle arc: find centre on the sweep side, then sample.
        const mx = (x + ex) / 2, my = (y + ey) / 2;
        const dx = ex - x, dy = ey - y, dist = Math.hypot(dx, dy);
        const h = Math.sqrt(Math.max(0, rx * rx - (dist / 2) ** 2));
        const sgn = sweep ? 1 : -1;
        const cx = mx - (sgn * h * dy) / dist, cy = my + (sgn * h * dx) / dist;
        let a0 = Math.atan2(y - cy, x - cx), a1 = Math.atan2(ey - cy, ex - cx);
        if (sweep && a1 < a0) a1 += 2 * Math.PI;
        if (!sweep && a1 > a0) a1 -= 2 * Math.PI;
        for (let i = 1; i <= 16; i++) { const a = a0 + ((a1 - a0) * i) / 16; cur.push([cx + rx * Math.cos(a), cy + rx * Math.sin(a)]); }
        x = ex; y = ey; break;
      }
      case "Z": polys.push(cur); cur = []; break;
    }
  }
  if (cur.length) polys.push(cur);
  return polys;
}

const shapes = [
  polyFromPath(L.v),
  polyFromPath(L.i.stem),
  ...L.i.units.map((u) => [[[u.x, u.y], [u.x + u.w, u.y], [u.x + u.w, u.y + u.h], [u.x, u.y + u.h]]]),
  polyFromPath(L.r),
];
const names = ["V", "I", "U1", "U2", "U3", "R"];

function inside(poly, px, py) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function edgeDist(poly, px, py) {
  let best = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j], [bx, by] = poly[i];
    const vx = bx - ax, vy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)));
    best = Math.min(best, Math.hypot(px - ax - t * vx, py - ay - t * vy));
  }
  return best;
}
// Even-odd fill: inside = odd number of containing subpaths.
function classify(px, py) {
  let minD = Infinity;
  for (let s = 0; s < shapes.length; s++) {
    let count = 0;
    for (const poly of shapes[s]) {
      if (inside(poly, px, py)) count++;
      minD = Math.min(minD, edgeDist(poly, px, py));
    }
    if (count % 2 === 1) return { inside: names[s], d: minD };
  }
  return { inside: null, d: minD };
}

const CLEAR = 9; // ring half-width 2.5 + gap 4.5 + 2 spare
function evaluate(p) {
  const t = (p.tilt * Math.PI) / 180;
  const N = 240;
  let graze = 0;
  const runs = [];
  let prev = null;
  for (let k = 0; k < N; k++) {
    const a = (k / N) * 2 * Math.PI;
    const ex = p.rx * Math.cos(a), ey = p.ry * Math.sin(a);
    const x = p.cx + ex * Math.cos(t) - ey * Math.sin(t);
    const y = p.cy + ex * Math.sin(t) + ey * Math.cos(t);
    const c = classify(x, y);
    // Grazing: outside but too close, or inside but too close to an edge to read as a crossing.
    if (c.d < CLEAR) graze += c.inside ? 0 : 1;
    if (c.inside !== prev) { runs.push({ name: c.inside, start: k }); prev = c.inside; }
  }
  const crossings = runs.filter((r) => r.name).map((r) => ({ name: r.name, deg: (r.start / N) * 360 }));
  return { graze, crossings };
}

const cx0 = L.width / 2;
let best = [];
for (let rx = 136; rx <= 168; rx += 4)
  for (let ry = 54; ry <= 78; ry += 4)
    for (let tilt = -12; tilt <= 0; tilt += 2)
      for (let cy = 44; cy <= 58; cy += 3)
        for (let dcx = -8; dcx <= 8; dcx += 4) {
          const p = { rx, ry, tilt, cy, cx: cx0 + dcx };
          const e = evaluate(p);
          const names = e.crossings.map((c) => c.name);
          // Want exactly one crossing through V and one through R, nothing through I or the server units.
          if (e.crossings.length !== 2 || !names.includes("V") || !names.includes("R")) continue;
          const score = e.graze * 10 + Math.abs(tilt + 7) + Math.abs(dcx) * 0.5;
          best.push({ ...p, ...e, score });
        }
best.sort((a, b) => a.score - b.score);
console.log("candidates:", best.length);
for (const b of best.slice(0, 8))
  console.log(JSON.stringify({ rx: b.rx, ry: b.ry, tilt: b.tilt, cy: b.cy, cx: b.cx, graze: b.graze, crossings: b.crossings.map((c) => `${c.name}@${c.deg.toFixed(0)}`) }));
