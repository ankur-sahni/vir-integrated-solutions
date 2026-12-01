import "./about.css";

// Positions are real coordinates, projected as x = (lon - 72) * 60, y = (36 - lat) * 60.
const project = (lon: number, lat: number) => ({ x: +((lon - 72) * 60).toFixed(1), y: +((36 - lat) * 60).toFixed(1) });

const HQ = project(76.69, 30.78);

const regions = [
  { name: "Jammu & Kashmir", ...project(74.83, 33.4), side: "right" },
  { name: "Himachal Pradesh", ...project(77.2, 31.9), side: "right" },
  { name: "Punjab", ...project(75.3, 30.9), side: "left" },
  { name: "Haryana", ...project(76.4, 29.3), side: "left" },
  { name: "Delhi", ...project(77.21, 28.61), side: "right" },
  { name: "Uttarakhand", ...project(79.0, 30.1), side: "right" },
  { name: "Uttar Pradesh", ...project(80.5, 27.0), side: "left" },
  { name: "Rajasthan", ...project(74.0, 26.9), side: "right" },
] as const;

/** Bends each link slightly so the network reads as drawn, not ruled. */
function link(x: number, y: number) {
  const mx = (HQ.x + x) / 2;
  const my = (HQ.y + y) / 2;
  const dx = x - HQ.x;
  const dy = y - HQ.y;
  return `M${HQ.x} ${HQ.y} Q${(mx - dy * 0.18).toFixed(1)} ${(my + dx * 0.18).toFixed(1)} ${x} ${y}`;
}

/** Stylised map: the head office linked to each northern state and territory we serve. */
export function CoverageMap({ className = "", reveal = true }: { className?: string; reveal?: boolean }) {
  return (
    <svg viewBox="40 110 580 500" className={`coverage-map ${className}`} data-reveal={reveal || undefined} aria-hidden focusable={false}>
      <defs>
        <pattern id="map-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1.3" className="map-dot" />
        </pattern>
        <radialGradient id="map-fade" cx="50%" cy="48%" r="60%">
          <stop offset="0.4" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="map-mask">
          <rect x="40" y="110" width="580" height="500" fill="url(#map-fade)" />
        </mask>
      </defs>
      <rect x="40" y="110" width="580" height="500" fill="url(#map-dots)" mask="url(#map-mask)" />

      {regions.map((r, i) => (
        <path key={r.name} d={link(r.x, r.y)} pathLength={1} className="map-link" style={{ "--i": i } as React.CSSProperties} />
      ))}

      {regions.map((r, i) => (
        <g key={r.name} className="map-node" style={{ "--i": i } as React.CSSProperties}>
          <circle cx={r.x} cy={r.y} r="6" className="map-node-dot" />
          <text x={r.side === "right" ? r.x + 16 : r.x - 16} y={r.y + 6} textAnchor={r.side === "right" ? "start" : "end"} className="map-label">
            {r.name}
          </text>
        </g>
      ))}

      <circle cx={HQ.x} cy={HQ.y} r="10" className="map-hq-pulse" />
      <circle cx={HQ.x} cy={HQ.y} r="9" className="map-hq" />
      <text x={HQ.x + 20} y={HQ.y + 2} className="map-label map-label-hq">
        Mohali
      </text>
      <text x={HQ.x + 20} y={HQ.y + 24} className="map-label map-label-sub">
        Head office
      </text>
    </svg>
  );
}
