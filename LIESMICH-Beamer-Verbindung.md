# Beamer: Verbindung hält und baut sich selbst wieder auf (12Sb)

Dateien im Repo ersetzen:
- stundeneinstieg.js
- beamer.html
- index.html (nur Versionsnummer, stundeneinstieg.js?v=20261218a)

Was neu ist:
- Reißt die Verbindung ab, steht am Laptop "Beamer getrennt - verbinde neu ..." und die App nimmt die laufende Präsentation selbst wieder auf (bis zu 20 Versuche, ohne Auswahlfenster). Die Tafel am Beamer bleibt währenddessen stehen.
- Klick auf "Tafel auf Beamer" nimmt zuerst die bestehende Präsentation wieder auf; erst wenn das nicht geht, wird sauber neu gestartet (die alte Verbindung wird vorher beendet, es liegt keine zweite Beamer-Seite daneben).
- Laptop und Beamer-Seite halten den Bildschirm wach, solange verbunden ist (Standby und Bildschirmschoner kappen sonst die Verbindung).
- beamer.html: Fehler am Skriptende behoben, abgerissene Verbindungen werden aussortiert.
