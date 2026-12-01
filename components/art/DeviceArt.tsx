import type { ReactNode } from "react";
import type { ArtKind } from "@/config/images";

// Oblique projection: depth runs up and to the right, matching the hero rack.
const DX = 0.62;
const DY = -0.36;

const pts = (p: [number, number][]) => p.map(([x, y]) => `${+x.toFixed(1)},${+y.toFixed(1)}`).join(" ");

function Box({ x, y, w, h, d, children }: { x: number; y: number; w: number; h: number; d: number; children?: ReactNode }) {
  const dx = d * DX;
  const dy = d * DY;
  return (
    <g>
      <polygon points={pts([[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]])} fill="url(#da-top)" />
      <polygon points={pts([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]])} fill="url(#da-side)" />
      <rect x={x} y={y} width={w} height={h} rx={3} fill="url(#da-front)" />
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={2.5} fill="none" className="da-edge" />
      {children}
    </g>
  );
}

// Fixed spread from position so a third of the lights flicker, each on its own period, identically on server and client.
const Led = ({ x, y, r = 2.4 }: { x: number; y: number; r?: number }) => {
  const seed = Math.round(x * 7 + y * 13);
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      className={`da-led ${seed % 3 === 0 ? "da-led-busy" : ""}`}
      style={{ "--n": Math.round(x / 30), "--busy": `${1.2 + (seed % 9) * 0.18}s` } as React.CSSProperties}
    />
  );
};

function row(n: number, fn: (i: number) => ReactNode) {
  return Array.from({ length: n }, (_, i) => fn(i));
}

const port = (x: number, y: number, w = 9, h = 7) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={1.2} className="da-port" />;

function Server({ x, y }: { x: number; y: number }) {
  return (
    <Box x={x} y={y} w={230} h={46} d={110}>
      {row(8, (i) => (
        <g key={i}>
          <rect x={x + 10 + i * 20} y={y + 7} width={16} height={32} rx={2} className="da-port" />
          <rect x={x + 13 + i * 20} y={y + 33} width={10} height={2} rx={1} className="da-dim" />
        </g>
      ))}
      <rect x={x + 176} y={y + 9} width={22} height={28} rx={2} className="da-dim" />
      <Led x={x + 208} y={y + 16} />
      <Led x={x + 218} y={y + 16} />
      <Led x={x + 213} y={y + 32} />
    </Box>
  );
}

function Switch({ x, y, w = 250 }: { x: number; y: number; w?: number }) {
  const cols = Math.floor((w - 60) / 12);
  return (
    <Box x={x} y={y} w={w} h={28} d={110}>
      {row(cols, (c) => [port(x + 10 + c * 12, y + 5), port(x + 10 + c * 12, y + 15)])}
      <Led x={x + w - 26} y={y + 14} />
      <Led x={x + w - 15} y={y + 14} />
    </Box>
  );
}

function Firewall({ x, y }: { x: number; y: number }) {
  return (
    <Box x={x} y={y} w={230} h={34} d={110}>
      <rect x={x + 12} y={y + 15} width={70} height={4} rx={2} className="da-accent" />
      {row(6, (i) => port(x + 96 + i * 14, y + 13, 10, 8))}
      <Led x={x + 196} y={y + 17} />
      <Led x={x + 206} y={y + 17} />
      <Led x={x + 216} y={y + 17} />
    </Box>
  );
}

const RACK_UNITS = [16, 16, 16, 30, 30, 16, 44];
const RACK_TOPS = RACK_UNITS.map((_, i) => 22 + RACK_UNITS.slice(0, i).reduce((sum, h) => sum + h + 5, 0));

function Rack({ x, y, smart }: { x: number; y: number; smart?: boolean }) {
  return (
    <Box x={x} y={y} w={140} h={226} d={92}>
      {RACK_UNITS.map((h, i) => {
        const top = y + RACK_TOPS[i];
        return (
          <g key={i}>
            <rect x={x + 14} y={top} width={112} height={h} rx={2} className="da-unit" />
            <Led x={x + 116} y={top + h / 2} r={2} />
            {h > 20 && <Led x={x + 107} y={top + h / 2} r={2} />}
          </g>
        );
      })}
      {smart && (
        <>
          <rect x={x + 6} y={y + 6} width={128} height={214} rx={4} className="da-glass" />
          <path d={`M${x + 20} ${y + 200} L${x + 70} ${y + 16}`} className="da-glint" />
          <rect x={x + 48} y={y + 8} width={44} height={9} rx={2} className="da-screen" />
        </>
      )}
    </Box>
  );
}

function Ups({ x, y }: { x: number; y: number }) {
  return (
    <Box x={x} y={y} w={112} h={170} d={124}>
      <rect x={x + 18} y={y + 22} width={76} height={34} rx={4} className="da-port" />
      <rect x={x + 26} y={y + 30} width={60} height={18} rx={2} className="da-screen" />
      {row(3, (i) => (
        <circle key={i} cx={x + 34 + i * 22} cy={y + 74} r={5} className="da-port" />
      ))}
      {row(9, (i) => (
        <rect key={i} x={x + 18} y={y + 96 + i * 7} width={76} height={2.6} rx={1.3} className="da-dim" />
      ))}
      <Led x={x + 90} y={y + 74} />
    </Box>
  );
}

function Router({ x, y }: { x: number; y: number }) {
  const dx = 100 * DX;
  const dy = 100 * DY;
  return (
    <g>
      {[0.25, 0.75].map((t) => {
        const ax = x + 200 * t + dx * 0.7;
        const ay = y + dy * 0.7;
        return (
          <g key={t}>
            <path d={`M${ax} ${ay} L${ax - 6} ${ay - 70}`} className="da-antenna" />
            <circle cx={ax - 6} cy={ay - 72} r={4} className="da-dim" />
          </g>
        );
      })}
      <Box x={x} y={y} w={200} h={32} d={100}>
        {row(5, (i) => port(x + 12 + i * 14, y + 12, 10, 8))}
        <rect x={x + 96} y={y + 14} width={50} height={4} rx={2} className="da-accent" />
        <Led x={x + 166} y={y + 16} />
        <Led x={x + 178} y={y + 16} />
      </Box>
    </g>
  );
}

function Laptop() {
  const bx = 92;
  const by = 214;
  const d = 130;
  const dx = d * DX;
  const dy = d * DY;
  const hinge = [bx + dx * 0.92, by + dy * 0.92] as const;
  const W = 216;
  const lift = 150;
  return (
    <g>
      <polygon
        points={pts([
          [hinge[0], hinge[1]],
          [hinge[0] + W, hinge[1]],
          [hinge[0] + W - 16, hinge[1] - lift],
          [hinge[0] - 16, hinge[1] - lift],
        ])}
        fill="url(#da-front)"
        className="da-edge"
      />
      <polygon
        points={pts([
          [hinge[0] + 10, hinge[1] - 10],
          [hinge[0] + W - 10, hinge[1] - 10],
          [hinge[0] + W - 24, hinge[1] - lift + 10],
          [hinge[0] - 4, hinge[1] - lift + 10],
        ])}
        className="da-screen-fill"
      />
      {row(5, (i) => (
        <rect key={i} x={hinge[0] + 8 - i * 1.8} y={hinge[1] - lift + 26 + i * 20} width={[90, 140, 70, 120, 60][i]} height={5} rx={2.5} className={i % 2 ? "da-dim" : "da-code"} />
      ))}
      <Box x={bx} y={by} w={W} h={10} d={d} />
      <polygon
        points={pts([
          [bx + 30 + dx * 0.15, by + dy * 0.15],
          [bx + 30 + dx * 0.72, by + dy * 0.72],
          [bx + W - 30 + dx * 0.72, by + dy * 0.72],
          [bx + W - 30 + dx * 0.15, by + dy * 0.15],
        ])}
        className="da-port"
      />
    </g>
  );
}

function TouchPanel() {
  return (
    <g>
      <path d="M150 256 L170 214 M250 256 L230 214" className="da-antenna" />
      <Box x={70} y={52} w={256} h={162} d={14}>
        <rect x={80} y={62} width={236} height={142} rx={3} className="da-screen-fill" />
        <rect x={96} y={80} width={80} height={52} rx={4} className="da-dim" />
        <rect x={188} y={80} width={112} height={8} rx={4} className="da-code" />
        <rect x={188} y={98} width={84} height={8} rx={4} className="da-dim" />
        <path d="M100 176 C 140 150, 170 190, 210 160 S 270 150, 296 172" className="da-ink" />
      </Box>
    </g>
  );
}

function AccessPoint() {
  return (
    <g>
      <path d="M90 148 L90 166 A110 40 0 0 0 310 166 L310 148" fill="url(#da-side)" />
      <ellipse cx={200} cy={148} rx={110} ry={40} fill="url(#da-top)" />
      <ellipse cx={200} cy={148} rx={110} ry={40} fill="none" className="da-edge" />
      <ellipse cx={200} cy={148} rx={26} ry={9.5} className="da-ring" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${200 - 40 - i * 24} ${100 - i * 18} Q200 ${70 - i * 26} ${200 + 40 + i * 24} ${100 - i * 18}`} className="da-wave" style={{ opacity: 0.55 - i * 0.15 }} />
      ))}
    </g>
  );
}

function Camera() {
  return (
    <g>
      <path d="M110 84 L110 100 A90 30 0 0 0 290 100 L290 84" fill="url(#da-side)" />
      <ellipse cx={200} cy={84} rx={90} ry={30} fill="url(#da-top)" />
      <path d="M128 100 A72 92 0 0 0 272 100 Z" fill="url(#da-front)" />
      <path d="M128 100 A72 92 0 0 0 272 100" fill="none" className="da-edge" />
      <circle cx={200} cy={146} r={30} className="da-port" />
      <circle cx={200} cy={146} r={19} className="da-lens" />
      <circle cx={192} cy={138} r={5} className="da-glint-dot" />
      <Led x={236} y={118} />
    </g>
  );
}

function Biometric() {
  return (
    <Box x={146} y={46} w={108} h={196} d={30}>
      <circle cx={200} cy={62} r={4} className="da-lens" />
      <rect x={160} y={76} width={80} height={70} rx={4} className="da-screen-fill" />
      <circle cx={200} cy={104} r={14} className="da-dim" />
      <rect x={184} y={124} width={32} height={10} rx={5} className="da-dim" />
      <ellipse cx={200} cy={196} rx={22} ry={28} className="da-port" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={200} cy={196} rx={6 + i * 4.5} ry={8 + i * 5.5} className="da-ring-thin" />
      ))}
    </Box>
  );
}

function DeskPhone() {
  return (
    <g>
      <Box x={92} y={150} w={216} h={62} d={120}>
        <rect x={108} y={162} width={78} height={38} rx={3} className="da-screen-fill" />
        {row(4, (r) =>
          row(3, (c) => <rect key={`${r}-${c}`} x={206 + c * 28} y={158 + r * 12} width={20} height={7} rx={2} className="da-port" />),
        )}
      </Box>
      <rect x={88} y={112} width={70} height={30} rx={13} fill="url(#da-top)" className="da-edge" />
      <Led x={292} y={150} />
    </g>
  );
}

function Code() {
  return (
    <g>
      <rect x={52} y={52} width={246} height={176} rx={10} fill="url(#da-front)" />
      <rect x={52.5} y={52.5} width={245} height={175} rx={9.5} fill="none" className="da-edge" />
      <rect x={52} y={52} width={246} height={24} rx={10} className="da-unit" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={68 + i * 12} cy={64} r={3.2} className="da-dim" />
      ))}
      {[
        [72, 96, 70, "da-code"],
        [150, 96, 60, "da-dim"],
        [88, 114, 110, "da-dim"],
        [88, 132, 80, "da-code"],
        [176, 132, 50, "da-dim"],
        [104, 150, 96, "da-dim"],
        [88, 168, 60, "da-code"],
        [72, 186, 40, "da-dim"],
      ].map(([x, y, w, c], i) => (
        <rect key={i} x={x} y={y} width={w} height={6} rx={3} className={c as string} />
      ))}
      <rect x={262} y={110} width={86} height={150} rx={14} fill="url(#da-top)" />
      <rect x={262.5} y={110.5} width={85} height={149} rx={13.5} fill="none" className="da-edge" />
      <rect x={270} y={124} width={70} height={122} rx={6} className="da-screen-fill" />
      <rect x={278} y={134} width={54} height={26} rx={4} className="da-dim" />
      <rect x={278} y={168} width={40} height={6} rx={3} className="da-code" />
      <rect x={278} y={180} width={54} height={6} rx={3} className="da-dim" />
      <rect x={278} y={218} width={54} height={16} rx={5} className="da-accent" />
    </g>
  );
}

const scenes: Record<ArtKind, () => ReactNode> = {
  server: () => <Server x={70} y={150} />,
  switch: () => <Switch x={66} y={160} />,
  firewall: () => <Firewall x={74} y={156} />,
  router: () => <Router x={90} y={170} />,
  network: () => (
    <>
      <Switch x={74} y={196} w={230} />
      <Firewall x={74} y={154} />
      <Switch x={74} y={118} w={230} />
    </>
  ),
  rack: () => <Rack x={120} y={34} />,
  "smart-rack": () => <Rack x={120} y={34} smart />,
  ups: () => <Ups x={134} y={74} />,
  laptop: () => <Laptop />,
  "touch-panel": () => <TouchPanel />,
  "access-point": () => <AccessPoint />,
  camera: () => <Camera />,
  biometric: () => <Biometric />,
  phone: () => <DeskPhone />,
  code: () => <Code />,
};

/** Stand-in device illustrations, drawn in the same light as the hero rack. */
export function DeviceArt({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={`device-art ${className}`} aria-hidden focusable={false}>
      <ellipse cx={200} cy={262} rx={150} ry={12} className="da-shadow" />
      <g className="da-body">{scenes[kind]()}</g>
    </svg>
  );
}

/** Shared gradients for every DeviceArt on the page; rendered once in the layout. */
export function DeviceArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable={false}>
      <defs>
        <linearGradient id="da-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--navy) 78%, var(--blue))" }} />
          <stop offset="1" style={{ stopColor: "var(--navy)" }} />
        </linearGradient>
        <linearGradient id="da-top" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--navy) 55%, var(--white))" }} />
          <stop offset="1" style={{ stopColor: "color-mix(in srgb, var(--navy) 30%, var(--white))" }} />
        </linearGradient>
        <linearGradient id="da-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--navy) 85%, var(--blue))" }} />
          <stop offset="1" style={{ stopColor: "color-mix(in srgb, var(--navy) 75%, black)" }} />
        </linearGradient>
        {/* Blue-glass variants for devices drawn on navy (page headers). */}
        <linearGradient id="da-front-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--blue)", stopOpacity: 0.42 }} />
          <stop offset="1" style={{ stopColor: "var(--blue)", stopOpacity: 0.14 }} />
        </linearGradient>
        <linearGradient id="da-top-dark" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--blue)", stopOpacity: 0.6 }} />
          <stop offset="1" style={{ stopColor: "var(--white)", stopOpacity: 0.32 }} />
        </linearGradient>
        <linearGradient id="da-side-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--blue)", stopOpacity: 0.3 }} />
          <stop offset="1" style={{ stopColor: "var(--navy)", stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
}
