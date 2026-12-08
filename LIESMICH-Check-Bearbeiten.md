# Fix: Check-in und Check-out in der Lehrkraft-Ansicht bearbeiten (F12Sb, Stand 07.12.2026)

## Problem
Bei den neuen Check-ins/Check-outs (Zuordnung, Lückentext, Fall mit Antworten, Richtig/Falsch) zeigte die Lehrkraft-Ansicht nur eine schreibgeschützte Vorschau mit Lösungen.

## Neu
Unter jeder Aufgabe stehen Eingabefelder (Aufgabenstellung, Paare, Lückentext mit Lösungen und Alternativen, Fall, Antworten mit richtiger Antwort, Aussagen richtig/falsch, Lernziel).
Unten: "Check-in speichern" bzw. "Check-out speichern" und "Auf Standard zurücksetzen".
Gespeicherte Fragen ersetzen den Standard für alle. Check-in und Check-out nutzen dieselbe Funktion.

## Dateien im Repo ersetzen
- app.js (Hauptordner)
- _quelle/app.js
- styles.css
- index.html (nur neue Versionsnummern 20261207a)

Firestore-Regeln: keine Änderung nötig.
