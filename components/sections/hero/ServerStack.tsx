type Tone = "ok" | "fault" | "info";
type Kind = "1u" | "lff" | "sff";

// Oblique projection matching the site's device art: depth runs up and to the right.
const DX = 99;
const DY = -58;
const X = 50;
const W = 400;
const TOP = 128;
const GAP = 28;
const HEIGHT: Record<Kind, number> = { "1u": 52, lff: 100, sff: 100 };
const STACK: Kind[] = ["1u", "lff", "sff", "1u"];

const LAYOUT = STACK.reduce<{ kind: Kind; y: number; h: number }[]>((acc, kind) => {
  const prev = acc[acc.length - 1];
  return [...acc, { kind, y: prev ? prev.y + prev.h + GAP : TOP, h: HEIGHT[kind] }];
}, []);

// Fixed pseudo-random spread so busy drives look organic but render identically on server and client.
const chance = (seed: number) => ((seed * 2654435761) >>> 0) % 100;

const pts = (p: [number, number][]) => p.map(([x, y]) => `${+x.toFixed(1)},${+y.toFixed(1)}`).join(" ");

function Led({ x, y, tone = "ok", r = 1.6, busy = false, order }: { x: number; y: number; tone?: Tone; r?: number; busy?: boolean; order: number }) {
  const motion = busy ? "hero-led-busy" : tone === "fault" ? "hero-led-fault" : "";
  return (
    <g
      className={`rack-led rack-led-${tone} hero-led ${motion}`}
      style={{ "--i": order, "--busy": `${1.1 + (chance(order + 7) % 10) * 0.17}s` } as React.CSSProperties}
    >
      <circle cx={x} cy={y} r={r * 2.8} fill={`url(#srv-halo-${tone})`} />
      <circle cx={x} cy={y} r={r} className="rack-led-core" />
    </g>
  );
}

function Ear({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y + 2} width={16} height={h - 4} rx={2} className="srv-ear" />
      <rect x={x + 4} y={y + h * 0.24} width={8} height={h * 0.52} rx={4} className="srv-handle" />
      <circle cx={x + 8} cy={y + 7} r={1.6} className="srv-screw" />
      <circle cx={x + 8} cy={y + h - 7} r={1.6} className="srv-screw" />
    </g>
  );
}

function ControlPanel({ x, y, h, index, screen, fault }: { x: number; y: number; h: number; index: number; screen?: boolean; fault?: boolean }) {
  const o = index * 40;
  const tall = h > 60;
  const button = tall ? { cx: x + 33, cy: y + (screen ? 56 : 34), r: 9 } : { cx: x + 16, cy: y + h / 2, r: 7 };
  const ledY = tall ? y + h - 18 : y + h / 2;
  const ledX = tall ? [x + 18, x + 33, x + 48] : [x + 34, x + 45, x + 56];
  return (
    <g>
      {screen && <rect x={x + 10} y={y + 14} width={46} height={16} rx={2} className="hero-screen" />}
      <circle cx={button.cx} cy={button.cy} r={button.r} className="srv-button" />
      <Led x={button.cx} y={button.cy} r={button.r * 0.42} order={o} />
      <Led x={ledX[0]} y={ledY} tone={fault ? "fault" : "ok"} order={o + 1} />
      <Led x={ledX[1]} y={ledY} busy order={o + 2} />
      <Led x={ledX[2]} y={ledY} tone="info" r={1.4} order={o + 3} />
    </g>
  );
}

function Bays({ kind, x0, x1, y, h, index }: { kind: Kind; x0: number; x1: number; y: number; h: number; index: number }) {
  const o = index * 40 + 4;
  if (kind === "lff") {
    const colW = (x1 - x0 - 3 * 6) / 4;
    const rowH = (h - 16 - 2 * 5) / 3;
    return (
      <g>
        {Array.from({ length: 12 }, (_, i) => {
          const c = i % 4;
          const r = Math.floor(i / 4);
          const bx = x0 + c * (colW + 6);
          const by = y + 8 + r * (rowH + 5);
          const cy = by + rowH / 2;
          return (
            <g key={i}>
              <rect x={bx} y={by} width={colW} height={rowH} rx={2} className="srv-bay" />
              <rect x={bx + 6} y={cy - 1.5} width={colW - 28} height={3} rx={1.5} className="srv-grip" />
              <Led x={bx + colW - 9} y={cy - 4} r={1.5} busy={chance(index * 50 + i) < 45} order={o + r} />
              <Led x={bx + colW - 9} y={cy + 4} r={1.2} tone={i === 6 ? "fault" : "ok"} order={o + r} />
            </g>
          );
        })}
      </g>
    );
  }
  const count = kind === "sff" ? 24 : 10;
  const step = kind === "sff" ? (x1 - x0 + 2) / count : 16;
  const bw = step - 2;
  const bh = h - 16;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const bx = x0 + i * step;
        return (
          <g key={i}>
            <rect x={bx} y={y + 8} width={bw} height={bh} rx={1.5} className="srv-bay" />
            <rect x={bx + 2} y={y + 8 + bh - 9} width={bw - 4} height={2} rx={1} className="srv-grip" />
            <Led x={bx + bw / 2} y={y + 14} r={1.3} tone={chance(index * 70 + i) < 12 ? "info" : "ok"} busy={chance(index * 90 + i) < 40} order={o + Math.floor(i / 3)} />
          </g>
        );
      })}
    </g>
  );
}

function Server({ kind, y, h, index }: { kind: Kind; y: number; h: number; index: number }) {
  const x1 = X + W;
  const inner0 = X + 22;
  const panel = x1 - 22 - 66;
  return (
    <g className="hero-server" style={{ "--s": index } as React.CSSProperties}>
      <polygon points={pts([[x1, y], [x1 + DX, y + DY], [x1 + DX, y + h + DY], [x1, y + h]])} className="srv-base" />
      <polygon points={pts([[x1, y], [x1 + DX, y + DY], [x1 + DX, y + h + DY], [x1, y + h]])} fill="url(#srv-side)" />
      {[0.12, 0.2, 0.28].map((t) => (
        <path key={t} d={`M${x1 + DX * t} ${y + DY * t + 8} V${y + DY * t + h - 8}`} className="srv-slot" />
      ))}
      <polygon points={pts([[X, y], [X + DX, y + DY], [x1 + DX, y + DY], [x1, y]])} className="srv-base" />
      <polygon points={pts([[X, y], [X + DX, y + DY], [x1 + DX, y + DY], [x1, y]])} fill="url(#srv-top)" />
      {[0.35, 0.7].map((t) => (
        <path key={t} d={`M${X + DX * t} ${y + DY * t} H${x1 + DX * t}`} className="srv-seam" />
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const sx = X + 60 + i * 20;
        return <path key={i} d={`M${sx + DX * 0.08} ${y + DY * 0.08} L${sx + DX * 0.26} ${y + DY * 0.26}`} className="srv-slot" />;
      })}

      <rect x={X} y={y} width={W} height={h} rx={3} className="srv-front" />
      <rect x={X} y={y} width={W} height={h} rx={3} fill="url(#srv-face)" />
      <Ear x={X} y={y} h={h} />
      <Ear x={x1 - 16} y={y} h={h} />
      <Bays kind={kind} x0={inner0} x1={kind === "1u" ? inner0 + 160 : panel - 8} y={y} h={h} index={index} />
      {kind === "1u" &&
        Array.from({ length: 18 }, (_, c) =>
          [-8, 0, 8].map((dy) => <circle key={`${c}${dy}`} cx={inner0 + 168 + c * 6} cy={y + h / 2 + dy} r={1.1} className="srv-vent" />),
        )}
      <ControlPanel x={panel} y={y} h={h} index={index} screen={kind === "sff"} fault={index === 3} />
      <path d={`M${X} ${y + h} V${y} H${x1} L${x1 + DX} ${y + DY}`} className="srv-rim" />
    </g>
  );
}

const halo = (id: Tone, color: string) => (
  <radialGradient id={`srv-halo-${id}`}>
    <stop offset="0" style={{ stopColor: color, stopOpacity: 0.55 }} />
    <stop offset="1" style={{ stopColor: color, stopOpacity: 0 }} />
  </radialGradient>
);

const stop = (color: string, offset: string, opacity: number) => <stop offset={offset} style={{ stopColor: color, stopOpacity: opacity }} />;

// Painted bottom-up so each server hides the back of the top face below it.
const SERVERS = LAYOUT.map((s, i) => ({ ...s, i }))
  .reverse()
  .map(({ kind, y, h, i }) => <Server key={i} kind={kind} y={y} h={h} index={i} />);

/** Four rackmount servers stacked with a little air between them. Stands in for the hero render. */
export function ServerStack({ className = "" }: { className?: string }) {
  const last = LAYOUT[LAYOUT.length - 1];
  return (
    <svg viewBox="20 40 560 530" className={className} role="img" aria-label="Stack of rackmount servers with drive and status lights">
      <defs>
        {halo("ok", "var(--led-green)")}
        {halo("fault", "var(--led-red)")}
        {halo("info", "var(--blue-on-dark)")}
        <radialGradient id="srv-glow" cx="0.5" cy="0.5" r="0.5">
          {stop("var(--blue)", "0", 0.45)}
          {stop("var(--blue)", "1", 0)}
        </radialGradient>
        <linearGradient id="srv-face" x1="0" y1="0" x2="0" y2="1">
          {stop("var(--white)", "0", 0.1)}
          {stop("var(--blue)", "1", 0.12)}
        </linearGradient>
        <linearGradient id="srv-top" x1="0" y1="1" x2="1" y2="0">
          {stop("var(--blue)", "0", 0.55)}
          {stop("var(--white)", "1", 0.28)}
        </linearGradient>
        <linearGradient id="srv-side" x1="0" y1="0" x2="1" y2="0">
          {stop("var(--blue)", "0", 0.4)}
          {stop("var(--navy)", "1", 1)}
        </linearGradient>
        <linearGradient id="srv-sweep" x1="0" y1="0" x2="1" y2="0">
          {stop("var(--white)", "0", 0)}
          {stop("var(--white)", "0.5", 0.18)}
          {stop("var(--white)", "1", 0)}
        </linearGradient>
        <clipPath id="srv-fronts">
          {LAYOUT.map(({ y, h }) => (
            <rect key={y} x={X} y={y} width={W} height={h} rx={3} />
          ))}
        </clipPath>
      </defs>

      <ellipse cx="300" cy="330" rx="290" ry="270" fill="url(#srv-glow)" className="hero-glow" />
      <ellipse cx="290" cy={last.y + last.h + 30} rx="250" ry="14" className="srv-shadow" />
      {SERVERS}
      <g clipPath="url(#srv-fronts)">
        <rect x="-140" y="60" width="140" height="560" fill="url(#srv-sweep)" className="hero-sweep" transform="skewX(-14)" />
      </g>
    </svg>
  );
}
