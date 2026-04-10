import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { kirchenvaeter, getKirchenvaterById, epochenFarben } from "@/lib/data/kirchenvaeter";
import { konfessionen } from "@/lib/data/konfessionen";
import type { Metadata } from "next";
import RadarChart from "@/components/ui/RadarChart";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return kirchenvaeter.map((k) => ({ slug: k.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kv = getKirchenvaterById(slug);
  if (!kv) return {};
  return { title: kv.name, description: kv.kurzbeschreibung };
}

export default async function KirchenvaeterDetailPage({ params }: Props) {
  const { slug } = await params;
  const kv = getKirchenvaterById(slug);
  if (!kv) notFound();

  const epocheColor = epochenFarben[kv.epoche] || "#e8882a";

  // Top konfessionen by affinity
  const topKonfessionen = konfessionen
    .map((k) => ({ ...k, score: kv.konfessionAffinität[k.id] ?? 0 }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const tradText =
    kv.tradition === "Ost"
      ? "Östliche Kirche"
      : kv.tradition === "West"
      ? "Westliche Kirche"
      : "Ost & West";

  return (
    <article>
      {/* ── Hero ── */}
      <div
        className="relative overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 60% 80% at 20% 50%, ${epocheColor}18 0%, transparent 60%), #0f0d0a`,
          borderBottom: "1px solid rgba(42,37,32,0.6)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 text-sm" style={{ color: "#685f55" }}>
            <Link href="/" className="hover:opacity-80 transition-opacity">Kirchenväter</Link>
            <span>/</span>
            <span style={{ color: "#8c8277" }}>{kv.name}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background: `${epocheColor}20`, color: epocheColor, border: `1px solid ${epocheColor}35` }}
                >
                  {kv.epoche}
                </span>
                <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(42,37,32,0.6)", color: "#685f55" }}>
                  {tradText}
                </span>
              </div>

              <h1
                className="font-serif font-bold mb-3 leading-tight"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "#f0e8dc" }}
              >
                {kv.name}
              </h1>

              <p className="text-sm mb-6" style={{ color: "#685f55" }}>
                {kv.gestorben} · {kv.herkunft}
              </p>

              <p className="text-base leading-relaxed mb-6" style={{ color: "#a09080" }}>
                {kv.kurzbeschreibung}
              </p>

              {kv.zitat && (
                <blockquote
                  className="pl-4 italic text-base"
                  style={{ borderLeft: `2px solid ${epocheColor}`, color: "#8c8277" }}
                >
                  &#x201E;{kv.zitat}&#x201C;
                </blockquote>
              )}
            </div>

            {/* Right: image */}
            <div className="flex justify-center md:justify-end">
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  width: 280,
                  height: 350,
                  boxShadow: `0 0 60px ${epocheColor}20, 0 24px 48px rgba(0,0,0,0.5)`,
                  border: `1px solid ${epocheColor}30`,
                }}
              >
                <Image
                  src={kv.bild}
                  alt={kv.name}
                  fill
                  className="object-cover object-top"
                  sizes="280px"
                  priority
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(15,13,10,0.6) 0%, transparent 50%)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-12">
        {/* Left column: main text */}
        <div className="lg:col-span-2 flex flex-col gap-12">
          {/* Biografie */}
          <ScrollReveal>
            <section>
              <h2 className="font-serif text-2xl font-semibold mb-4" style={{ color: "#f0e8dc" }}>
                Biografie
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "#8c8277" }}>{kv.biografie}</p>
            </section>
          </ScrollReveal>

          {/* Errungenschaften */}
          <ScrollReveal>
            <section>
              <h2 className="font-serif text-2xl font-semibold mb-6" style={{ color: "#f0e8dc" }}>
                Bleibende Errungenschaften
              </h2>
              <div className="flex flex-col gap-4">
                {kv.errungenschaften.map((e, i) => (
                  <div
                    key={i}
                    className="flex gap-4 rounded-xl p-4"
                    style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
                  >
                    <span
                      className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold font-serif"
                      style={{ background: `${epocheColor}15`, color: epocheColor, border: `1px solid ${epocheColor}30` }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed pt-1" style={{ color: "#a09080" }}>{e}</p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          {/* Hauptwerke */}
          <ScrollReveal>
            <section>
              <h2 className="font-serif text-2xl font-semibold mb-6" style={{ color: "#f0e8dc" }}>
                Hauptwerke
              </h2>
              <div className="flex flex-col gap-3">
                {kv.hauptwerke.map((w) => (
                  <div
                    key={w}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
                  >
                    <span style={{ color: epocheColor }}>✦</span>
                    <span className="text-sm" style={{ color: "#a09080" }}>{w}</span>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          {/* Konzile */}
          {kv.konzile && kv.konzile.length > 0 && (
            <ScrollReveal>
              <section>
                <h2 className="font-serif text-2xl font-semibold mb-4" style={{ color: "#f0e8dc" }}>
                  Relevante Konzile
                </h2>
                <div className="flex flex-wrap gap-2">
                  {kv.konzile.map((k) => (
                    <span
                      key={k}
                      className="text-sm px-4 py-2 rounded-full"
                      style={{ background: "rgba(242,194,74,0.08)", border: "1px solid rgba(242,194,74,0.2)", color: "#f2c24a" }}
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          )}
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-8">
          {/* Kernthemen */}
          <ScrollReveal direction="right">
            <div
              className="rounded-2xl p-6"
              style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
            >
              <h3 className="font-serif text-lg font-semibold mb-4" style={{ color: "#f0e8dc" }}>
                Kernthemen
              </h3>
              <div className="flex flex-wrap gap-2">
                {kv.kernthemen.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-full"
                    style={{ background: `${epocheColor}12`, color: epocheColor, border: `1px solid ${epocheColor}25` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Radar */}
          <ScrollReveal direction="right" delay={100}>
            <div
              className="rounded-2xl p-6"
              style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
            >
              <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: "#f0e8dc" }}>
                Theologisches Profil
              </h3>
              <p className="text-xs mb-5" style={{ color: "#685f55" }}>
                Schwerpunkte im Überblick
              </p>
              <div className="flex justify-center">
                <RadarChart werte={kv.radarwerte} size={240} color={epocheColor} />
              </div>
            </div>
          </ScrollReveal>

          {/* Konfessions-Affinität */}
          <ScrollReveal direction="right" delay={150}>
            <div
              className="rounded-2xl p-6"
              style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
            >
              <h3 className="font-serif text-lg font-semibold mb-2" style={{ color: "#f0e8dc" }}>
                Konfessionelle Nähe
              </h3>
              <p className="text-xs mb-5" style={{ color: "#685f55" }}>
                Welche Konfessionen berufen sich auf ihn?
              </p>
              <div className="flex flex-col gap-3">
                {topKonfessionen.map((k) => (
                  <div key={k.id}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-medium" style={{ color: "#a09080" }}>{k.name}</span>
                      <span className="text-xs font-mono" style={{ color: "#685f55" }}>{k.score}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${k.score}%`, background: k.farbe }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/konfessionen"
                className="mt-5 block text-center text-xs transition-opacity hover:opacity-80"
                style={{ color: "#685f55" }}
              >
                Alle Konfessionen →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ── Navigation zu anderen Kirchenvätern ── */}
      <div
        className="py-12"
        style={{ borderTop: "1px solid rgba(42,37,32,0.6)" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.2em] mb-6 text-center" style={{ color: "#685f55" }}>
            Weitere Kirchenväter
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {kirchenvaeter
              .filter((k) => k.id !== kv.id)
              .slice(0, 6)
              .map((k) => (
                <Link
                  key={k.id}
                  href={`/kirchenvaeter/${k.id}`}
                  className="px-4 py-2 rounded-xl text-sm transition-all duration-200 hover:opacity-80"
                  style={{
                    background: "#1a1712",
                    border: "1px solid rgba(42,37,32,0.8)",
                    color: "#8c8277",
                  }}
                >
                  {k.kurzname}
                </Link>
              ))}
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-sm transition-all duration-200 hover:opacity-80"
              style={{ background: "rgba(232,136,42,0.08)", border: "1px solid rgba(232,136,42,0.2)", color: "#e8882a" }}
            >
              Alle ansehen →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
