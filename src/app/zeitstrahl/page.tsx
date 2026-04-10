import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { kirchenvaeter, epochenFarben } from "@/lib/data/kirchenvaeter";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Zeitstrahl",
  description: "Die Kirchenväter im historischen Zeitstrahl – 1. bis 5. Jahrhundert.",
};

const epochenReihenfolge = ["Apostolisch", "Apologeten", "Alexandrinisch", "Kappadokisch", "Lateinisch"];

const epochenBeschreibungen: Record<string, string> = {
  Apostolisch: "Schüler der Apostel, die die Urgemeinde in die Welt trugen.",
  Apologeten: "Verteidiger des Glaubens gegenüber heidnischer Philosophie.",
  Alexandrinisch: "Theologen der Schriftauslegung und Trinitätslehre in Ägypten.",
  Kappadokisch: "Mystiker und Trinitätstheologen in Kleinasien.",
  Lateinisch: "Begründer der westlichen Theologie und Bibelwissenschaft.",
};

export default function ZeitstrahlPage() {
  const sorted = [...kirchenvaeter].sort((a, b) => a.todesjahr - b.todesjahr);

  // Gruppiert nach Epoche (in chronologischer Reihenfolge der Epochen)
  const nachEpoche = epochenReihenfolge.map((ep) => ({
    epoche: ep,
    vaeter: sorted.filter((kv) => kv.epoche === ep),
    farbe: epochenFarben[ep],
  }));

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="py-20 px-6 text-center"
        style={{ background: "linear-gradient(to bottom, rgba(90,50,10,0.1), transparent), #0f0d0a" }}
      >
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#e8882a" }}>
            1. – 5. Jahrhundert
          </p>
          <h1
            className="font-serif font-bold mb-4"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#f0e8dc" }}
          >
            Zeitstrahl
          </h1>
          <p className="max-w-lg mx-auto text-base leading-relaxed" style={{ color: "#8c8277" }}>
            Von den Apostelschülern bis zu Augustinus — vier Jahrhunderte, die das Christentum formten.
          </p>
        </ScrollReveal>
      </section>

      {/* ── Timeline nach Epochen ── */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        {nachEpoche.map((group) => (
          <div key={group.epoche} className="mb-20">
            <ScrollReveal>
              {/* Epochen-Header */}
              <div className="flex items-center gap-4 mb-10">
                <div
                  className="w-4 h-4 rounded-full shrink-0"
                  style={{ background: group.farbe, boxShadow: `0 0 16px ${group.farbe}60` }}
                />
                <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${group.farbe}50, transparent)` }} />
                <div>
                  <h2 className="font-serif text-2xl font-semibold" style={{ color: "#f0e8dc" }}>
                    {group.epoche}
                  </h2>
                  <p className="text-xs mt-0.5" style={{ color: "#685f55" }}>
                    {epochenBeschreibungen[group.epoche]}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Kirchenväter der Epoche */}
            <div className="relative pl-8">
              {/* Vertical line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px"
                style={{ background: `linear-gradient(to bottom, ${group.farbe}40, transparent)` }}
              />

              <div className="flex flex-col gap-6">
                {group.vaeter.map((kv, i) => (
                  <ScrollReveal key={kv.id} delay={i * 80} direction="left">
                    <div className="relative">
                      {/* Dot */}
                      <div
                        className="absolute -left-[2.15rem] top-5 w-3 h-3 rounded-full"
                        style={{ background: group.farbe }}
                      />

                      <Link href={`/kirchenvaeter/${kv.id}`} className="block group">
                        <div
                          className="rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-[1.01]"
                          style={{
                            background: "#1a1712",
                            border: "1px solid rgba(42,37,32,0.8)",
                          }}
                        >
                          <div className="flex gap-5 p-5">
                            {/* Image */}
                            <div
                              className="relative shrink-0 rounded-xl overflow-hidden"
                              style={{ width: 80, height: 100 }}
                            >
                              <Image
                                src={kv.bild}
                                alt={kv.name}
                                fill
                                className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                                sizes="80px"
                              />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-3 flex-wrap mb-1">
                                <h3
                                  className="font-serif text-xl font-semibold"
                                  style={{ color: "#f0e8dc" }}
                                >
                                  {kv.name}
                                </h3>
                                <span className="text-sm font-mono" style={{ color: group.farbe }}>
                                  {kv.gestorben}
                                </span>
                              </div>
                              <p className="text-xs mb-2" style={{ color: "#685f55" }}>
                                {kv.herkunft} ·{" "}
                                {kv.tradition === "Ost"
                                  ? "Östlich"
                                  : kv.tradition === "West"
                                  ? "Westlich"
                                  : "Ost & West"}
                              </p>
                              <p className="text-sm leading-relaxed mb-3" style={{ color: "#8c8277" }}>
                                {kv.kurzbeschreibung}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {kv.kernthemen.slice(0, 4).map((t) => (
                                  <span
                                    key={t}
                                    className="text-xs px-2 py-0.5 rounded-full"
                                    style={{
                                      background: `${group.farbe}10`,
                                      color: group.farbe,
                                      border: `1px solid ${group.farbe}25`,
                                    }}
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
