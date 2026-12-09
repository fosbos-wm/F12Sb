# Erklärtafeln

Ordnung wie bei den Tafeln: `erklaertafeln/lb<N>/<thema>/`. Jede Erklärtafel läuft wie die Referentenansicht (Tafel links, Ablauf rechts, Weiter/Zurück, Schüler sehen nur die Tafel).

## Aufbau eines Themas
- `01_….html` bis `0N_….html`: die Tafelbilder (Nummer im Dateinamen!). Jede Seite hat `#next`, `#stepcount` („k / n“), einen Zurück-Knopf mit „‹“ und versteht `#embed-1`.
- `tafel.js`, `tafel.css`: gemeinsame Folien und Gestaltung. Welche Folien eine Seite zeigt, steht im `data-folien="von-bis"` am `<body>`.
- `ablauf.json`: Zeiten, Sozialformen, Impulse, Schritttexte (Spalten `von`/`bis` zählen die Schritte je Tafelbild).

## Neues Thema anlegen
1. Ordner kopieren, Folien und Seiten anpassen, `ablauf.json` schreiben.
2. In `stundeneinstieg.js` in `TAFELN` eine Zeile ergänzen (`vorsatz: "Erklärtafel"`, `seiten`, `datei`, `ablauf`).
3. In `index.html` die Versionsnummer hinter `stundeneinstieg.js` erhöhen.

## Aufruf
Lehrkräfte: Tafel-Übersicht → „Einführung in die Unterrichtsstunde“ → LB 2 → „Big Five am Beispiel (Erklärtafel)“, oder als Termin „Einführung ins Thema“ im Wochenplan.
