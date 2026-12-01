type Unit = { kind: "patch" | "switch" | "blank" | "firewall" | "server" | "ups"; u: number };

const UNITS: Unit[] = [
  { kind: "patch", u: 1 },
  { kind: "switch", u: 1 },
  { kind: "switch", u: 1 },
  { kind: "firewall", u: 1 },
  { kind: "blank", u: 1 },
  { kind: "server", u: 1 },
  { kind: "server", u: 1 },
  { kind: "server", u: 1 },
  { kind: "server", u: 2 },
  { kind: "server", u: 2 },
  { kind: "ups", u: 3 },
];

type Tone = "ok" | "fault" | "info";

// Fixed pseudo-random spread so lit ports and busy drives look organic but render identically on server and client.
const chance = (seed: number) => ((seed * 2654435761) >>> 0) % 100;

// The two failed lights in the rack: one server's health LED and one drive in the first 2U server.
const FAULTS = new Set(["health-6", "bay-8-5"]);

const U = 27;
const GAP = 7;
const X0 = 92;
const X1 = 368;
const W = X1 - X0;
const TOP = 96;

const stop = (color: string, offset: string, opacity = 1) => (
  <stop offset={offset} style={{ stopColor: color, stopOpacity: opacity }} />
);

const LAYOUT = UNITS.reduce<{ unit: Unit; top: number; h: number }[]>((acc, unit) => {
  const prev = acc[acc.length - 1];
  const top = prev ? prev.top + prev.h + GAP : TOP;
  return [...acc, { unit, top, h: unit.u * U }];
}, []);

type Variant = "hero" | "story";

function buildUnits(variant: Variant) {
  let led = 0;
  return LAYOUT.map(({ unit, top, h }, index) => (
    <g key={index} data-layer={unit.kind === "blank" ? undefined : unit.kind}>
      <rect x={X0} y={top} width={W} height={h} rx={3} style={{ fill: "var(--navy)", fillOpacity: 0.6 }} />
      <rect x={X0} y={top} width={W} height={h} rx={3} fill="url(#unit-face)" />
      <rect x={X0} y={top} width={W} height={h} rx={3} fill="none" style={{ stroke: "var(--white)", strokeOpacity: 0.08 }} />
      {renderUnit(unit, index, top, h, () => led++, variant)}
    </g>
  ));
}

// Static markup, so build it once rather than per render.
const UNIT_MARKUP = { hero: buildUnits("hero"), story: buildUnits("story") };

/**
 * Front-and-side view of a populated rack. Stands in for the 3D render until the client's images arrive.
 * "story" tags each unit with data-layer so the data-centre story can slide layers in.
 */
export function RackIllustration({ className = "", variant = "hero" }: { className?: string; variant?: Variant }) {
  const units = UNIT_MARKUP[variant];
  const hero = variant === "hero";

  return (
    <svg viewBox="0 0 520 660" className={className} role="img" aria-label="Server rack populated with network, security, compute and power equipment">
      <defs>
        <linearGradient id="frame-front" x1="0" y1="0" x2="0" y2="1">
          {stop("var(--navy)", "0", 1)}
          {stop("var(--blue)", "1", 0.18)}
        </linearGradient>
        <linearGradient id="frame-side" x1="0" y1="0" x2="1" y2="0">
          {stop("var(--blue)", "0", 0.22)}
          {stop("var(--navy)", "1", 1)}
        </linearGradient>
        <linearGradient id="frame-top" x1="0" y1="1" x2="1" y2="0">
          {stop("var(--blue)", "0", 0.35)}
          {stop("var(--white)", "1", 0.2)}
        </linearGradient>
        <linearGradient id="unit-face" x1="0" y1="0" x2="0" y2="1">
          {stop("var(--white)", "0", 0.1)}
          {stop("var(--white)", "1", 0.03)}
        </linearGradient>
        <radialGradient id="rack-glow" cx="0.5" cy="0.5" r="0.5">
          {stop("var(--blue)", "0", 0.45)}
          {stop("var(--blue)", "1", 0)}
        </radialGradient>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          {stop("var(--white)", "0", 0)}
          {stop("var(--white)", "0.5", 0.22)}
          {stop("var(--white)", "1", 0)}
        </linearGradient>
        <radialGradient id="halo-ok">
          {stop("var(--led-green)", "0", 0.55)}
          {stop("var(--led-green)", "1", 0)}
        </radialGradient>
        <radialGradient id="halo-fault">
          {stop("var(--led-red)", "0", 0.6)}
          {stop("var(--led-red)", "1", 0)}
        </radialGradient>
        <radialGradient id="halo-info">
          {stop("var(--blue-on-dark)", "0", 0.5)}
          {stop("var(--blue-on-dark)", "1", 0)}
        </radialGradient>
        <clipPath id="front-clip">
          <rect x="64" y="70" width="332" height="560" rx="8" />
        </clipPath>
      </defs>

      <ellipse cx="270" cy="360" rx="250" ry="300" fill="url(#rack-glow)" className={hero ? "hero-glow" : "story-glow"} />
      <ellipse cx="250" cy="640" rx="200" ry="14" style={{ fill: "var(--navy)", opacity: 0.6 }} />

      {/* Side and top faces give the rack depth. */}
      <path d="M396 70 L468 30 L468 590 L396 630 Z" fill="url(#frame-side)" />
      <path d="M64 70 L136 30 L468 30 L396 70 Z" fill="url(#frame-top)" />
      <path d="M396 70 L468 30" style={{ stroke: "var(--blue-on-dark)", strokeOpacity: 0.5 }} strokeWidth="1" />
      {[120, 210, 300, 390, 480].map((vy) => (
        <path key={vy} d={`M410 ${vy - 6} L454 ${vy - 30}`} style={{ stroke: "var(--white)", strokeOpacity: 0.07 }} strokeWidth="6" strokeLinecap="round" />
      ))}

      <rect x="64" y="70" width="332" height="560" rx="8" fill="url(#frame-front)" />
      <rect x="64.5" y="70.5" width="331" height="559" rx="7.5" fill="none" style={{ stroke: "var(--blue-on-dark)", strokeOpacity: 0.35 }} />

      {/* Mounting rails */}
      {[76, 372].map((rx) => (
        <g key={rx}>
          <rect x={rx} y="86" width="12" height="528" rx="2" style={{ fill: "var(--white)", fillOpacity: 0.05 }} />
          {Array.from({ length: 22 }, (_, i) => (
            <rect key={i} x={rx + 4} y={92 + i * 24} width="4" height="4" rx="1" style={{ fill: "var(--navy)" }} />
          ))}
        </g>
      ))}

      <g>{units}</g>

      {hero && (
        <g clipPath="url(#front-clip)">
          <rect x="-140" y="40" width="140" height="620" fill="url(#sweep)" className="hero-sweep" transform="skewX(-14)" />
        </g>
      )}
    </svg>
  );
}

function renderUnit(unit: Unit, index: number, top: number, h: number, nextLed: () => number, variant: Variant) {
  const cy = top + h / 2;
  const led = (x: number, y: number, tone: Tone = "ok", { r = 2.2, busy = false } = {}) => {
    const i = nextLed();
    const motion = variant === "story" ? "story-led" : `hero-led ${busy ? "hero-led-busy" : tone === "fault" ? "hero-led-fault" : ""}`;
    return (
      <g key={`l${x}-${y}`} className={`rack-led rack-led-${tone} ${motion}`} style={{ "--i": i, "--busy": `${1.1 + (chance(i + 7) % 10) * 0.17}s` } as React.CSSProperties}>
        <circle cx={x} cy={y} r={r * 2.8} fill={`url(#halo-${tone})`} />
        <circle cx={x} cy={y} r={r} className="rack-led-core" />
      </g>
    );
  };
  const status = (y = cy) => [
    led(336, y),
    led(347, y, FAULTS.has(`health-${index}`) ? "fault" : "ok"),
    led(358, y, "info", { r: 1.5 }),
  ];

  switch (unit.kind) {
    case "patch":
      return (
        <g>
          {Array.from({ length: 24 }, (_, i) => (
            <rect key={i} x={104 + i * 9.4} y={cy - 4} width={6.4} height={8} rx={1.2} style={{ fill: "var(--navy)" }} />
          ))}
        </g>
      );
    case "switch":
      return (
        <g>
          {Array.from({ length: 12 }, (_, col) =>
            [0, 1].map((row) => {
              const x = 104 + col * 15;
              const y = top + 5 + row * 9;
              const seed = index * 31 + col * 2 + row;
              const linked = chance(seed) < 62;
              return (
                <g key={`${col}-${row}`}>
                  <rect x={x} y={y} width={11} height={7} rx={1.2} style={{ fill: "var(--navy)" }} />
                  {linked && led(x + 8.6, y + 2.2, "ok", { r: 1.1, busy: chance(seed + 3) < 45 })}
                </g>
              );
            }),
          )}
          <rect x={292} y={top + 6} width={22} height={15} rx={2} style={{ fill: "var(--navy)" }} />
          {led(328, cy)}
          {led(340, cy)}
          {led(352, cy, "info", { r: 1.5 })}
        </g>
      );
    case "firewall":
      return (
        <g>
          <rect x={104} y={cy - 1} width={84} height={2} rx={1} style={{ fill: "var(--blue-on-dark)", opacity: 0.5 }} />
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <rect x={204 + i * 15} y={cy - 4} width={11} height={8} rx={1.2} style={{ fill: "var(--navy)" }} />
              {i < 4 && led(204 + i * 15 + 8.6, cy - 1.8, "ok", { r: 1.1, busy: i % 2 === 0 })}
            </g>
          ))}
          {status()}
        </g>
      );
    case "server":
      return unit.u === 1 ? (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const x = 100 + i * 21;
            const seed = index * 17 + i;
            return (
              <g key={i}>
                <rect x={x} y={top + 4} width={18} height={h - 8} rx={1.6} style={{ fill: "var(--navy)", fillOpacity: 0.8 }} />
                <rect x={x + 3} y={top + h - 8} width={9} height={1.6} rx={0.8} style={{ fill: "var(--white)", fillOpacity: 0.16 }} />
                {chance(seed) < 80 && led(x + 13.5, top + 8.5, "ok", { r: 1.1, busy: chance(seed + 5) < 40 })}
              </g>
            );
          })}
          {Array.from({ length: 10 }, (_, i) =>
            [0, 1].map((row) => (
              <circle key={`${i}-${row}`} cx={274 + i * 5} cy={cy - 3 + row * 6} r={0.9} style={{ fill: "var(--white)", fillOpacity: 0.14 }} />
            )),
          )}
          {status()}
        </g>
      ) : (
        <g>
          {Array.from({ length: 4 }, (_, col) =>
            [0, 1, 2].map((row) => {
              const x = 100 + col * 50;
              const y = top + 5 + row * 17;
              const seed = index * 23 + col * 3 + row;
              const bay = `bay-${index}-${col * 3 + row}`;
              return (
                <g key={`${col}-${row}`}>
                  <rect x={x} y={y} width={46} height={15} rx={1.6} style={{ fill: "var(--navy)", fillOpacity: 0.8 }} />
                  <rect x={x + 4} y={y + 6.5} width={26} height={2} rx={1} style={{ fill: "var(--white)", fillOpacity: 0.14 }} />
                  {FAULTS.has(bay)
                    ? led(x + 40, y + 7.5, "fault", { r: 1.2 })
                    : chance(seed) < 85 && led(x + 40, y + 7.5, "ok", { r: 1.2, busy: chance(seed + 9) < 40 })}
                </g>
              );
            }),
          )}
          <rect x={304} y={top + 10} width={22} height={h - 20} rx={2} style={{ fill: "var(--white)", fillOpacity: 0.06 }} />
          {status(top + 14)}
        </g>
      );
    case "ups":
      return (
        <g>
          <rect x={112} y={top + 14} width={70} height={h - 28} rx={4} style={{ fill: "var(--navy)" }} />
          <rect x={120} y={top + 24} width={54} height={18} rx={2} className="hero-screen" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={204} y={top + 12 + i * 6} width={120} height={2.4} rx={1.2} style={{ fill: "var(--white)", fillOpacity: 0.08 }} />
          ))}
          {led(340, top + 20)}
          {led(352, top + 20)}
          {[0, 1, 2, 3].map((i) => led(122 + i * 9, top + h - 22, "ok", { r: 1.3 }))}
          {led(350, top + h - 20, "info", { r: 1.5 })}
        </g>
      );
    default:
      return (
        <g>
          {Array.from({ length: 30 }, (_, i) => (
            <circle key={i} cx={110 + i * 8.4} cy={cy} r={1.2} style={{ fill: "var(--white)", fillOpacity: 0.12 }} />
          ))}
        </g>
      );
  }
}
