"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Kirchenväter" },
  { href: "/konfessionen", label: "Konfessionen" },
  { href: "/zeitstrahl", label: "Zeitstrahl" },
  { href: "/fragebogen", label: "Fragebogen" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        background: "rgba(15,13,10,0.92)",
        borderBottom: "1px solid rgba(42,37,32,0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: "rgba(232,136,42,0.15)", border: "1px solid rgba(232,136,42,0.4)", color: "#e8882a" }}
          >
            KV
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight" style={{ color: "#f0e8dc" }}>
            Kirchenväter
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  color: active ? "#f2c24a" : "#a09080",
                  background: active ? "rgba(242,194,74,0.08)" : "transparent",
                }}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/fragebogen"
            className="ml-3 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              background: "rgba(232,136,42,0.15)",
              border: "1px solid rgba(232,136,42,0.35)",
              color: "#e8882a",
            }}
          >
            Quiz starten →
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5"
          style={{ color: "#a09080" }}
        >
          <span className={`block h-px w-6 transition-all duration-200 ${open ? "rotate-45 translate-y-2" : ""}`} style={{ background: "currentColor" }} />
          <span className={`block h-px w-6 transition-all duration-200 ${open ? "opacity-0" : ""}`} style={{ background: "currentColor" }} />
          <span className={`block h-px w-6 transition-all duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`} style={{ background: "currentColor" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-1" style={{ borderTop: "1px solid rgba(42,37,32,0.5)" }}>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-lg text-sm font-medium"
              style={{ color: "#a09080" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
