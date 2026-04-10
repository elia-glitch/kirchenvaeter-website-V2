import Image from "next/image";
import Link from "next/link";
import { kirchenvaeter, epochenFarben } from "@/lib/data/kirchenvaeter";
import ScrollReveal from "@/components/ui/ScrollReveal";

const sorted = [...kirchenvaeter].sort((a, b) => a.todesjahr - b.todesjahr);

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(120,60,10,0.18) 0%, transparent 70%), #0f0d0a" }}
      >
        {/* Decorative cross lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute left-1/2 top-0 w-px h-full opacity-10" style={{ background: "linear-gradient(to bottom, transparent, #e8882a 30%, #e8882a 70%, transparent)" }} />
          <div className="absolute top-1/2 left-0 w-full h-px opacity-10" style={{ background: "linear-gradient(to right, transparent, #e8882a 30%, #e8882a 70%, transparent)" }} />
        </div>

        <ScrollReveal direction="none">
          <p className="text-xs uppercase tracking-[0.25em] font-medium mb-6" style={{ color: "#e8882a" }}>
            1. – 5. Jahrhundert · Stimmen der frühen Christenheit
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1
            className="font-serif font-bold mb-6 leading-[1.05]"
            style={{
              fontSize: "clamp(3rem, 8vw, 7rem)",
              color: "#f0e8dc",
              letterSpacing: "-0.02em",
            }}
          >
            Die Kirchen&shy;väter
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p
            className="max-w-xl text-lg leading-relaxed mb-10"
            style={{ color: "#8c8277" }}
          >
            Theologen, Bischöfe und Märtyrer des frühen Christentums —
            ihre Gedanken prägen Glaube, Kirche und Kultur bis heute.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300} className="flex flex-wrap gap-4 justify-center">
          <Link
            href="#zeitstrahl"
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90"
            style={{
              background: "rgba(232,136,42,0.15)",
              border: "1px solid rgba(232,136,42,0.4)",
              color: "#e8882a",
            }}
          >
            Zeitstrahl entdecken ↓
          </Link>
          <Link
            href="/fragebogen"
            className="px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90"
            style={{
              background: "rgba(240,232,220,0.06)",
              border: "1px solid rgba(240,232,220,0.12)",
              color: "#f0e8dc",
            }}
          >
            Quiz starten →
          </Link>
        </ScrollReveal>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-xs tracking-widest" style={{ color: "#8c8277" }}>scroll</span>
          <div className="w-px h-12" style={{ background: "linear-gradient(to bottom, #8c8277, transparent)" }} />
        </div>
      </section>

      {/* ── Zeitstrahl ── */}
      <section id="zeitstrahl" className="max-w-5xl mx-auto px-6 py-24">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: "#e8882a" }}>Chronologisch</p>
            <h2 className="font-serif font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f0e8dc" }}>
              14 Väter, vier Jahrhunderte
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(232,136,42,0.3) 5%, rgba(232,136,42,0.3) 95%, transparent)" }}
          />

          <div className="flex flex-col gap-2">
            {sorted.map((kv, i) => {
              const isLeft = i % 2 === 0;
              const epocheColor = epochenFarben[kv.epoche] || "#e8882a";

              return (
                <ScrollReveal key={kv.id} delay={i * 50} direction={isLeft ? "left" : "right"}>
                  <div className={`flex items-center gap-0 ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
                    {/* Card */}
                    <div className="w-[calc(50%-2rem)]">
                      <Link href={`/kirchenvaeter/${kv.id}`} className="block group">
                        <div
                          className="rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-[1.02]"
                          style={{
                            background: "#1a1712",
                            border: "1px solid rgba(42,37,32,0.8)",
                            boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                          }}
                        >
                          <div className="flex gap-4 p-4">
                            {/* Image */}
                            <div
                              className="relative shrink-0 rounded-xl overflow-hidden"
                              style={{ width: 72, height: 88 }}
                            >
                              <Image
                                src={kv.bild}
                                alt={kv.name}
                                fill
                                className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                                sizes="72px"
                              />
                              <div
                                className="absolute inset-0"
                                style={{ background: "linear-gradient(to top, rgba(26,23,18,0.5) 0%, transparent 60%)" }}
                              />
                            </div>

                            {/* Text */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                                  style={{
                                    background: `${epocheColor}18`,
                                    color: epocheColor,
                                    border: `1px solid ${epocheColor}30`,
                                  }}
                                >
                                  {kv.epoche}
                                </span>
                              </div>
                              <h3 className="font-serif font-semibold text-base leading-tight mb-1" style={{ color: "#f0e8dc" }}>
                                {kv.name}
                              </h3>
                              <p className="text-xs mb-2" style={{ color: "#685f55" }}>{kv.gestorben} · {kv.herkunft.split(" ")[0]}</p>
                              <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "#8c8277" }}>
                                {kv.kurzbeschreibung}
                              </p>
                            </div>
                          </div>

                          {/* Kernthemen */}
                          <div className="px-4 pb-4 flex flex-wrap gap-1">
                            {kv.kernthemen.slice(0, 3).map((t) => (
                              <span
                                key={t}
                                className="text-xs px-2 py-0.5 rounded-full"
                                style={{ background: "rgba(42,37,32,0.8)", color: "#685f55" }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Center dot + year */}
                    <div className="w-16 flex flex-col items-center shrink-0 relative z-10">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: epocheColor,
                          boxShadow: `0 0 12px ${epocheColor}60`,
                        }}
                      />
                      <span className="text-xs mt-1 font-mono" style={{ color: "#685f55" }}>
                        {kv.todesjahr}
                      </span>
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="w-[calc(50%-2rem)]" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Epochen-Legende ── */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <ScrollReveal>
          <div
            className="rounded-2xl p-8"
            style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
          >
            <p className="text-xs uppercase tracking-[0.2em] mb-6 font-medium" style={{ color: "#685f55" }}>
              Epochen
            </p>
            <div className="flex flex-wrap gap-4">
              {Object.entries(epochenFarben).map(([name, color]) => (
                <div key={name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  <span className="text-sm" style={{ color: "#8c8277" }}>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── CTA Konfessionen ── */}
      <section
        className="py-24 px-6 text-center"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(120,60,10,0.08), transparent)" }}
      >
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#e8882a" }}>Weiter entdecken</p>
          <h2 className="font-serif font-bold mb-4" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#f0e8dc" }}>
            Von den Vätern zu den Konfessionen
          </h2>
          <p className="max-w-xl mx-auto text-base leading-relaxed mb-8" style={{ color: "#8c8277" }}>
            Wie haben die Lehren der Kirchenväter die heutigen Konfessionen geprägt?
            Entdecke Verbindungen zwischen frühchristlichem Denken und moderner Theologie.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/konfessionen"
              className="px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                background: "rgba(232,136,42,0.12)",
                border: "1px solid rgba(232,136,42,0.3)",
                color: "#e8882a",
              }}
            >
              Konfessionen erkunden
            </Link>
            <Link
              href="/fragebogen"
              className="px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                background: "rgba(240,232,220,0.06)",
                border: "1px solid rgba(240,232,220,0.12)",
                color: "#f0e8dc",
              }}
            >
              Persönlichen Quiz machen
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
