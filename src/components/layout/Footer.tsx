import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="mt-32 py-16"
      style={{
        background: "#0a0602",
        borderTop: "1px solid rgba(42,37,32,0.6)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="font-serif text-2xl font-semibold" style={{ color: "#f0e8dc" }}>
              Kirchenväter
            </span>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "#685f55" }}>
              Stimmen der frühen Christenheit —<br />
              1. bis 5. Jahrhundert nach Christus.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-4 font-medium" style={{ color: "#685f55" }}>
              Entdecken
            </p>
            <div className="flex flex-col gap-2">
              {[
                { href: "/", label: "Übersicht" },
                { href: "/zeitstrahl", label: "Zeitstrahl" },
                { href: "/konfessionen", label: "Konfessionen" },
                { href: "/fragebogen", label: "Fragebogen" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm transition-colors duration-200 hover:opacity-80"
                  style={{ color: "#8c8277" }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-4 font-medium" style={{ color: "#685f55" }}>
              Quiz
            </p>
            <p className="text-sm mb-4" style={{ color: "#685f55" }}>
              Entdecke, welchem Kirchenvater deine Überzeugungen am nächsten sind.
            </p>
            <Link
              href="/fragebogen"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                background: "rgba(232,136,42,0.12)",
                border: "1px solid rgba(232,136,42,0.25)",
                color: "#e8882a",
              }}
            >
              Quiz starten →
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
          style={{ borderTop: "1px solid rgba(42,37,32,0.5)", color: "#443d35" }}
        >
          <p>© 2024 Kirchenväter-Projekt · Für alle, die ehrlich suchen.</p>
          <p className="font-serif italic" style={{ color: "#5e4530" }}>
            &#x201E;Unruhig ist unser Herz, bis es Ruhe findet in dir.&#x201C; &mdash; Augustinus
          </p>
        </div>
      </div>
    </footer>
  );
}
