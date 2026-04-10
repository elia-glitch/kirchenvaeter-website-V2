"use client";

import type { Konfession } from "@/types";

interface HeatmapRow {
  thema: string;
  werte: Record<string, number>;
}

interface Props {
  konfessionen: Konfession[];
  themen: string[];
  heatmapData: HeatmapRow[];
}

function getColor(value: number, baseColor: string): string {
  const opacity = value / 100;
  return `${baseColor}${Math.round(opacity * 255).toString(16).padStart(2, "0")}`;
}

export default function KonfessionenChart({ konfessionen, heatmapData }: Props) {
  // Sort rows by average value descending
  const sorted = [...heatmapData].sort((a, b) => {
    const avgA = konfessionen.reduce((s, k) => s + (a.werte[k.id] ?? 0), 0) / konfessionen.length;
    const avgB = konfessionen.reduce((s, k) => s + (b.werte[k.id] ?? 0), 0) / konfessionen.length;
    return avgB - avgA;
  });

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
    >
      {/* Header row */}
      <div
        className="overflow-x-auto"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <table className="w-full text-xs" style={{ minWidth: 700 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(42,37,32,0.8)" }}>
              <th
                className="text-left py-4 px-5 font-medium w-40"
                style={{ color: "#685f55", background: "#1a1712" }}
              >
                Thema
              </th>
              {konfessionen.map((k) => (
                <th
                  key={k.id}
                  className="py-4 px-2 font-medium text-center"
                  style={{ color: "#8c8277", background: "#1a1712" }}
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: k.farbe }}
                    />
                    <span style={{ color: k.farbe }}>{k.kurzname}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, ri) => (
              <tr
                key={row.thema}
                style={{ borderBottom: ri < sorted.length - 1 ? "1px solid rgba(42,37,32,0.4)" : "none" }}
              >
                <td className="py-2.5 px-5" style={{ color: "#8c8277", whiteSpace: "nowrap" }}>
                  {row.thema}
                </td>
                {konfessionen.map((k) => {
                  const val = row.werte[k.id] ?? 0;
                  return (
                    <td key={k.id} className="py-2.5 px-2 text-center">
                      <div className="flex items-center justify-center">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono transition-all duration-200 hover:scale-110"
                          style={{
                            background: val > 0 ? getColor(val, k.farbe) : "transparent",
                            color: val > 50 ? "#f0e8dc" : val > 0 ? "#a09080" : "#2a2520",
                          }}
                          title={`${k.name}: ${val > 0 ? val + "%" : "—"}`}
                        >
                          {val > 0 ? val : "—"}
                        </div>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div
        className="px-5 py-4 flex items-center gap-4 flex-wrap"
        style={{ borderTop: "1px solid rgba(42,37,32,0.6)" }}
      >
        <span className="text-xs" style={{ color: "#685f55" }}>Intensität:</span>
        {[0, 25, 50, 75, 100].map((v) => (
          <div key={v} className="flex items-center gap-1.5">
            <div
              className="w-4 h-4 rounded"
              style={{
                background: v === 0 ? "transparent" : `rgba(232,136,42,${v / 100})`,
                border: "1px solid rgba(42,37,32,0.8)",
              }}
            />
            <span className="text-xs" style={{ color: "#685f55" }}>{v === 0 ? "—" : `${v}%`}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
