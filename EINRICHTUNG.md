# Teststation – Einrichtung (ohne Firebase, ohne Klassenverwaltung)

Reine statische Seite für GitHub Pages. Keine Konten, keine Datenbank, keine Klassen. Jede Übung hat einen Link.

## Veröffentlichen
Alle Dateien samt Ordnern (`css`, `js`, `stationen`, `inhalte`) in ein GitHub-Repo, Settings → Pages → Branch `main`, Root.
Schüler: `https://<konto>.github.io/<repo>/` · Lehrkraft: `…/lehrer.html`

## Im Unterricht
1. `lehrer.html` öffnen, Übung(en) wählen, Einstellungen setzen (z. B. Mischungsnummer).
2. Link kopieren oder QR-Code groß auf dem Beamer zeigen.
   - Eine Übung gewählt: der Link startet sie sofort.
   - Mehrere gewählt: die Schüler sehen nur diese Auswahl und tippen eine an.
3. Optional: Teams nennen ihr Team (1–30) auf der Startseite. Nach der Übung zeigt jedes Team seinen **Ergebniscode**; diese unter „Rangliste“ eintragen → Beamer-Ansicht.

Hinweis: Ergebniscodes lassen sich theoretisch selbst erzeugen – die Rangliste ist für Unterrichtsspiele, nicht für Noten.

## Neue Übung
- Zuordnung: `inhalte/<name>.json` (`{titel, anleitung, paare:[[Begriff, Erklärung],…]}`); Eintrag in `stationen/katalog.json` mit `"datei":"zuordnung.html?set=<name>"`.
- K-Prim: `inhalte/<name>.json` (`{titel, anleitung, aufgaben:[{frage, statements:[{text, richtig}]}]}`); `"datei":"kprim.html?set=<name>"`.
- Eigene HTML-Seite in `stationen/`: erhält `?ts=1&team=N&…`; Ergebnis melden mit `parent.postMessage({tsResult:{punkte,max,zuege,sekunden}},"*")`. Keine externen Ressourcen laden.

## Ordner
Die Startseite gliedert die Übungen automatisch in Ordner. In `stationen/katalog.json` bekommt jede Übung das Feld `"pfad"`, z. B.
`"pfad": ["Pädagogik/Psychologie", "LB 1", "Entwicklung"]` (Fach > Lernbereich > Thema). Beliebig viele Ebenen sind möglich.
Ohne `pfad` gilt `["fach", "thema"]`. Neues Fach, neuer Lernbereich oder neues Thema = einfach neuen Namen eintragen, der Ordner entsteht von selbst.
Der QR-Code eines Ordners steht im aufgeklappten Ordner (Link: `index.html?ordner=Pädagogik/Psychologie/LB 1`).

## Neue Spiele
- `stationen/tetris.html` (Begriffe-Tetris): Inhalte als `inhalte/kurz-tetris-*.json` mit `{"titel","art":"bedeutung","anleitung","karten":[{"begriff","bedeutung","t"}],"faelle":[{"f","o","r","c","fall":1}]}`. `art` ist `"bedeutung"` (fallbezogene Bedeutung und Verständnis von Fachbegriffen) oder `"definition"` (dann heißen die Fragen „Definition“; die Textfelder heißen weiterhin `bedeutung`, alternativ `definition`). `faelle` sind Zuordnungsfragen zu Fällen (`fall`:1) oder Aussagen (`fall`:0). Mindestens 8 Karten, `t` = Unterthema.
- `stationen/rennen.html` (Wichtel-Schubkarrenrennen für 2 bis 8 Teams an einem Bildschirm; Teamanzahl und Strecke werden in der Station gewählt, bei 3 bis 8 Teams antworten alle gleichzeitig über A/B/C/D-Tasten je Team): Inhalte als `inhalte/kurz-rennen-*.json` mit `{"titel","anleitung","fragen":[{"f","o":[Antworten],"r":Index der richtigen Antwort,"c":"Thema (optional)"}]}`. Mindestens 20 Fragen. Ohne Ergebniscode (`"ergebnis": false` im Katalog).

## Musik: Trompete in B (Noten und Griffe)

`stationen/trompete.html` ist eine eigenständige Station ohne Datensatz (die 60 Töne der Grifftabelle stehen direkt in der Datei, geprüft gegen die Standard-Grifftabelle für Trompete in B). Katalogeintrag: Fach „Musik“, Pfad `["Musik","Trompete"]`, `ergebnis:false` (Selbstkontrolle, kein Ergebniscode). Auswahl von Umfang, Lage und Übungsart erfolgt in der Station selbst. Tasten: Leertaste = Aufdecken, → = gewusst, ← = nochmal, 1/2/3 = Ventile drücken.

## Aula: Blindflug – Das Nebelgewölbe
`stationen/blindflug.html` (Katalogeintrag im Ordner **Aula**, ohne Ergebniscode). Spiel für zwei Teams an zwei Monitoren mit gleichem Bild, ohne Lernstoff, etwa 5–7 Minuten.
- **Aufbau:** Die Seite am Aula-Rechner im Vollbild öffnen (am besten direkt `…/stationen/blindflug.html`, ohne Leiste). Team links steuert mit W A S D (Zauber: E), Team rechts mit den Pfeiltasten (Zauber: Shift rechts). Zwei Gamepads (Anschluss 1 und 2) gehen auch. Pause: Esc, Ton: M, Vollbild: F.
- **Rollen:** Pilot:in steuert und sieht nur einen Lichtkreis. Navigator:in scannt den QR-Code der Startseite und sieht auf dem Handy die ganze Karte mit allen Fallgruben (aber nicht den Standort des Teams). Die Karte wird nur aus der Kartennummer berechnet, es gibt keine Verbindung zwischen Handy und Monitor und es werden keine Daten gespeichert oder gesendet.
- **Spiel:** Erst fünf Schlüsselrunen einsammeln (Reihenfolge frei), dann den Tresor erreichen. Zauberkugeln, Chaos-Ereignisse und der Aufholbonus für das hintere Team sorgen für Überraschungen. Nach 7 Minuten gewinnt das Team, das dem Tresor näher ist.
- **Anpassen:** Zeitlimit `ZEITLIMIT`, Anzahl der Schlüssel `NK`, Tempo in `speedOf` (oben in der Datei).

## Aula: Adventskalender
`stationen/adventskalender.html` mit den Inhalten in `inhalte/adventskalender.json` (Ordner **Aula**, ohne Ergebniscode, **ohne Zugangscode**: die Seite ist direkt per Link und QR-Code offen). Ein Winterdorf mit 24 Fenstern auf dem Aula-Monitor; jedes Fenster ist ein Türchen, das sich an einem Schultag öffnet (Türchen N = N. Dezember 2026; Start Di 1.12.; die Türchen vom Wochenende öffnen am Montag, Türchen 24 am Mi 23.12., dem letzten Schultag). Ein QR-Code führt zur Tagesaufgabe auf dem Handy.
- **Aula-Monitor:** die Seite im Vollbild öffnen (`…/stationen/adventskalender.html`). Sie zeigt automatisch das Türchen des Tages. Um Mitternacht wechselt sie von selbst zum nächsten Türchen (die Seite prüft alle 30 Sekunden das Datum und lädt sich bei einem neuen Tag neu, auch nach dem Aufwachen aus dem Ruhezustand; in der Vorschau mit `?heute=` gibt es keinen Wechsel). An Wochenenden und in den Ferien bleibt das zuletzt geöffnete Türchen stehen. Vorschau an einem anderen Tag: `…/adventskalender.html?heute=2026-12-03&beteiligung=1:80,2:20,3:45` (Türchen:Anzahl Mitmachende; optional `&ziel=100`; `&lichter=1,2` setzt voll leuchtende Türchen). In der Vorschau wird nichts gespeichert.
- **Handy:** der QR-Code öffnet `…?rolle=tag&tag=N`. Es werden keine Daten gesendet oder gespeichert; nur der Haken „erledigt“ bleibt auf dem Handy.
- **Inhalte:** in `inhalte/adventskalender.json`. Je Türchen: `art` (Aktion, Nur gemeinsam, Quiz, Mitmachen), `titel`, `text`, `dauer`, `spruch` (Muffelwicht), bei „Nur gemeinsam“ `hinweise` (Liste, je Handy ein Hinweis) und `loesung`, beim Quiz `antworten` (die erste Antwort ist die richtige) und `erklaerung`. Die Lösung steht im Klartext in der Datei und ist im Quelltext lesbar.
- **Beteiligung und Helligkeit:** Je mehr Leute bei einem Türchen mitmachen, desto heller leuchtet sein Fenster. Ohne Mitmachende bleibt es dunkel, bei `ziel` Mitmachenden (aktuell 30, zusammen mit `zielIntern` in `inhalte/adventskalender.json`) leuchtet es voll, dazwischen stufenlos (ab 1 Person ein schwacher Schein). Die Stimmung des Muffelwichts hängt an der Summe aller Helligkeiten (24 voll leuchtende Fenster = Höchstwert). Es werden keine Personen erfasst, nur eine Zahl je Türchen; die Handys melden nichts an den Aula-Monitor, die Zahl wird gezählt und eingetragen. Zwei Wege:
  - **Am Aula-Rechner zählen:** die Seite mit `…/stationen/adventskalender.html?zaehler=1` öffnen. In der Tageskarte erscheinen −1, +1, +5 und ein Zahlenfeld; die Fenster ändern sich sofort. Der Wert bleibt nur in diesem Browser (kein Hochladen nötig) und gilt nur für das Türchen des Tages.
  - **Dauerhaft in der Datei:** in `inhalte/adventskalender.json` unter `beteiligung` eintragen, z. B. `"beteiligung": {"1": 37, "2": 80}` (Türchen-Nummer: Anzahl). Werte aus dem Zähler-Modus überschreiben diese Angabe auf dem Aula-Rechner.
  - **Live von den Handys (optional):** In `inhalte/adventskalender.json` unter `live` `projekt` (Firebase-Projekt-ID) und `apiKey` (Web-API-Schlüssel) eintragen. Dann zählt jedes Handy beim ersten „Habe ich gemacht“ (bzw. beim Lösen oder Antworten) eine anonyme Zahl je Türchen hoch (Firestore-Dokument `adventskalender/zaehler`, Felder `t1` bis `t24`), und der Aula-Monitor liest die Zahlen alle 10 Sekunden. Gespeichert wird nur diese Zahl, keine Person, kein Name, keine Kennung; ein Handy zählt je Türchen nur einmal. Bleiben `projekt` und `apiKey` leer, läuft alles wie oben ohne Server. Die Einrichtung (Projekt, Regeln) steht in `Firebase-Zaehler-Einrichtung.md`. Der Monitor zeigt bei jedem Türchen die Zahl der Mitmachenden und die erreichten Prozent von `ziel`.
- **Volles Licht von Hand:** `lichter` ist die Liste der Türchen-Nummern, die unabhängig von der Beteiligung voll leuchten (z. B. `[1, 2, 3]`). Wochenend-Türchen leuchten immer von allein voll.
- **Ferienflieger:** Auf dem Aula-Monitor fliegt alle 20 bis 50 Sekunden ein kleines rotes Flugzeug von links nach rechts: Das Rentier ist der Pilot, der Weihnachtsmann sitzt genervt dahinter. Das Banner wechselt zwischen einem Mutmach-Spruch für die Schüler und dem Countdown („Noch 8 Schultage bis zu den Ferien!“; am letzten Schultag „Heute ist der letzte Schultag vor den Ferien!“, danach „Frohe Ferien und schöne Weihnachten!“). Die Schultage zählt die Seite aus `tuerchen` (ohne Wochenenden, bis `ende`). Die Sprüche stehen in `stationen/adventskalender.html` in `FLUG_SPRUECHE`, die Größe des Flugzeugs steht bei `SC`. Vorschau: `…/adventskalender.html?flugzeug=oft` (häufige Flüge), `?flugzeug=0` schaltet ihn ab, `?ruhig=1` schaltet Weihnachtsmann und Flugzeug ab.
- **Startseite:** Auf `index.html` steht bis zum 23.12. oben eine Info zum Adventskalender (mit Link auf das Türchen des Tages). Abschalten: in `inhalte/adventskalender.json` `"startseite": false` eintragen. Bei Ordner- und Auswahl-Links erscheint sie nicht.
- **Vorschau:** `?heute=2026-11-26` simuliert ein Datum (auch auf dem Handy).

## Deutsch: Furor – das Beziehungsgeflecht (13. Klasse)
`stationen/beziehungsgeflecht.html` mit den Inhalten in `inhalte/deutsch-furor-beziehungsgeflecht.json` (Ordner **Deutsch > 13. Klasse > Furor**, ohne Ergebniscode). Einzelübung in vier Teilen: Figuren zuordnen, Beziehungen bestimmen (jede richtige Antwort zeichnet die Linie im Geflecht), Textbelege mit Seite/Zeile (Reclam-Ausgabe), Schreibaufgaben nach Anforderungsbereichen I–III. „Drucken / als PDF sichern“ am Ende.
- **Erwartungshorizonte:** Direktlink `…/stationen/beziehungsgeflecht.html?set=deutsch-furor-beziehungsgeflecht&lk=1` zeigt bei Teil D die Erwartungen für die Lehrkraft (der Link über `station.html` blendet sie nicht ein).
- **Anpassen:** Figuren (mit Position im Geflecht), Zuordnungen, Beziehungen mit je drei Aussagen (`r` = Index der richtigen), Aufgaben und Erwartungen stehen in der JSON-Datei.
- Die Inhaltsangaben beruhen auf Programmheften zweier Theater, nicht auf dem Reclam-Text; Aussagen und Erwartungen bitte einmal gegen die eigene Ausgabe prüfen.

## Pädagogik/Psychologie: Big-Five-Test (BFI-10)
`stationen/bfi10.html` (Katalog-Id `pp-bfi10`, Ordner **Pädagogik/Psychologie > Persönlichkeit und Testverfahren**, ohne Ergebniscode). Der Kurztest mit 10 Aussagen wird im Browser ausgewertet und zeigt das Profil als waagerechtes Balkenprofil mit Dimensionskarten (kein Netzdiagramm) (Wert 1 bis 5, Beschreibung ohne Wertung). Es wird nichts gespeichert oder gesendet. Am Ende erzeugt die Seite einen 10-stelligen Code aus den eigenen Antworten; mit dem Code einer anderen Person lässt sich ein zweites Profil darüberlegen (Partnervergleich oder Fremdbild).
- **Ohne Zugangscode:** Die Seite lädt `js/gate.js` nicht. Direkter Link: `…/stationen/bfi10.html`. Der Link über die Leiste (`…/station.html?s=pp-bfi10`) ist ebenfalls offen, weil die Id in `js/gate.js` bei `FREIE_KURSE` steht. Die Startseite und der Ordner bleiben hinter dem Code.
- **Auswertung:** Dimension = Mittelwert aus zwei Aussagen; die umgekehrt formulierten Aussagen (1, 3, 4, 5, 7) werden mit 6 minus Antwort umgepolt. Stufen nur beschreibend (bis 2,0 eher niedrig, 2,5 bis 3,5 mittel, ab 4,0 eher hoch), es gibt keine Normwerte.
- **Anpassen:** Aussagen, Zuordnung zu den Dimensionen und Beschreibungen stehen oben im Skript (`ITEMS`, `DIM`).

## Pädagogik/Psychologie: Barnum-Einstieg „Dein persönliches Profil“
`stationen/barnum.html` (Katalog-Id `pp-barnum`, derselbe Ordner wie der BFI-10, ohne Ergebniscode). Einstieg zu den Testverfahren: Die Schüler geben Vorname und Geburtsmonat an, beantworten vier Kurzfragen (ohne Wirkung) und bekommen nach einer kurzen „Auswertung“ ein „persönliches Profil“, das für alle gleich ist (nur der Vorname wird eingesetzt). Sie bewerten es von 1 bis 10. Danach erscheint die Schaltfläche „Auflösung anzeigen“ mit Erklärung des Barnum-Effekts und Bezug zur Validität. Nichts wird gespeichert oder gesendet.
- **Ohne Zugangscode:** wie der BFI-10 (kein `js/gate.js` in der Datei, Id `pp-barnum` in `FREIE_KURSE`). Für die Schüler den direkten Link `…/stationen/barnum.html` geben, denn der Link über `station.html` zeigt den Titel in der Leiste.
- **Titel bewusst neutral**, damit der Effekt nicht verraten wird. Die Beschreibung im Katalog (nur auf der Startseite hinter dem Code sichtbar) nennt den Hintergrund.
- **Anpassen:** Profiltext (`PROFIL`) und Kurzfragen (`FRAGEN`) stehen oben im Skript.
