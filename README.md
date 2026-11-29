# SprachKompass BW – Durchgängige Sprachbildung, Grammatik & Aufsatztrainer

Interaktives Lern-, Nachschlage- und Arbeitsblatt-System für berufliche Schulzentren in Baden-Württemberg (**VABO**, **AVDual / HSA**, **2BFS / Mittlere Reife**, **Berufliches Gymnasium – SGG / EG**).

## Highlights & Didaktisches Konzept

1. **Vier neutrale Niveaustufen (Stufe 1: Basis bis Stufe 4: Experte)**:
   - Schülerinnen und Schüler können ohne Stigma auf jeder Stufe Grundlagen wiederholen oder vertiefen.
   - Im **Lehrermodus** lassen sich alle Erklärungen, Prüfungsformate und Aufgaben direkt nach Bildungsgang (**VABO**, **AVDual**, **2BFS**, **BG**) filtern.
2. **Zwei praxisnahe Fachkontexte für durchgängige Sprachbildung**:
   - **Alltag, Schule & Berufsorientierung**
   - **Gesundheit, Pflege, Ernährung & Soziales** (Hauswirtschaft, Pflege, Ernährungslehre, Sozialpädagogik)
3. **Alle 10 Kernmodule in 3 Säulen (alphanumerischer Modulkatalog A1–C1)**:
   - **Säule A – Grammatik & Satzbau**: Wortarten & Proben (`A1`), Satzglieder & die 4 Satzproben (`A2`), Flexionen (`A3`), Topologisches Feldermodell inkl. interaktivem 5-Felder-Labor (`A4`), Satzbau/Satzgefüge & Kommasetzung (`A5`).
   - **Säule B – Durchgängige Sprachbildung**: Prä- & Suffixe / Wortbildung (`B1`), Alltags- vs. Bildungssprache (`B2`), Konnektoren & Textkohärenz (`B3`), Operatoren-Kompass (AFB I–III) & Lesestrategien (`B4`).
   - **Säule C – Statischer Aufsatztrainer (`C1`)**: 9 Prüfungs- und Textformate von der Krankmeldung und Vorgangsbeschreibung (VABO) über Unfall-/Pflegebericht, Bewerbung und Stellungnahme (AVDual) bis zu Sachtextanalyse, Textbeschreibung (2BFS), literarischer Interpretation/Werkvergleich und Materialgestütztem Schreiben (BG/Abitur) – jeweils mit Prüfungs-Steckbrief, Grundregeln, Bauplan-Tabellen, Stil-Gegenüberstellungen (*Schwach vs. Stark*) und abhakbaren Checklisten.
4. **Lehrer-Werkzeuge**:
   - **Druck- & PDF-Arbeitsblatt-Generator**: Beliebige Erklärungen und Aufgaben (mit oder ohne separates Lösungsblatt) als DIN-A4-Arbeitsblatt drucken oder als PDF speichern.
   - **Baustein-Kopierer**: Jede Erklärung, Tabelle, Checkliste oder Aufgabe mit einem Klick als Text/Markdown für Word, Moodle oder IServ in die Zwischenablage kopieren.
   - **Tafel- / Beamer-Modus**: Vergrößerte Darstellung für das Smartboard im Unterricht inkl. Ein-Klick-Lösungsanzeige.
5. **100 % Datenschutz & Zero-Build**:
   - Keine LLM-/KI-Anbindung, keine externen Server-Abhängigkeiten.
   - Läuft direkt per Doppelklick auf `index.html`, über **GitHub Pages** oder auf jedem Schulserver.
   - Fortschritt und Checklisten werden lokal im Browser (`LocalStorage`) gespeichert und können als `.json`-Datei exportiert/importiert werden.

## Projektstruktur

- `index.html` – Hauptanwendung (direkt im Browser ausführbar)
- `css/styles.css` – Design-System, Tafelmodus & `@media print`-Layout für Arbeitsblätter
- `data/meta.js` – Niveaustufen (1–4), Bildungsgänge (VABO, AVDual, 2BFS, BG) & Modulkatalog (`00`, `A1`–`A5`, `B1`–`B4`, `C1`)
- `data/grammatik.js` – Wortarten, Satzglieder & Flexionen
- `data/feldermodell_satzbau.js` – Topologisches Feldermodell & Satzbau/Komma
- `data/sprachbildung.js` – Prä-/Suffixe, Bildungssprache, Konnektoren & Operatoren
- `data/aufsatztrainer.js` – Statischer Aufsatztrainer mit allen BW-Textarten, Stil-Vergleichen & Checklisten
- `js/app.js` – Interaktive Übungs-Engines, Filterlogik & LocalStorage-Verwaltung
- `js/teacher.js` – Arbeitsblatt-/PDF-Generator & Text-/Markdown-Export
