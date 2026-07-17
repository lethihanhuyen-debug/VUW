interface RadarDatum {
  label: string;
  value: number;
}

const SIZE = 360;
const CENTER = SIZE / 2;
const MAX_RADIUS = 100;
const LABEL_RADIUS = MAX_RADIUS + 32;
const RINGS = [0.25, 0.5, 0.75, 1];

// Shortened for the radar's outer labels; full names still show via
// the point <title> tooltip and everywhere else on the site.
const SHORT_LABELS: Record<string, string> = {
  "Programming Languages": "Languages",
  "Software Engineering": "Soft. Eng.",
};

// Rounded to avoid the last-decimal float drift between server and client
// Math.cos/sin, which otherwise trips a hydration text mismatch.
function round(n: number) {
  return Math.round(n * 100) / 100;
}

function point(index: number, total: number, radius: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: round(CENTER + radius * Math.cos(angle)),
    y: round(CENTER + radius * Math.sin(angle)),
  };
}

export function RadarChart({ data }: { data: RadarDatum[] }) {
  const total = data.length;

  const dataPoints = data.map((d, i) => point(i, total, (d.value / 100) * MAX_RADIUS));
  const polygon = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto w-full max-w-sm">
      {RINGS.map((ring) => {
        const ringPoints = data.map((_, i) => point(i, total, ring * MAX_RADIUS));
        return (
          <polygon
            key={ring}
            points={ringPoints.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="currentColor"
            className="text-border"
            strokeWidth={1}
          />
        );
      })}

      {data.map((_, i) => {
        const outer = point(i, total, MAX_RADIUS);
        return (
          <line
            key={i}
            x1={CENTER}
            y1={CENTER}
            x2={outer.x}
            y2={outer.y}
            stroke="currentColor"
            className="text-border"
            strokeWidth={1}
          />
        );
      })}

      <polygon
        points={polygon}
        fill="url(#radar-fill)"
        stroke="var(--color-accent)"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="var(--color-accent-2)">
          <title>{`${data[i].label}: ${data[i].value}%`}</title>
        </circle>
      ))}

      <defs>
        <linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.45} />
          <stop offset="100%" stopColor="var(--color-accent-2)" stopOpacity={0.2} />
        </linearGradient>
      </defs>

      {data.map((d, i) => {
        const labelPoint = point(i, total, LABEL_RADIUS);
        return (
          <text
            key={d.label}
            x={labelPoint.x}
            y={labelPoint.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-muted text-[9.5px] font-medium uppercase tracking-wide"
          >
            {SHORT_LABELS[d.label] ?? d.label}
          </text>
        );
      })}
    </svg>
  );
}
