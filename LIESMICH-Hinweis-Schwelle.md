# F12Sb: Empfehlung nach dem Check-in mit Hinweis-Schwelle (Stand 09.12.2026)

## Was neu ist
Unter dem Ergebnis von Check-in und Check-out (Karte „Dein nächster Schritt“) gibt es jetzt sechs Stufen statt fünf.

**Unter der Hinweis-Schwelle (Standard 45 %)** wird empfohlen, die Infotexte noch einmal zu lesen, das interaktive Lernvideo zu nutzen oder den Selbstlernkurs zu machen. Je nach Ergebnis steht ein Weg im Vordergrund, die beiden anderen werden immer mit genannt. Bei Standardwerten:
- unter 15 %: Infotexte lesen
- 15 bis 29 %: Lernvideo
- 30 bis 44 %: Selbstlernkurs

**Ab der Hinweis-Schwelle** wird je ein AFB empfohlen: ab 45 % AFB I, ab 60 % AFB II, ab 75 % (grün) AFB III.

Bei jeder Empfehlung steht zusätzlich: „Schau dabei besonders auf: …“ mit den falsch beantworteten Lernzielen. Die Texte sind neutral formuliert, ohne Bewertung. Die Lernenden können weiterhin jede Stufe selbst wählen.

Gibt es zu einem Thema noch kein Lernvideo, wird statt des Videos auf die Infotexte verwiesen.

## Schwelle einstellen
Live-Ansicht der Lehrkraft, Bereich „Schwellen“: neues Feld **Hinweis-Schwelle** (Standard 45 %, muss kleiner als der grüne Wert sein). Gespeichert in Firestore: checkoutEinstellungen/empfehlung, neues Feld `basis`. Die anderen Stufen verteilen sich daraus: Drittel unterhalb der Schwelle für Infotexte, Video, Selbstlernkurs, oberhalb AFB I und AFB II bis zum grünen Wert, AFB III ab grün. Rot und grün (Ampel) bleiben unverändert.

## Geänderte Dateien
app.js, styles.css, index.html (app.js 20261209f, styles.css 20261209a)

## Firestore-Regeln
Keine Änderung nötig.
