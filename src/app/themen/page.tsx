import type { Metadata } from "next";
import Link from "next/link";
import { kirchenvaeter } from "@/lib/data/kirchenvaeter";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Kernthemen",
  description: "Die theologischen Kernthemen der frühen Kirche im Überblick.",
};

function getThemenMap(): Map<string, typeof kirchenvaeter> {
  const map = new Map<string, typeof kirchenvaeter>();
  for (const kv of kirchenvaeter) {
    for (const thema of kv.kernthemen) {
      if (!map.has(thema)) map.set(thema, []);
      map.get(thema)!.push(kv);
    }
  }
  return map;
}

export default function ThemenPage() {
  const themenMap = getThemenMap();
  const sortiert = [...themenMap.entries()].sort((a, b) => b[1].length - a[1].length);

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="py-20 px-6 text-center"
        style={{ background: "linear-gradient(to bottom, rgba(90,50,10,0.1), transparent), #0f0d0a" }}
      >
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#e8882a" }}>
            Frühchristliche Theologie
          </p>
          <h1
            className="font-serif font-bold mb-4"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#f0e8dc" }}
          >
            Kernthemen
          </h1>
          <p className="max-w-lg mx-auto text-base leading-relaxed" style={{ color: "#8c8277" }}>
            Die wichtigsten theologischen Schwerpunkte der Kirchenväter — und wer sie geprägt hat.
          </p>
        </ScrollReveal>
      </section>

      {/* ── Themen Grid ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortiert.map(([thema, vaeter], i) => (
            <ScrollReveal key={thema} delay={i * 40}>
              <div
                className="rounded-2xl p-6 h-full flex flex-col gap-4"
                style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <h2 className="font-serif text-xl font-semibold" style={{ color: "#f0e8dc" }}>
                    {thema}
                  </h2>
                  <span
                    className="text-xs px-2 py-1 rounded-full font-mono shrink-0 ml-2"
                    style={{ background: "rgba(232,136,42,0.1)", color: "#e8882a", border: "1px solid rgba(232,136,42,0.2)" }}
                  >
                    {vaeter.length}×
                  </span>
                </div>

                {/* Bar indicating count */}
                <div className="h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(vaeter.length / sortiert[0][1].length) * 100}%`,
                      background: "linear-gradient(to right, #c96c12, #e8882a)",
                    }}
                  />
                </div>

                {/* Kirchenväter */}
                <div className="flex flex-col gap-2 flex-1">
                  {vaeter.map((kv) => (
                    <Link
                      key={kv.id}
                      href={`/kirchenvaeter/${kv.id}`}
                      className="flex items-center gap-2 group transition-opacity hover:opacity-80"
                    >
                      <span style={{ color: "#e8882a", fontSize: 10 }}>✦</span>
                      <span className="text-sm" style={{ color: "#8c8277" }}>{kv.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
