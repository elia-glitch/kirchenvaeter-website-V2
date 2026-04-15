"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  fragenNeu,
  berechneErgebnis,
  konfessionsMeta,
  resultProfile,
  KONFESSION_KEYS,
  MAX_SCORE,
} from "@/lib/data/fragebogen-neu";
import type { KonfessionKey } from "@/lib/data/fragebogen-neu";

type Answers = Record<string, number>;

export default function FragebogenClient() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [showErklaerung, setShowErklaerung] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [results, setResults] = useState<ReturnType<typeof berechneErgebnis> | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // suppress unused warning
  void KONFESSION_KEYS;

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current, step]);

  function handleAnswer(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setShowErklaerung(true);

    setTimeout(() => {
      const newAnswers = { ...answers, [fragenNeu[current].id]: idx };
      setAnswers(newAnswers);
      setSelected(null);
      setShowErklaerung(false);

      if (current + 1 < fragenNeu.length) {
        setCurrent(current + 1);
      } else {
        setResults(berechneErgebnis(newAnswers));
        setStep("result");
      }
    }, 2000);
  }

  function handleBack() {
    if (current > 0) {
      setCurrent(current - 1);
      setSelected(null);
      setShowErklaerung(false);
      setHovered(null);
    }
  }

  function restart() {
    setCurrent(0);
    setAnswers({});
    setSelected(null);
    setShowErklaerung(false);
    setHovered(null);
    setResults(null);
    setStep("intro");
  }

  const progress = fragenNeu.length > 0 ? (current / fragenNeu.length) * 100 : 0;

  // ── INTRO ────────────────────────────────────────────────────────────────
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
            Welcher Glaubenstradition stehst du nahe?
          </h1>
          <p className="text-base leading-relaxed mb-4" style={{ color: "#8c8277" }}>
            {fragenNeu.length} Fragen zu deinen Überzeugungen — keine richtigen oder falschen Antworten.
            Am Ende siehst du, welcher christlichen Tradition dein Denken am nächsten ist.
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

  // ── QUIZ ─────────────────────────────────────────────────────────────────
  if (step === "quiz") {
    const frage = fragenNeu[current];
    return (
      <div ref={topRef} className="min-h-screen px-6 py-12">
        <div className="max-w-2xl mx-auto">

          {/* Progress */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-medium" style={{ color: "#685f55" }}>
                Frage {current + 1} von {fragenNeu.length}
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
              Frage {current + 1}
            </p>
            <h2
              className="font-serif font-semibold leading-tight"
              style={{ fontSize: "clamp(1.2rem, 2.8vw, 1.7rem)", color: "#f0e8dc" }}
            >
              {frage.text}
            </h2>
          </div>

          {/* Answers */}
          <div className="flex flex-col gap-3">
            {frage.antworten.map((a, idx) => {
              const isSelected = selected === idx;
              const isOther = selected !== null && selected !== idx;
              const isHovered = hovered === idx && selected === null;
              const showExplanation = isHovered || (isSelected && showErklaerung);
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  onMouseEnter={() => selected === null && setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}
                  disabled={selected !== null}
                  className="text-left rounded-xl transition-all duration-300 disabled:cursor-default overflow-hidden"
                  style={{
                    background: isSelected
                      ? "rgba(232,136,42,0.1)"
                      : isHovered
                      ? "rgba(255,255,255,0.03)"
                      : "#1a1712",
                    border: isSelected
                      ? "1px solid rgba(232,136,42,0.5)"
                      : isHovered
                      ? "1px solid rgba(42,37,32,1)"
                      : "1px solid rgba(42,37,32,0.8)",
                    opacity: isOther ? 0.38 : 1,
                  }}
                >
                  <div className="flex items-start gap-4 p-5">
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold mt-0.5 transition-all duration-300"
                      style={{
                        background: isSelected ? "rgba(232,136,42,0.25)" : "rgba(42,37,32,0.8)",
                        color: isSelected ? "#e8882a" : isHovered ? "#a09080" : "#685f55",
                        border: isSelected ? "1px solid rgba(232,136,42,0.5)" : "1px solid rgba(42,37,32,0.8)",
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <p
                      className="text-sm leading-relaxed pt-0.5"
                      style={{ color: isSelected ? "#f0e8dc" : isHovered ? "#c8b898" : "#a09080" }}
                    >
                      {a.text}
                    </p>
                  </div>

                  {/* Explanation — on hover or after selection */}
                  {showExplanation && (
                    <div
                      className="px-5 pb-5"
                      style={{
                        borderTop: isSelected
                          ? "1px solid rgba(232,136,42,0.15)"
                          : "1px solid rgba(42,37,32,0.6)",
                        animation: "fadeIn 0.25s ease forwards",
                      }}
                    >
                      <p className="text-xs leading-relaxed italic pt-3" style={{ color: "#8c8277" }}>
                        {a.erklaerung}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Back + hint */}
          <div className="flex items-center justify-between mt-6">
            {current > 0 && selected === null ? (
              <button
                onClick={handleBack}
                className="text-xs transition-opacity hover:opacity-80"
                style={{ color: "#685f55" }}
              >
                ← Zurück
              </button>
            ) : (
              <span />
            )}
            {selected !== null && (
              <p className="text-xs" style={{ color: "#685f55" }}>
                Weiter in 2 Sekunden …
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTS ───────────────────────────────────────────────────────────────
  if (step === "result" && results) {
    const { ranked, winner } = results;
    const profil = resultProfile[winner];
    const winnerMeta = winner === "MIX"
      ? { name: "Gemischtes Profil", farbe: "#8a8070" }
      : konfessionsMeta[winner as KonfessionKey];

    return (
      <div ref={topRef} className="px-6 py-16">
        <div className="max-w-4xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#e8882a" }}>
              Dein Ergebnis
            </p>
            <h1
              className="font-serif font-bold mb-3"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "#f0e8dc" }}
            >
              {profil.titel}
            </h1>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: winnerMeta.farbe, boxShadow: `0 0 10px ${winnerMeta.farbe}80` }}
              />
              <span className="text-sm font-medium" style={{ color: winnerMeta.farbe }}>
                {winnerMeta.name}
              </span>
            </div>
          </div>

          {/* Score Hero */}
          <div className="flex flex-col items-center mb-10">
            <div
              className="relative w-36 h-36 md:w-44 md:h-44 rounded-full flex flex-col items-center justify-center mb-5"
              style={{
                background: `radial-gradient(circle, ${winnerMeta.farbe}12 0%, transparent 70%)`,
                border: `1px solid ${winnerMeta.farbe}30`,
                boxShadow: `0 0 60px ${winnerMeta.farbe}20`,
              }}
            >
              <span
                className="font-bold font-mono leading-none"
                style={{
                  fontSize: "clamp(2.6rem, 6vw, 3.4rem)",
                  color: winnerMeta.farbe,
                  textShadow: `0 0 30px ${winnerMeta.farbe}70`,
                }}
              >
                {Math.round((ranked[0].score / MAX_SCORE) * 100)}%
              </span>
              <span className="text-xs mt-1 font-medium tracking-wide" style={{ color: `${winnerMeta.farbe}99` }}>
                {winner === "MIX" ? "Top-Wert" : "Übereinstimmung"}
              </span>
            </div>

            {/* Single winner bar */}
            <div className="w-full max-w-xs">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-medium" style={{ color: "#a09080" }}>
                  {ranked[0] && konfessionsMeta[ranked[0].key].name}
                </span>
                <span className="text-xs font-mono" style={{ color: "#685f55" }}>
                  {ranked[0].score.toFixed(1)} / {MAX_SCORE.toFixed(0)}
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${Math.round((ranked[0].score / MAX_SCORE) * 100)}%`,
                    background: winnerMeta.farbe,
                    boxShadow: `0 0 8px ${winnerMeta.farbe}80`,
                  }}
                />
              </div>
              {winner === "MIX" && ranked[1] && (
                <>
                  <div className="flex justify-between items-center mt-3 mb-2">
                    <span className="text-xs font-medium" style={{ color: "#a09080" }}>
                      {konfessionsMeta[ranked[1].key].name}
                    </span>
                    <span className="text-xs font-mono" style={{ color: "#685f55" }}>
                      {ranked[1].score.toFixed(1)} / {MAX_SCORE.toFixed(0)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${Math.round((ranked[1].score / MAX_SCORE) * 100)}%`,
                        background: konfessionsMeta[ranked[1].key].farbe,
                        boxShadow: `0 0 8px ${konfessionsMeta[ranked[1].key].farbe}80`,
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Main result card */}
          <div
            className="rounded-2xl p-8 md:p-10 mb-6"
            style={{
              background: "#1a1712",
              border: `1px solid ${winnerMeta.farbe}40`,
              boxShadow: `0 0 60px ${winnerMeta.farbe}06`,
            }}
          >
            <p className="text-base leading-relaxed mb-6" style={{ color: "#c8b898" }}>
              {profil.text}
            </p>

            {profil.besonders && (
              <div
                className="rounded-xl p-5 mb-5"
                style={{ background: `${winnerMeta.farbe}0d`, border: `1px solid ${winnerMeta.farbe}25` }}
              >
                <p className="text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: winnerMeta.farbe }}>
                  Das ist besonders
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#a09080" }}>
                  {profil.besonders}
                </p>
              </div>
            )}

            {profil.abgrenzung && (
              <div className="mb-5">
                <p className="text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: "#685f55" }}>
                  Abgrenzung
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#8c8277" }}>
                  {profil.abgrenzung}
                </p>
              </div>
            )}

            <div
              className="rounded-xl p-5"
              style={{ background: "rgba(42,37,32,0.5)", border: "1px solid rgba(42,37,32,0.8)" }}
            >
              <p className="text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: "#685f55" }}>
                Weiterdenken
              </p>
              <p className="text-sm leading-relaxed italic" style={{ color: "#8c8277" }}>
                {profil.weiterdenken}
              </p>
            </div>
          </div>

          {/* Score breakdown */}
          <div
            className="rounded-2xl p-6 mb-6"
            style={{ background: "#1a1712", border: "1px solid rgba(42,37,32,0.8)" }}
          >
            <h3 className="font-serif text-lg font-semibold mb-1" style={{ color: "#f0e8dc" }}>
              Alle Konfessionen im Vergleich
            </h3>
            <p className="text-xs mb-6" style={{ color: "#685f55" }}>
              Maximale Punktzahl: {MAX_SCORE.toFixed(0)} · Dein Abschneiden:
            </p>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {ranked.map(({ key, score }) => {
                const meta = konfessionsMeta[key];
                const pct = (score / MAX_SCORE) * 100;
                const isWinner = key === winner;
                return (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full shrink-0" style={{ background: meta.farbe }} />
                        <span
                          className="text-xs font-medium"
                          style={{ color: isWinner ? "#f0e8dc" : "#8c8277" }}
                        >
                          {meta.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono" style={{ color: "#685f55" }}>
                        {score.toFixed(1)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(42,37,32,0.8)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: isWinner ? meta.farbe : `${meta.farbe}60`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA – Wie geht es weiter? */}
          <div
            className="rounded-2xl p-8 md:p-10 mb-8"
            style={{
              background: "linear-gradient(135deg, rgba(80,40,8,0.3) 0%, rgba(26,23,18,1) 60%), #1a1712",
              border: "1px solid rgba(232,136,42,0.2)",
            }}
          >
            <h3
              className="font-serif font-bold mb-4"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", color: "#f0e8dc" }}
            >
              Wie geht es weiter?
            </h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#8c8277" }}>
              Du hast jetzt einen Einblick in dein Glaubensprofil bekommen. Doch das ist erst der Anfang:
            </p>

            <div className="flex flex-col gap-2.5 mb-6">
              {[
                "Entdecke die unterschiedlichen Konfessionen im Detail",
                "Vergleiche ihre Lehren und Schwerpunkte miteinander",
                "Schärfe dein eigenes Verständnis Schritt für Schritt",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span style={{ color: "#e8882a", marginTop: 2, flexShrink: 0, fontSize: 10 }}>✦</span>
                  <p className="text-sm" style={{ color: "#a09080" }}>{item}</p>
                </div>
              ))}
            </div>

            <div
              className="rounded-xl p-5 mb-6"
              style={{ background: "rgba(232,136,42,0.06)", border: "1px solid rgba(232,136,42,0.14)" }}
            >
              <p className="text-xs uppercase tracking-widest mb-2 font-medium" style={{ color: "#e8882a" }}>
                Besonderer nächster Schritt
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#8c8277" }}>
                Vergleiche die Positionen deiner Konfession mit den Überzeugungen der frühen Christen.
                Was haben die ersten Generationen nach den Aposteln eigentlich geglaubt? Wo stimmen heutige
                Kirchen mit ihnen überein — und wo nicht? Tauche ein in die faszinierende Welt der Urkirche
                und entdecke, wie prägend diese Zeit bis heute ist.
              </p>
            </div>

            <p className="text-base font-serif italic mb-7 text-center" style={{ color: "#685f55" }}>
              &#x201E;Warum glaubst du, was du glaubst?&#x201C;
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/konfessionen"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
                style={{ background: "rgba(232,136,42,0.12)", border: "1px solid rgba(232,136,42,0.3)", color: "#e8882a" }}
              >
                Konfessionen vergleichen →
              </Link>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
                style={{ background: "rgba(240,232,220,0.05)", border: "1px solid rgba(240,232,220,0.1)", color: "#f0e8dc" }}
              >
                Kirchenväter entdecken
              </Link>
              <Link
                href="/zeitstrahl"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
                style={{ background: "rgba(240,232,220,0.05)", border: "1px solid rgba(240,232,220,0.1)", color: "#f0e8dc" }}
              >
                Zeitstrahl
              </Link>
            </div>
          </div>

          {/* Restart */}
          <div className="text-center">
            <button
              onClick={restart}
              className="px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{ background: "rgba(240,232,220,0.04)", border: "1px solid rgba(240,232,220,0.08)", color: "#685f55" }}
            >
              Quiz wiederholen
            </button>
          </div>

        </div>
      </div>
    );
  }

  return null;
}
