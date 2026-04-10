# Kirchenväter Website

Moderne Next.js-Website mit einer Übersicht der wichtigsten Kirchenväter der frühen Christenheit.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Sprache:** TypeScript

## Setup

```bash
# 1. Abhängigkeiten installieren
npm install

# 2. Entwicklungsserver starten
npm run dev
```

Die Website ist dann unter **http://localhost:3000** erreichbar.

## Ordnerstruktur

```
src/
├── app/
│   ├── layout.tsx                  # Root-Layout (Header + Footer)
│   ├── page.tsx                    # Startseite mit Kirchenväter-Grid
│   ├── globals.css
│   ├── kirchenvaeter/
│   │   └── [slug]/page.tsx         # Detailseite je Kirchenvater
│   ├── themen/page.tsx             # Übersicht der Kernthemen
│   └── zeitstrahl/page.tsx         # Chronologischer Zeitstrahl
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── kirchenvaeter/
│       ├── KirchenvaeterGrid.tsx
│       └── KirchenvaeterCard.tsx
├── lib/
│   └── data/kirchenvaeter.ts       # Alle Daten der 14 Kirchenväter
└── types/
    └── index.ts                    # TypeScript-Typen
```

## Bilder

Die Bilder der Kirchenväter gehören in den Ordner:

```
public/bilder/
```

Dateinamen entsprechen exakt dem jeweiligen `bild`-Feld in `kirchenvaeter.ts`, z. B.:
- `Augustinus von Hippo.jpg`
- `Hieronymus.jpg`

## Seiten

| Route | Inhalt |
|-------|--------|
| `/` | Übersicht aller Kirchenväter als Karten-Grid |
| `/kirchenvaeter/[slug]` | Detailseite mit Biografie, Werken und Themen |
| `/themen` | Theologische Kernthemen gruppiert |
| `/zeitstrahl` | Chronologischer Überblick 1.–5. Jh. |

