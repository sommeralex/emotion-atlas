# Emotion-Atlas 2.0

Ein Modell zum Ausprobieren: Acht Fragen ordnen jedes Gefühl ein und zeigen, was es kostet, wann es kippt und wie eine künstliche Intelligenz Gefühle einordnen würde. Deutsch und Englisch, hell, dunkel und automatisch, für Handy und Desktop.

## Entwickeln

```
npm install
npm run dev      # http://localhost:3000 (leitet nach /de oder /en um)
npm run test     # Modelltests
npm run build    # Produktionsbuild
```

## Auf Vercel veröffentlichen

Das Repository in Vercel importieren; Next.js wird erkannt, es sind keine Umgebungsvariablen nötig. Beide Sprachseiten werden statisch erzeugt.

## Mehr

- `PLAN.md`: Ziel, Entscheidungen, Grundlagen der Achsen, Reihenfolge, offene Punkte.
- `CLAUDE.md`: Regeln für die Arbeit am Code (Sprachen, Farbschema, Touch, Modell).
