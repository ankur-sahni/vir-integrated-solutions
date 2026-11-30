type Unit = { kind: "patch" | "switch" | "blank" | "firewall" | "server" | "ups"; u: number };

const UNITS: Unit[] = [
  { kind: "patch", u: 1 },
  { kind: "switch", u: 1 },
  { kind: "switch", u: 1 },
  { kind: "blank", u: 1 },
  { kind: "firewall", u: 1 },
  { kind: "server", u: 2 },
  { kind: "server", u: 2 },
  { kind: "server", u: 2 },
  { kind: "blank", u: 1 },
  { kind: "ups", u: 3 },
];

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
      <rect x={X0} y={top} width={W} height={h} rx={3} fill="url(#unit-face)" />
      <rect x={X0} y={top} width={W} height={h} rx={3} fill="none" style={{ stroke: "var(--white)", strokeOpacity: 0.08 }} />
      {renderUnit(unit, top, h, () => led++, variant)}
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

function renderUnit(unit: Unit, top: number, h: number, nextLed: () => number, variant: Variant) {
  const cy = top + h / 2;
  const leds = (positions: number[], y = cy, live = false) =>
    positions.map((x) => {
      const i = nextLed();
      return (
        <circle
          key={`l${x}-${y}`}
          cx={x}
          cy={y}
          r={2.4}
          className={variant === "story" ? "story-led" : `hero-led ${live ? "hero-led-live" : ""}`}
          style={{ "--i": i } as React.CSSProperties}
        />
      );
    });

  switch (unit.kind) {
    case "patch":
      return (
        <g>
          {Array.from({ length: 24 }, (_, i) => (
            <rect key={i} x={104 + i * 9.4} y={cy - 4} width={6.4} height={8} rx={1.2} style={{ fill: "var(--navy)" }} />
          ))}
          {leds([352])}
        </g>
      );
    case "switch":
      return (
        <g>
          {Array.from({ length: 12 }, (_, col) =>
            [0, 1].map((row) => (
              <rect key={`${col}-${row}`} x={104 + col * 15} y={top + 5 + row * 9} width={11} height={7} rx={1.2} style={{ fill: "var(--navy)" }} />
            )),
          )}
          <rect x={292} y={top + 6} width={22} height={15} rx={2} style={{ fill: "var(--navy)" }} />
          {leds([328, 340], cy, true)}
          {leds([352])}
        </g>
      );
    case "firewall":
      return (
        <g>
          <rect x={104} y={cy - 1} width={84} height={2} rx={1} style={{ fill: "var(--blue-on-dark)", opacity: 0.5 }} />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={204 + i * 15} y={cy - 4} width={11} height={8} rx={1.2} style={{ fill: "var(--navy)" }} />
          ))}
          {leds([328, 340, 352])}
        </g>
      );
    case "server":
      return (
        <g>
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i}>
              <rect x={104 + i * 24} y={top + 6} width={20} height={h - 12} rx={2} style={{ fill: "var(--navy)", fillOpacity: 0.75 }} />
              <rect x={108 + i * 24} y={top + h - 14} width={12} height={2} rx={1} style={{ fill: "var(--white)", fillOpacity: 0.18 }} />
            </g>
          ))}
          <rect x={304} y={top + 10} width={30} height={h - 20} rx={2} style={{ fill: "var(--white)", fillOpacity: 0.06 }} />
          {leds([346, 356], top + 14)}
          {leds([351], top + h - 14, true)}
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
          {leds([344, 356], top + 20)}
          {leds([350], top + h - 20)}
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
