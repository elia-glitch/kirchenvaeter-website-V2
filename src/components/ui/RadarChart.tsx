"use client";

import type { RadarWerte } from "@/types";

interface Props {
  werte: RadarWerte;
  size?: number;
  color?: string;
}

const labels: { key: keyof RadarWerte; label: string }[] = [
  { key: "tradition", label: "Tradition" },
  { key: "schrift", label: "Schrift" },
  { key: "gnade", label: "Gnade" },
  { key: "gemeinschaft", label: "Gemeinschaft" },
  { key: "mystik", label: "Mystik" },
  { key: "vernunft", label: "Vernunft" },
];

function polarToCartesian(cx: number, cy: number, r: number, angleIndex: number, total: number) {
  const angle = (Math.PI * 2 * angleIndex) / total - Math.PI / 2;
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}

export default function RadarChart({ werte, size = 260, color = "#e8882a" }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.35;
  const n = labels.length;

  // Grid rings
  const rings = [0.25, 0.5, 0.75, 1.0];

  const gridPoints = (factor: number) =>
    labels.map((_, i) => polarToCartesian(cx, cy, maxR * factor, i, n));

  const dataPoints = labels.map((l, i) => {
    const val = werte[l.key] / 100;
    return polarToCartesian(cx, cy, maxR * val, i, n);
  });

  const dataPath =
    dataPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";

  const labelOffset = 28;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
      {/* Grid rings */}
      {rings.map((factor, ri) => {
        const pts = gridPoints(factor);
        const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";
        return (
          <path
            key={ri}
            d={path}
            fill="none"
            stroke="rgba(42,37,32,0.8)"
            strokeWidth="1"
          />
        );
      })}

      {/* Axes */}
      {labels.map((_, i) => {
        const outer = polarToCartesian(cx, cy, maxR, i, n);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={outer.x.toFixed(2)}
            y2={outer.y.toFixed(2)}
            stroke="rgba(42,37,32,0.8)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data polygon */}
      <path
        d={dataPath}
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Data dots */}
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill={color} />
      ))}

      {/* Labels */}
      {labels.map((l, i) => {
        const pt = polarToCartesian(cx, cy, maxR + labelOffset, i, n);
        const anchor =
          pt.x < cx - 5 ? "end" : pt.x > cx + 5 ? "start" : "middle";
        return (
          <text
            key={i}
            x={pt.x.toFixed(2)}
            y={pt.y.toFixed(2)}
            textAnchor={anchor}
            dominantBaseline="middle"
            fontSize="10"
            fill="rgba(160,144,128,0.9)"
            fontFamily="'DM Sans', sans-serif"
            fontWeight="500"
          >
            {l.label}
          </text>
        );
      })}
    </svg>
  );
}
