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

// Stepped color levels for strong contrast
function getCellStyle(value: number, baseColor: string): { background: string; color: string } {
  if (value === 0) return { background: "transparent", color: "#2a2520" };

  // Non-linear scale: 4 distinct brightness steps
  let opacity: number;
  if (value <= 35)      opacity = 0.18;
  else if (value <= 55) opacity = 0.38;
  else if (value <= 75) opacity = 0.62;
  else if (value <= 88) opacity = 0.82;
  else                  opacity = 1.0;

  const hex = Math.round(opacity * 255).toString(16).padStart(2, "0");
  const textColor = opacity >= 0.62 ? "#f0e8dc" : opacity >= 0.38 ? "#c8b898" : "#8a7060";

  return {
    background: `${baseColor}${hex}`,
    color: textColor,
  };
}

export default function KonfessionenChart({ konfessionen, heatmapData }: Props) {
  // Filter out rows where ALL konfessionen have value 0
  const filledRows = heatmapData.filter((row) =>
    konfessionen.some((k) => (row.werte[k.id] ?? 0) > 0)
  );

  // Sort by average value descending
  const sorted = [...filledRows].sort((a, b) => {
    const avgA = konfessionen.reduce((s, k) => s + (a.werte[k.id] ?? 0), 0) / konfessionen.length;
    const avgB = konfessionen.reduce((s, k) => s + (b.werte[k.id] ?? 0), 0) / konfessionen.length;
    return avgB - avgA;
  });

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
    >
      <div className="overflow-x-auto" style={{ WebkitOverflowScrolling: "touch" }}>
        <table className="w-full text-xs" style={{ minWidth: 720 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(42,37,32,0.8)" }}>
              <th
                className="text-left py-4 px-5 font-medium"
                style={{ color: "#685f55", background: "#1a1712", minWidth: 160 }}
              >
                Thema
              </th>
              {konfessionen.map((k) => (
                <th
                  key={k.id}
                  className="py-4 px-2 font-medium text-center"
                  style={{ color: "#8c8277", background: "#1a1712", minWidth: 80 }}
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: k.farbe, boxShadow: `0 0 6px ${k.farbe}80` }}
                    />
                    <span style={{ color: k.farbe, fontSize: 11 }}>{k.kurzname}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, ri) => (
              <tr
                key={row.thema}
                style={{
                  borderBottom: ri < sorted.length - 1 ? "1px solid rgba(42,37,32,0.35)" : "none",
                  background: ri % 2 === 0 ? "transparent" : "rgba(255,255,255,0.012)",
                }}
              >
                <td
                  className="py-2 px-5 font-medium"
                  style={{ color: "#a09080", whiteSpace: "nowrap" }}
                >
                  {row.thema}
                </td>
                {konfessionen.map((k) => {
                  const val = row.werte[k.id] ?? 0;
                  const style = getCellStyle(val, k.farbe);
                  return (
                    <td key={k.id} className="py-2 px-2 text-center">
                      <div className="flex items-center justify-center">
                        <div
                          className="w-9 h-7 rounded-md flex items-center justify-center text-xs font-semibold transition-transform duration-150 hover:scale-110 cursor-default"
                          style={{
                            background: style.background,
                            color: style.color,
                            border: val > 0
                              ? `1px solid ${k.farbe}30`
                              : "1px solid rgba(42,37,32,0.3)",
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
        className="px-5 py-4 flex items-center gap-6 flex-wrap"
        style={{ borderTop: "1px solid rgba(42,37,32,0.6)" }}
      >
        <span className="text-xs font-medium" style={{ color: "#685f55" }}>Gewichtung:</span>
        {[
          { label: "Gering (≤35)", opacity: 0.18 },
          { label: "Mittel (36–55)", opacity: 0.38 },
          { label: "Hoch (56–75)", opacity: 0.62 },
          { label: "Sehr hoch (76–88)", opacity: 0.82 },
          { label: "Zentral (>88)", opacity: 1.0 },
        ].map(({ label, opacity }) => {
          const hex = Math.round(opacity * 255).toString(16).padStart(2, "0");
          return (
            <div key={label} className="flex items-center gap-2">
              <div
                className="w-5 h-4 rounded"
                style={{
                  background: `#c9813a${hex}`,
                  border: "1px solid rgba(201,129,58,0.3)",
                }}
              />
              <span className="text-xs" style={{ color: "#685f55" }}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
