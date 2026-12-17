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
2. Der Workflow startet nur auf dem Branch `main`. Aktuell ist der Entwicklungsbranch `claude/bold-tesla-t18pvf` der Standard-Branch, `main` existiert noch nicht. Entweder `main` von diesem Branch anlegen und als Standard-Branch setzen, oder den Branch im Workflow eintragen.
3. *Settings → Pages → Source:* **GitHub Actions**.
4. Auf `main` pushen. Der Workflow `.github/workflows/pages.yml` übernimmt den Rest.

## Offen vor der Veröffentlichung
- Impressum und Datenschutzerklärung enthalten gelb markierte Platzhalter.
- Live-Links der Organisations-Projekte: Die README-Dateien nennen `curricu-lr-schultag.github.io`, die Seite nutzt `curriculr-schultag.github.io` (aktueller Organisationsname). Nach dem Deploy einmal alle Links prüfen und ggf. in `projects.json` anpassen.
- Download-Link des Mail-Workspace zeigt auf `/releases`; dort muss ein Release mit der `.xpi` liegen.

Schrift: Inter (SIL OFL). Design-Tokens stammen aus dem Curricu:lr-Designsystem.
