import type { Metadata } from "next";
import Link from "next/link";
import { konfessionen } from "@/lib/data/konfessionen";
import { kirchenvaeter } from "@/lib/data/kirchenvaeter";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KonfessionenChart from "@/components/konfessionen/KonfessionenChart";
import type { KonfessionId } from "@/types";

export const metadata: Metadata = {
  title: "Konfessionen",
  description: "Wie prägten die Kirchenväter die heutigen Konfessionen? Themen und Gewichtungen im Vergleich.",
};

// Alle Kernthemen ermitteln
function getAllThemen(): string[] {
  const set = new Set<string>();
  kirchenvaeter.forEach((kv) => kv.kernthemen.forEach((t) => set.add(t)));
  return [...set];
}

export default function KonfessionenPage() {
  const alleThemen = getAllThemen();

  // Heatmap-Daten: für jedes Thema den Durchschnittswert pro Konfession
  const heatmapData = alleThemen.map((thema) => {
    const row: Record<string, number> = { thema: 0 };
    konfessionen.forEach((k) => {
      row[k.id] = k.themaGewichte[thema] ?? 0;
    });
    return { thema, werte: row };
  });

  // Top-Kirchenväter pro Konfession
  const topVaeterProKonfession = konfessionen.map((k) => {
    const sorted = [...kirchenvaeter]
      .sort((a, b) => (b.konfessionAffinität[k.id as KonfessionId] ?? 0) - (a.konfessionAffinität[k.id as KonfessionId] ?? 0))
      .slice(0, 3);
    return { konfession: k, vaeter: sorted };
  });

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="py-20 px-6 text-center"
        style={{ background: "linear-gradient(to bottom, rgba(90,50,10,0.12), transparent), #0f0d0a" }}
      >
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#e8882a" }}>
            Theologie im Vergleich
          </p>
          <h1
            className="font-serif font-bold mb-4"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#f0e8dc" }}
          >
            Konfessionen
          </h1>
          <p className="max-w-xl mx-auto text-base leading-relaxed" style={{ color: "#8c8277" }}>
            Sieben christliche Traditionen — entstanden aus den Lehren der Kirchenväter.
            Kein Urteil, nur Klarheit.
          </p>
        </ScrollReveal>
      </section>

      {/* ── Konfessionen-Karten ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <ScrollReveal>
          <h2 className="font-serif text-2xl font-semibold mb-8" style={{ color: "#f0e8dc" }}>
            Die sieben Konfessionen
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {konfessionen.map((k, i) => (
            <ScrollReveal key={k.id} delay={i * 60}>
              <div
                className="rounded-2xl p-5 h-full flex flex-col gap-4"
                style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
              >
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ background: k.farbe, boxShadow: `0 0 8px ${k.farbe}60` }}
                  />
                  <h3 className="font-serif text-lg font-semibold" style={{ color: "#f0e8dc" }}>
                    {k.name}
                  </h3>
                </div>

                <p className="text-xs leading-relaxed flex-1" style={{ color: "#8c8277" }}>
                  {k.beschreibung}
                </p>

                <div>
                  <p className="text-xs mb-2" style={{ color: "#685f55" }}>Entstehung</p>
                  <p className="text-xs" style={{ color: "#8c8277" }}>{k.entstehung}</p>
                </div>

                <div>
                  <p className="text-xs mb-2" style={{ color: "#685f55" }}>Kernprinzipien</p>
                  <div className="flex flex-col gap-1">
                    {k.kernprinzipien.slice(0, 3).map((p) => (
                      <div key={p} className="flex items-start gap-2">
                        <span className="text-xs mt-0.5" style={{ color: k.farbe }}>·</span>
                        <span className="text-xs leading-snug" style={{ color: "#8c8277" }}>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Heatmap: Themen × Konfessionen ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <ScrollReveal>
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: "#e8882a" }}>Visualisierung</p>
            <h2 className="font-serif text-2xl font-semibold mb-2" style={{ color: "#f0e8dc" }}>
              Welche Themen prägen welche Konfession?
            </h2>
            <p className="text-sm" style={{ color: "#685f55" }}>
              Intensität der Gewichtung — je heller, desto zentraler das Thema für die Konfession.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <KonfessionenChart konfessionen={konfessionen} themen={alleThemen} heatmapData={heatmapData} />
        </ScrollReveal>
      </section>

      {/* ── Top Kirchenväter pro Konfession ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <ScrollReveal>
          <h2 className="font-serif text-2xl font-semibold mb-8" style={{ color: "#f0e8dc" }}>
            Prägendste Kirchenväter pro Konfession
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topVaeterProKonfession.map(({ konfession, vaeter }, i) => (
            <ScrollReveal key={konfession.id} delay={i * 60}>
              <div
                className="rounded-2xl p-5"
                style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: konfession.farbe }} />
                  <h3 className="font-serif text-base font-semibold" style={{ color: "#f0e8dc" }}>
                    {konfession.name}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {vaeter.map((kv, rank) => {
                    const score = kv.konfessionAffinität[konfession.id as KonfessionId] ?? 0;
                    return (
                      <Link
                        key={kv.id}
                        href={`/kirchenvaeter/${kv.id}`}
                        className="flex items-center gap-3 group"
                      >
                        <span
                          className="text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0"
                          style={{
                            background: rank === 0 ? `${konfession.farbe}25` : "rgba(42,37,32,0.6)",
                            color: rank === 0 ? konfession.farbe : "#685f55",
                          }}
                        >
                          {rank + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-medium transition-colors group-hover:opacity-80"
                            style={{ color: "#a09080" }}
                          >
                            {kv.name}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <div
                              className="flex-1 h-1 rounded-full overflow-hidden"
                              style={{ background: "rgba(42,37,32,0.8)" }}
                            >
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${score}%`, background: konfession.farbe, opacity: 0.7 }}
                              />
                            </div>
                            <span className="text-xs font-mono shrink-0" style={{ color: "#685f55" }}>
                              {score}%
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-6 text-center">
        <ScrollReveal>
          <h2 className="font-serif text-2xl font-semibold mb-4" style={{ color: "#f0e8dc" }}>
            Welcher Konfession stehst du nahe?
          </h2>
          <p className="max-w-md mx-auto text-sm leading-relaxed mb-8" style={{ color: "#8c8277" }}>
            Unser Fragebogen vergleicht deine Überzeugungen mit den Kirchenvätern und Konfessionen.
          </p>
          <Link
            href="/fragebogen"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
            style={{
              background: "rgba(232,136,42,0.12)",
              border: "1px solid rgba(232,136,42,0.3)",
              color: "#e8882a",
            }}
          >
            Fragebogen starten →
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
