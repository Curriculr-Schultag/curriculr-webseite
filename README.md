# Curricu:lr Schultag – Webseite

Projektübersicht der Curricu:lr-Werkzeuge. Statische Seite (HTML, CSS, ein kleines Skript), ohne Build-Schritt, ausgeliefert über GitHub Pages.

## Projekt hinzufügen
Neuen Eintrag in `projects.json` ergänzen (Felder wie bei den vorhandenen Einträgen). Screenshot als WebP nach `assets/shots/`. Nach dem Push auf `main` veröffentlicht die Action die Seite.

## Lokal ansehen
```bash
python3 -m http.server 8000   # dann http://localhost:8000
```

## Veröffentlichen
1. Repository auf „öffentlich" stellen (Pages auf privaten Repos braucht einen bezahlten Plan).
2. *Settings → Pages → Source:* **GitHub Actions**.
3. Auf `main` pushen. Der Workflow `.github/workflows/pages.yml` übernimmt den Rest.

## Offen vor der Veröffentlichung
- Impressum und Datenschutzerklärung enthalten gelb markierte Platzhalter.
- Die Live-Links der Projekte nutzen `curriculr-schultag.github.io`. Bitte einmal prüfen, ob sie erreichbar sind.

Schrift: Inter (SIL OFL). Design-Tokens stammen aus dem Curricu:lr-Designsystem.
