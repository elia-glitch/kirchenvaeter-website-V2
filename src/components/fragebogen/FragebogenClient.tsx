"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { fragen } from "@/lib/data/fragebogen";
import { kirchenvaeter } from "@/lib/data/kirchenvaeter";
import { konfessionen } from "@/lib/data/konfessionen";
import type { RadarWerte } from "@/types";
import RadarChart from "@/components/ui/RadarChart";

type Answers = Record<string, number>; // frage.id → antwort index

const radarKeys: (keyof RadarWerte)[] = ["tradition", "schrift", "gnade", "gemeinschaft", "mystik", "vernunft"];

function computeResults(answers: Answers) {
  // Radar werte akkumulieren
  const raw: RadarWerte = { tradition: 50, schrift: 50, gnade: 50, gemeinschaft: 50, mystik: 50, vernunft: 50 };
  const konfPunkte: Record<string, number> = {};
  konfessionen.forEach((k) => (konfPunkte[k.id] = 0));

  fragen.forEach((f) => {
    const idx = answers[f.id];
    if (idx === undefined) return;
    const antwort = f.antworten[idx];
    radarKeys.forEach((key) => {
      if (antwort.werte[key]) {
        raw[key] = Math.max(0, Math.min(100, raw[key] + antwort.werte[key]!));
      }
    });
    if (antwort.konfessionPunkte) {
      Object.entries(antwort.konfessionPunkte).forEach(([k, v]) => {
        konfPunkte[k] = (konfPunkte[k] ?? 0) + (v ?? 0);
      });
    }
  });

  // Kirchenväter matchen: Abstand zum Radar
  const vaeterScores = kirchenvaeter.map((kv) => {
    const dist = radarKeys.reduce((sum, key) => {
      return sum + Math.abs((kv.radarwerte[key] ?? 50) - raw[key]);
    }, 0);
    const match = Math.max(0, Math.round(100 - dist / 3));
    return { kv, match };
  }).sort((a, b) => b.match - a.match);

  // Konfessionen matchen
  const konfessionScores = konfessionen.map((k) => ({
    k,
    score: konfPunkte[k.id] ?? 0,
  })).sort((a, b) => b.score - a.score);

  return { radarWerte: raw, vaeterScores, konfessionScores };
}

export default function FragebogenClient() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<ReturnType<typeof computeResults> | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current, step]);

  function handleAnswer(idx: number) {
    setSelected(idx);
    setTimeout(() => {
      const newAnswers = { ...answers, [fragen[current].id]: idx };
      setAnswers(newAnswers);
      setSelected(null);

      if (current + 1 < fragen.length) {
        setCurrent(current + 1);
      } else {
        setResults(computeResults(newAnswers));
        setStep("result");
      }
    }, 400);
  }

  function restart() {
    setCurrent(0);
    setAnswers({});
    setSelected(null);
    setResults(null);
    setStep("intro");
  }

  const progress = fragen.length > 0 ? ((current) / fragen.length) * 100 : 0;

  // ── INTRO ──
  if (step === "intro") {
    return (
      <div ref={topRef} className="min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] mb-5" style={{ color: "#e8882a" }}>
            Persönlicher Fragebogen
          </p>
          <h1
            className="font-serif font-bold mb-5 leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#f0e8dc" }}
          >
            Welchem Kirchenvater stehst du nahe?
          </h1>
          <p className="text-base leading-relaxed mb-4" style={{ color: "#8c8277" }}>
            {fragen.length} Fragen zu deinen Überzeugungen — keine richtigen oder falschen Antworten.
            Am Ende siehst du, welche Kirchenväter und Konfessionen deinem Denken am nächsten sind.
          </p>
          <p className="text-sm mb-10" style={{ color: "#685f55" }}>
            Dauer: ca. 5–7 Minuten
          </p>
          <button
            onClick={() => setStep("quiz")}
            className="px-8 py-4 rounded-xl text-base font-semibold transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
            style={{
              background: "rgba(232,136,42,0.15)",
              border: "1px solid rgba(232,136,42,0.4)",
              color: "#e8882a",
            }}
          >
            Quiz starten →
          </button>
        </div>
      </div>
    );
  }

  // ── QUIZ ──
  if (step === "quiz") {
    const frage = fragen[current];
    return (
      <div ref={topRef} className="min-h-screen px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-medium" style={{ color: "#685f55" }}>
                Frage {current + 1} von {fragen.length}
              </span>
              <span className="text-xs font-mono" style={{ color: "#685f55" }}>
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: "linear-gradient(to right, #c96c12, #e8882a)" }}
              />
            </div>
          </div>

          {/* Question */}
          <div
            className="rounded-2xl p-8 mb-6"
            style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
          >
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#685f55" }}>
              {frage.kategorie.charAt(0).toUpperCase() + frage.kategorie.slice(1)}
            </p>
            <h2
              className="font-serif font-semibold leading-tight"
              style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", color: "#f0e8dc" }}
            >
              {frage.text}
            </h2>
          </div>

          {/* Answers */}
          <div className="flex flex-col gap-3">
            {frage.antworten.map((a, idx) => {
              const isSelected = selected === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={selected !== null}
                  className="text-left p-5 rounded-xl transition-all duration-200 hover:scale-[1.01] disabled:cursor-default"
                  style={{
                    background: isSelected ? "rgba(232,136,42,0.12)" : "#1a1712",
                    border: isSelected
                      ? "1px solid rgba(232,136,42,0.5)"
                      : "1px solid rgba(42,37,32,0.8)",
                    color: isSelected ? "#e8882a" : "#a09080",
                    transform: isSelected ? "scale(1.01)" : undefined,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold mt-0.5"
                      style={{
                        background: isSelected ? "rgba(232,136,42,0.2)" : "rgba(42,37,32,0.8)",
                        color: isSelected ? "#e8882a" : "#685f55",
                        border: isSelected ? "1px solid rgba(232,136,42,0.4)" : "1px solid rgba(42,37,32,0.8)",
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <p className="text-sm leading-relaxed">{a.text}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Skip back */}
          {current > 0 && (
            <button
              onClick={() => setCurrent(current - 1)}
              className="mt-6 text-xs transition-opacity hover:opacity-80"
              style={{ color: "#685f55" }}
            >
              ← Zurück
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── RESULTS ──
  if (step === "result" && results) {
    const { radarWerte, vaeterScores, konfessionScores } = results;
    const topVater = vaeterScores[0];
    const topKonfession = konfessionScores[0];

    return (
      <div ref={topRef} className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#e8882a" }}>
              Dein Ergebnis
            </p>
            <h1
              className="font-serif font-bold mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f0e8dc" }}
            >
              Dein theologisches Profil
            </h1>
            <p className="text-base" style={{ color: "#8c8277" }}>
              Basierend auf deinen Antworten
            </p>
          </div>

          {/* Top Match: Kirchenvater */}
          <div
            className="rounded-2xl overflow-hidden mb-8"
            style={{
              background: "linear-gradient(135deg, rgba(120,60,10,0.15) 0%, rgba(26,23,18,1) 50%), #1a1712",
              border: "1px solid rgba(232,136,42,0.3)",
              boxShadow: "0 0 60px rgba(232,136,42,0.08)",
            }}
          >
            <div className="p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.2em] mb-6" style={{ color: "#e8882a" }}>
                Dein engster Kirchenvater
              </p>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Image */}
                <div
                  className="relative rounded-xl overflow-hidden shrink-0"
                  style={{ width: 120, height: 150, border: "1px solid rgba(232,136,42,0.3)" }}
                >
                  <Image
                    src={topVater.kv.bild}
                    alt={topVater.kv.name}
                    fill
                    className="object-cover object-top"
                    sizes="120px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-baseline gap-4 mb-2 flex-wrap">
                    <h2 className="font-serif font-bold" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "#f0e8dc" }}>
                      {topVater.kv.name}
                    </h2>
                    <span
                      className="text-2xl font-mono font-bold"
                      style={{ color: "#e8882a" }}
                    >
                      {topVater.match}%
                    </span>
                  </div>
                  <p className="text-sm mb-4" style={{ color: "#685f55" }}>
                    {topVater.kv.gestorben} · {topVater.kv.herkunft}
                  </p>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#8c8277" }}>
                    {topVater.kv.kurzbeschreibung}
                  </p>
                  {topVater.kv.zitat && (
                    <blockquote
                      className="pl-4 italic text-sm"
                      style={{ borderLeft: "2px solid rgba(232,136,42,0.5)", color: "#685f55" }}
                    >
                      &#x201E;{topVater.kv.zitat}&#x201C;
                    </blockquote>
                  )}
                  <div className="mt-5">
                    <Link
                      href={`/kirchenvaeter/${topVater.kv.id}`}
                      className="text-sm font-medium transition-opacity hover:opacity-80"
                      style={{ color: "#e8882a" }}
                    >
                      {topVater.kv.name} entdecken →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Match bar for all Kirchenväter */}
            <div
              className="px-8 md:px-10 pb-8 grid sm:grid-cols-2 gap-3"
              style={{ borderTop: "1px solid rgba(42,37,32,0.6)" }}
            >
              <p className="text-xs uppercase tracking-widest mt-6 mb-2 col-span-full" style={{ color: "#685f55" }}>
                Alle Kirchenväter im Vergleich
              </p>
              {vaeterScores.slice(0, 8).map(({ kv, match }) => (
                <div key={kv.id} className="flex items-center gap-3">
                  <span className="text-xs w-24 shrink-0 truncate" style={{ color: "#8c8277" }}>
                    {kv.kurzname}
                  </span>
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${match}%`,
                        background: kv.id === topVater.kv.id
                          ? "linear-gradient(to right, #c96c12, #e8882a)"
                          : "rgba(232,136,42,0.3)",
                      }}
                    />
                  </div>
                  <span className="text-xs font-mono w-8 text-right" style={{ color: "#685f55" }}>
                    {match}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Zwei-Spalten: Radar + Konfessionen */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Radar */}
            <div
              className="rounded-2xl p-6"
              style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
            >
              <h3 className="font-serif text-xl font-semibold mb-1" style={{ color: "#f0e8dc" }}>
                Dein Profil
              </h3>
              <p className="text-xs mb-6" style={{ color: "#685f55" }}>
                Deine theologischen Schwerpunkte
              </p>
              <div className="flex justify-center">
                <RadarChart werte={radarWerte} size={260} color="#e8882a" />
              </div>

              {/* Werte-Liste */}
              <div className="mt-6 flex flex-col gap-2">
                {radarKeys.map((key) => (
                  <div key={key} className="flex items-center gap-3">
                    <span className="text-xs w-24 capitalize" style={{ color: "#8c8277" }}>{key}</span>
                    <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${radarWerte[key]}%`, background: "#e8882a", opacity: 0.7 }}
                      />
                    </div>
                    <span className="text-xs font-mono w-8 text-right" style={{ color: "#685f55" }}>
                      {radarWerte[key]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Konfessionen */}
            <div
              className="rounded-2xl p-6"
              style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
            >
              <h3 className="font-serif text-xl font-semibold mb-1" style={{ color: "#f0e8dc" }}>
                Konfessionelle Nähe
              </h3>
              <p className="text-xs mb-6" style={{ color: "#685f55" }}>
                Welcher Tradition stehst du nahe?
              </p>

              {/* Top match */}
              <div
                className="rounded-xl p-4 mb-5"
                style={{
                  background: `${topKonfession.k.farbe}10`,
                  border: `1px solid ${topKonfession.k.farbe}30`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: topKonfession.k.farbe }} />
                  <span className="text-sm font-semibold" style={{ color: topKonfession.k.farbe }}>
                    {topKonfession.k.name}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "#8c8277" }}>
                  {topKonfession.k.beschreibung}
                </p>
              </div>

              {/* All konfessionen */}
              <div className="flex flex-col gap-3">
                {konfessionScores.map(({ k, score }) => {
                  const maxScore = konfessionScores[0].score || 1;
                  const pct = Math.round((score / maxScore) * 100);
                  return (
                    <div key={k.id}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs" style={{ color: "#8c8277" }}>{k.name}</span>
                        <span className="text-xs font-mono" style={{ color: "#685f55" }}>{score} P.</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: k.farbe }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/konfessionen"
                className="mt-5 block text-xs transition-opacity hover:opacity-80"
                style={{ color: "#685f55" }}
              >
                Mehr über Konfessionen →
              </Link>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={restart}
              className="px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                background: "rgba(240,232,220,0.06)",
                border: "1px solid rgba(240,232,220,0.12)",
                color: "#f0e8dc",
              }}
            >
              Quiz wiederholen
            </button>
            <Link
              href={`/kirchenvaeter/${topVater.kv.id}`}
              className="px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                background: "rgba(232,136,42,0.12)",
                border: "1px solid rgba(232,136,42,0.3)",
                color: "#e8882a",
              }}
            >
              {topVater.kv.kurzname} entdecken →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
