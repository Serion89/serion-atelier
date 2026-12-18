// Generated plates: works without a real image get a drawn SVG motif.
const SOOT = "#17151a";
const INK = "#0d0c0f";
const LINE = "#efe6d6";
const RED = "#ff2a3a";
const TEAL = "#6fa293";
const mono = "JetBrains Mono, monospace";

export function Streams() {
  // `><`: streams gather into one point, then fan out again.
  const ys = Array.from({ length: 11 }, (_, i) => 30 + i * 24);
  return (
    <g fill="none" strokeLinecap="round">
      {ys.map((y, i) => (
        <g key={y} stroke={i === 5 ? RED : LINE} strokeOpacity={i === 5 ? 1 : 0.3 + (i % 3) * 0.12}>
          <path d={`M10 ${y} C 110 ${y}, 150 150, 186 150`} strokeWidth={i === 5 ? 2.5 : 1.1} />
          <path d={`M214 150 C 250 150, 290 ${y}, 390 ${y}`} strokeWidth={i === 5 ? 2.5 : 1.1} />
        </g>
      ))}
      <circle cx="186" cy="150" r="4" fill={RED} />
      <circle cx="214" cy="150" r="4" fill={RED} />
    </g>
  );
}

function Brigade() {
  const top = [200, 60] as const;
  const mid = [100, 200, 300].map((x) => [x, 150] as const);
  const low = [55, 125, 165, 235, 275, 345].map((x) => [x, 240] as const);
  return (
    <g fontFamily={mono} fontSize="10">
      {mid.map(([x, y]) => <line key={`t${x}`} x1={top[0]} y1={top[1]} x2={x} y2={y} stroke={RED} strokeOpacity="0.7" />)}
      {low.map(([x, y], i) => {
        const [mx, my] = mid[Math.floor(i / 2)];
        return <line key={`m${x}`} x1={mx} y1={my} x2={x} y2={y} stroke={LINE} strokeOpacity="0.35" />;
      })}
      <circle cx={top[0]} cy={top[1]} r="22" fill={INK} stroke={RED} strokeWidth="2" />
      <text x="200" y="64" textAnchor="middle" fill={LINE}>chef</text>
      {mid.map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="15" fill={INK} stroke={LINE} strokeWidth="1.5" />
          <text x={x} y={y + 3} textAnchor="middle" fill={LINE} fontSize="8">sonnet</text>
        </g>
      ))}
      {low.map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill={INK} stroke={TEAL} strokeWidth="1.2" />)}
      <text x="200" y="285" textAnchor="middle" fill={TEAL} fillOpacity="0.8">read · build · review</text>
    </g>
  );
}

function Crosshair() {
  const marks = [
    [110, 85],
    [290, 80],
    [255, 200],
    [130, 205],
    [200, 140],
  ];
  return (
    <g fontFamily={mono} fontSize="10">
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x="40" y={40 + i * 26} width={160 + ((i * 53) % 150)} height="6" fill={LINE} fillOpacity="0.12" />
      ))}
      {marks.map(([x, y], i) => (
        <g key={i} stroke={RED} fill="none">
          <circle cx={x} cy={y} r="16" strokeWidth="1.5" />
          <path d={`M${x - 24} ${y} H${x - 8} M${x + 8} ${y} H${x + 24} M${x} ${y - 24} V${y - 8} M${x} ${y + 8} V${y + 24}`} />
        </g>
      ))}
      <text x="360" y="285" textAnchor="end" fill={RED}>5 flaws found</text>
    </g>
  );
}

function Shelf() {
  // Cover-flow row of game cards: one in front, the rest turned away.
  const cards = [-2, -1, 1, 2, 0];
  return (
    <g>
      {cards.map((k) => {
        const front = k === 0;
        const w = front ? 110 : 70;
        const h = front ? 150 : 110;
        const x = 200 + k * 62 - w / 2;
        const y = 150 - h / 2;
        const skew = front ? 0 : k < 0 ? 18 : -18;
        return (
          <g key={k} transform={`translate(${x + w / 2} ${y + h / 2}) skewY(${skew}) translate(${-w / 2} ${-h / 2})`}>
            <rect width={w} height={h} rx="5" fill={INK} stroke={front ? RED : LINE} strokeOpacity={front ? 1 : 0.45 - Math.abs(k) * 0.1} strokeWidth={front ? 2 : 1} />
            {front && <rect x="12" y={h - 26} width={w - 24} height="5" fill={LINE} fillOpacity="0.5" />}
          </g>
        );
      })}
      <line x1="60" y1="250" x2="340" y2="250" stroke={LINE} strokeOpacity="0.15" />
    </g>
  );
}

function Grid() {
  const dots = [];
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 14; x++) {
      const ok = (x * 7 + y * 13) % 11 !== 0;
      dots.push(<rect key={`${x}-${y}`} x={34 + x * 24} y={40 + y * 24} width="12" height="12" fill={ok ? TEAL : RED} fillOpacity={ok ? 0.55 : 0.9} />);
    }
  return (
    <g>
      {dots}
      <text x="34" y="280" fill={LINE} fillOpacity="0.7" fontFamily={mono} fontSize="10">sf check  ·  verified samples only</text>
    </g>
  );
}

const motifs: Record<string, () => React.JSX.Element> = {
  chef: Brigade,
  hates: Crosshair,
  gamevault: Shelf,
  corpus: Grid,
};

export default function Plate({ id, image, className = "" }: { id: string; image?: string; className?: string }) {
  if (image) {
    return (
      <div className={`relative bg-[radial-gradient(circle_at_50%_45%,#2a1418,#0d0c0f_70%)] ${className}`}>
        <img src={image} alt={`${id} logo`} className="absolute inset-[12%] h-[76%] w-[76%] object-contain" draggable={false} />
      </div>
    );
  }
  const Motif = motifs[id] ?? Streams;
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label={`Generated plate for ${id}`} preserveAspectRatio="xMidYMid meet">
      <rect width="400" height="300" fill={SOOT} />
      <Motif />
    </svg>
  );
}
