const TRACES: { d: string; end: [number, number] }[] = [
  { d: "M1440 180 H1240 L1180 240 H1020", end: [1020, 240] },
  { d: "M1440 330 H1300 L1260 290 H1110", end: [1110, 290] },
  { d: "M1440 690 H1280 L1220 630 H1060", end: [1060, 630] },
  { d: "M1440 790 H1180 L1140 750 H980", end: [980, 750] },
  { d: "M0 760 H140 L200 700 H360", end: [360, 700] },
  { d: "M0 140 H90 L140 90 H300", end: [300, 90] },
  { d: "M760 900 V820 L800 780 H900", end: [900, 780] },
];

/** Decorative traces that draw in on load (stroke-dashoffset), each ending in a node. */
export function CircuitTraces() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full"
      aria-hidden
      focusable={false}
    >
      {TRACES.map((t, i) => (
        <g key={i} style={{ "--i": i } as React.CSSProperties}>
          <path d={t.d} pathLength={1} className="hero-trace" />
          <circle cx={t.end[0]} cy={t.end[1]} r={3.5} className="hero-node" />
        </g>
      ))}
    </svg>
  );
}
