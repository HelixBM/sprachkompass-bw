/* ==========================================================================
   SprachKompass BW – Säule 3: Statischer Aufsatztrainer (Baden-Württemberg)
   Grundregeln, Prüfungsanforderungen, Baupläne, Stil-Gegenüberstellungen
   und Checklisten für VABO, AVDual (HSA), 2BFS (Mittlere Reife) und BG (Abitur)
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

window.SK_DATA.modules.aufsatztrainer = {
  id: "aufsatztrainer",
  title: "Aufsatztrainer & Prüfungsformate (Baden-Württemberg)",
  kicker: "Säule 3 • Textarten, Grundregeln, Stil-Vergleiche & Checklisten",
  description: "Statisches Nachschlage- und Trainingsmodul für alle relevanten Aufsatz- und Prüfungsformate am beruflichen Schulzentrum in Baden-Württemberg – abgestimmt auf VABO, AVDual (Hauptschulabschluss), 2BFS (Mittlerer Bildungsabschluss) und das Berufliche Gymnasium (SGG / EG).",

  genres: [
    /* ======================================================================
       1. VABO (Stufe 1)
       ====================================================================== */
    {
      id: "vabo-nachricht",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      badgeTrack: "VABO • Sprachstand A2/B1",
      title: "1. Offizielle E-Mail, Krankmeldung & Formular / Lebenslauf",
      examRelevance: "VABO-Sprachstandserhebung & Berufsorientierung: Alltags- und Berufskorrespondenz fehlerfrei und höflich verfassen.",
      profile: {
        tempus: "Präsens (Gegenwart); für Vergangenes: Perfekt („Ich habe gestern Fieber bekommen“)",
        stil: "Höflich, sachlich, Sie-Form (Anrede mit Großschreibung: „Sie“, „Ihnen“, „Ihr“)",
        umfang: "Kurze, vollständige Sätze mit Betreffzeile, Anrede, Hauptteil und Grußformel"
      },
      rules: [
        "Betreffzeile nie vergessen: Kurz und ohne Punkt nennen, worum es geht (z. B. „Krankmeldung Samira Al-Mansoor, Klasse VABO 1“).",
        "Höfliche Anrede mit Komma am Ende („Sehr geehrte Frau Müller,“) – danach beginnt der erste Satz im Text klein!",
        "Alle wichtigen W-Fragen beantworten: Wer fehlt? Seit wann / wie lange? Warum / Arzttermin? Wann kommt die Bescheinigung?",
        "Höfliche Grußformel am Ende ohne Satzzeichen („Mit freundlichen Grüßen“) und darunter Vor- und Nachname."
      ],
      structureTable: {
        headers: ["Bauteil", "Anforderung & Funktion", "Formulierungshilfen / Textbausteine"],
        rows: [
          ["Betreffzeile", "Stichwortartig ohne Punkt", "Krankmeldung [Vorname Nachname], Klasse [X] / Anfrage wegen eines Praktikumsplatzes"],
          ["Anrede", "Förmliche Anrede + Komma", "Sehr geehrte Frau [Name], / Sehr geehrter Herr [Name], / Sehr geehrtes Praxisteam,"],
          ["Einleitung & Grund", "Direkt das Anliegen nennen (erster Buchstabe klein nach dem Anrede-Komma!)", "leider kann ich heute, am [Datum], nicht am Unterricht / am Praktikum teilnehmen, weil ich starkes Fieber habe."],
          ["Weiteres Vorgehen", "Arztbesuch / Nachholen des Stoffs ankündigen", "Ich habe heute um 10:30 Uhr einen Termin beim Hausarzt. Die ärztliche Bescheinigung reiche ich umgehend nach."],
          ["Schluss & Gruß", "Dank / Bitte + Grußformel + voller Name", "Ich bitte um Ihr Verständnis. Mit freundlichen Grüßen [Vorname Nachname]"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Krankmeldung an Lehrkraft oder Praktikumsbetrieb",
          weak: "Hallo Frau Schmidt, ich komme heute nicht in Schule weil bin krank. Bis morgen! Ali",
          strong: "Sehr geehrte Frau Schmidt,\nleider kann ich heute, am 12. November, nicht zum Unterricht kommen, da ich erkältet bin und Fieber habe. Die Entschuldigung bringe ich morgen mit.\nMit freundlichen Grüßen\nAli Yilmaz",
          reason: "In offiziellen Nachrichten an Lehrkräfte oder Betriebe nutzt man die Sie-Form, eine klare Betreffzeile, vollständige Nebensätze („da ich erkältet bin“) und eine förmliche Grußformel."
        }
      ],
      checklist: [
        "Steht oben eine aussagekräftige Betreffzeile (ohne Punkt)?",
        "Ist die Anrede höflich formuliert („Sehr geehrte/r ...“) und steht dahinter ein Komma?",
        "Ist das erste Wort nach der Anrede kleingeschrieben (sofern es kein Nomen ist)?",
        "Sind die Höflichkeitspronomen „Sie“, „Ihnen“ und „Ihr“ durchgehend großgeschrieben?",
        "Steht am Ende „Mit freundlichen Grüßen“ (ohne Komma/Punkt) mit Vor- und Nachnamen?"
      ]
    },

    {
      id: "vabo-vorgang",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "pflege",
      badgeTrack: "VABO & AVDual • Praxis & Fachunterricht",
      title: "2. Vorgangs- und Ablaufbeschreibung (Hygiene, Küche, Pflegepraxis)",
      examRelevance: "VABO & AVDual (Praxisunterricht Ernährung, Hauswirtschaft, Pflege): Einen Arbeitsablauf so genau beschreiben, dass ihn jede Person fehlerfrei nachmachen kann.",
      profile: {
        tempus: "Präsens (Gegenwart) – da der Ablauf allgemeingültig und jederzeit wiederholbar ist!",
        stil: "Sachlich, präzise, unpersönlich („man“, „wird + Partizip II“) oder anleitend, chronologische Reihenfolge",
        umfang: "Überschrift, Material-/Zutatenliste, Hauptteil in zeitlicher Reihenfolge, Kontroll-/Abschlusssatz"
      },
      rules: [
        "Vorbereitung vorab nennen: Welche Materialien, Werkzeuge, Schutzkleidung oder Zutaten werden benötigt?",
        "Strikte zeitliche Reihenfolge (Chronologie) einhalten: Jeder Schritt baut auf dem vorherigen auf.",
        "Abwechslungsreiche Satzanfänge (Zeit-Konnektoren) nutzen: „Zuerst“, „Danach“, „Anschließend“, „Nun“, „Daraufhin“, „Zum Schluss“.",
        "Genaue Fachverben verwenden statt „machen/tun“ (z. B. „desinfizieren, verreiben, abwiegen, schälen, zerkleinern, erhitzen“)."
      ],
      structureTable: {
        headers: ["Abschnitt", "Inhalt & Merkmale", "Formulierungshilfen / Redemittel"],
        rows: [
          ["1. Überschrift & Ziel", "Nennt den genauen Vorgang", "Vorgangsbeschreibung: Hygienische Händedesinfektion / Zubereitung eines frischen Obstsalats"],
          ["2. Benötigtes Material", "Vollständige Auflistung aller Hilfsmittel/Zutaten", "Für diesen Arbeitsvorgang benötigt man: ... / Vor Beginn legt man folgende Materialien bereit: ..."],
          ["3. Vorbereitung", "Hygiene & Sicherheit vor dem Start", "Zuerst legt man Schmuck und Uhren ab und bindet lange Haare zusammen."],
          ["4. Hauptteil (Schritte)", "Schritt-für-Schritt-Erklärung im Präsens", "Im ersten Schritt gibt man ... / Anschließend wird ... für 30 Sekunden ... / Dabei muss man darauf achten, dass ..."],
          ["5. Abschluss & Kontrolle", "Aufräumen, Ergebnis prüfen", "Abschließend kontrolliert man das Ergebnis und räumt den Arbeitsplatz sauber auf."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Abwechslungsreiche Satzanfänge und Fachverben (Beispiel Lehrküche / Hygiene)",
          weak: "Dann macht man die Kartoffeln sauber. Dann tut man sie schälen. Dann macht man sie in kleine Stücke und tut sie in den Topf rein.",
          strong: "Zuerst wäscht man die Kartoffeln gründlich unter fließendem Wasser ab. Anschließend werden sie mit einem Sparschäler geschält, in gleichmäßige Würfel geschnitten und in den Kochtopf gegeben.",
          reason: "Statt der ständigen Wiederholung von „Dann macht/tut man“ sorgen temporale Adverbien („Zuerst“, „Anschließend“), Passivformen („werden geschält“) und präzise Fachverben für einen klaren Fachtext."
        }
      ],
      checklist: [
        "Sind zu Beginn alle benötigten Materialien oder Zutaten vollständig aufgelistet?",
        "Ist der gesamte Text im Präsens (Gegenwart) geschrieben?",
        "Stimmt die zeitliche Reihenfolge der Arbeitsschritte ohne Gedankensprünge?",
        "Wurden unterschiedliche Satzanfänge (Zuerst, Danach, Anschließend, Abschließend) statt „Und dann“ verwendet?",
        "Wurden präzise Fachverben statt „machen“ oder „tun“ eingesetzt?"
      ]
    },

    /* ======================================================================
       2. AVDual / Hauptschulabschluss BW (Stufe 2)
       ====================================================================== */
    {
      id: "avdual-bericht",
      level: 2,
      tracks: ["AVDual", "VABO"],
      context: "pflege",
      badgeTrack: "AVDual • Hauptschulabschluss BW",
      title: "3. Sachlicher Bericht (Unfallbericht, Praktikumsbericht, Pflegebericht)",
      examRelevance: "Zentrales Prüfungs- und Berufsformat im AVDual / HSA: Wahrheitsgemäße, knappe und streng sachliche Information über ein vergangenes Ereignis.",
      profile: {
        tempus: "Präteritum (1. Vergangenheit: „stürzte, informierte, wurde versorgt“); für Vorzeitigkeit: Plusquamperfekt („Nachdem er ausgerutscht war...“)",
        stil: "Streng sachlich, objektiv, keine Gefühle, keine Vermutungen, keine wörtliche Rede, oft Vorgangspassiv",
        umfang: "Alle 6 W-Fragen (Wer? Wann? Wo? Was? Wie? Warum?) + Welche Folgen?"
      },
      rules: [
        "Einleitungssatz (Lead-Satz): Beantwortet sofort die vier Grundfragen Wer? Wann? Wo? Was ist im Kern passiert?",
        "Hauptteil: Schildert den genauen Hergang (Wie?) und die Ursache (Warum?) in streng chronologischer Reihenfolge.",
        "Zeitform Präteritum durchhalten! Was noch früher geschah (Vorgeschichte), steht im Plusquamperfekt.",
        "Schluss: Nennt die Folgen (Verletzungen, Sachschaden, eingeleitete Maßnahmen wie Erste Hilfe / Arztbenachrichtigung).",
        "Verboten im Sachbericht: Ausschmückungen („plötzlich, zum Glück, schrecklich“), direkte Rede und unbelegte Spekulationen."
      ],
      structureTable: {
        headers: ["Bauteil", "Beantwortete W-Fragen", "Formulierungshilfen (Präteritum & Sachstil)"],
        rows: [
          ["Einleitung", "Wann? Wo? Wer? Was? (Überblick)", "Am [Datum] ereignete sich gegen [Uhrzeit] Uhr in [Ort, z. B. der Lehrküche / auf Station 2] ein Unfall, bei dem [Person] verletzt wurde."],
          ["Hauptteil 1: Vorgeschichte", "Was war unmittelbar zuvor geschehen? (Plusquamperfekt!)", "Nachdem auf dem Fliesenboden Wasser ausgelaufen war, hatte man zunächst vergessen, die Stelle abzusichern."],
          ["Hauptteil 2: Unfallhergang", "Wie genau und warum lief das Ereignis ab? (Präteritum)", "Als [Person] den Raum betrat, rutschte sie auf dem nassen Boden aus und stürzte auf das rechte Handgelenk."],
          ["Schluss: Folgen & Maßnahmen", "Welche Folgen hatte der Vorfall? Was wurde unternommen?", "Die anwesende Fachkraft leistete sofort Erste Hilfe, kühlte das Handgelenk und verständigte den Rettungsdienst."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Erzählung (subjektiv) vs. Unfall-/Pflegebericht (objektiv im Präteritum)",
          weak: "Gestern ist etwas total Schreckliches passiert! Frau Meier lief durch den Flur und auf einmal lag sie am Boden und schrie: „Au, mein Bein tut so weh!“ Wir hatten alle voll den Schock.",
          strong: "Am 18. November stürzte die Bewohnerin Frau Meier gegen 09:15 Uhr auf dem Stationsflur. Da sie beim Gehen das Gleichgewicht verlor, fiel sie auf die linke Hüfte und klagte anschließend über starke Schmerzen. Die Pflegefachkraft verständigte umgehend den Stationsarzt.",
          reason: "Der Bericht verzichtet auf Ausrufe, Gefühle („total Schreckliches“, „voll den Schock“) und wörtliche Rede. Er nutzt das Präteritum und gibt Schmerzäußerungen sachlich wieder („klagte über starke Schmerzen“)."
        }
      ],
      checklist: [
        "Beantwortet die Einleitung sofort Wann, Wo, Wer und Was?",
        "Ist der gesamte Bericht im Präteritum (und Vorzeitiges im Plusquamperfekt) verfasst?",
        "Stimmt die zeitliche Reihenfolge der Ereignisse (Chronologie)?",
        "Wurden alle Gefühlsausdrücke („zum Glück“, „schrecklich“, „plötzlich“) und wörtliche Rede gestrichen?",
        "Sind am Schluss die Folgen und die eingeleiteten Maßnahmen klar benannt?"
      ]
    },

    {
      id: "avdual-bewerbung",
      level: 2,
      tracks: ["AVDual", "VABO", "2BFS"],
      context: "alltag",
      badgeTrack: "AVDual & 2BFS • Berufsorientierung",
      title: "4. Bewerbungsanschreiben (Ausbildung / Praktikum in Pflege, Ernährung, Soziales)",
      examRelevance: "Prüfungs- und Praxisformat in AVDual, VABO und 2BFS: Sich überzeugend, normgerecht (DIN 5008) und fehlerfrei um einen Ausbildungs- oder Praktikumsplatz bewerben.",
      profile: {
        tempus: "Präsens (für aktuelle Stärken/Schule) & Perfekt/Präteritum (für bisherige Praktika und Erfahrungen)",
        stil: "Höflich, selbstbewusst, konkret begründend, fehlerfreie Rechtschreibung und Kommasetzung",
        umfang: "Maximal 1 DIN-A4-Seite (Absender, Empfänger, Ort/Datum, Betreff, Anrede, 4 Absätze, Gruß, Anlagen)"
      },
      rules: [
        "Kein Standard-Satz „Hiermit bewerbe ich mich...“ – starte direkt mit deiner Motivation oder einem Bezug zum Betrieb / zu deinem Praktikum!",
        "Jede behauptete Stärke MUSS mit einem konkreten Beispiel aus Schule, Praktikum, Ehrenamt oder Alltag belegt werden!",
        "Stelle den Bezug zum Berufsfeld (z. B. Pflegefachmann/-frau, Erzieher/in, Hauswirtschafter/in) und genau diesem Betrieb her.",
        "Schließe mit einem aktiven Satz zum Vorstellungsgespräch oder Probearbeitstag (ohne Konjunktiv „würde mich freuen“ → besser: „Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.“)."
      ],
      structureTable: {
        headers: ["Absatz im Anschreiben", "Inhaltliche Leitfrage", "Starke Formulierungshilfen"],
        rows: [
          ["Betreffzeile", "Worum bewirbst du dich genau?", "Bewerbung um einen Ausbildungsplatz zur Pflegefachfrau ab September 2027 (Kennziffer ...)"],
          ["1. Einleitung (Motivation)", "Warum dieser Beruf und diese Einrichtung?", "Bei meinem zweiwöchigen Praktikum in Ihrem Seniorenzentrum habe ich erfahren, wie erfüllend die tägliche Unterstützung pflegebedürftiger Menschen ist. Daher bewerbe ich mich bei Ihnen um..."],
          ["2. Schule & Praxis-Erfahrung", "Was bringst du aus Schule und Praktika mit?", "Aktuell besuche ich die [Bildungsgang] an der [Schulname]. Im Fachunterricht Gesundheit und Ernährung sowie im Praxisprojekt konnte ich bereits fundierte Kenntnisse in ... erwerben."],
          ["3. Persönliche Stärken + Beleg", "Welche Stärken zeichnen dich aus (mit Beweis!)?", "Teamfähigkeit und Geduld stellte ich während meines Praktikums in der Kita unter Beweis, als ich Kleingruppen beim Mittagessen und Spielen eigenverantwortlich begleitete."],
          ["4. Schluss & Gesprächswunsch", "Einladung & Probearbeiten anbieten", "Gerne überzeuge ich Sie bei einem persönlichen Vorstellungsgespräch oder einem Probearbeitstag von meiner Motivation. Über Ihre Einladung freue ich mich."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Stärken nennen: Bloße Behauptung vs. Beleg durch Praxisbeispiel",
          weak: "Ich bin teamfähig, pünktlich, zuverlässig und kann gut mit Menschen umgehen. Außerdem koche ich gern.",
          strong: "Im hauswirtschaftlichen Praxisunterricht arbeite ich zuverlässig im Team und achte auch unter Zeitdruck auf genaue Hygiene- und Arbeitsabläufe. Meine Freude an einer gesunden Speisenzubereitung möchte ich nun in Ihrer Einrichtung einbringen.",
          reason: "Personaler glauben Eigenschaften erst, wenn sie an einer konkreten Handlung aus Schule, Praktikum oder Alltag veranschaulicht werden."
        }
      ],
      checklist: [
        "Sind Absender, Empfängeradresse, aktuelles Datum (rechtsbündig) und Betreffzeile vollständig?",
        "Wird ein konkreter Ansprechpartner in der Anrede genannt (statt nur „Sehr geehrte Damen und Herren“)?",
        "Wird deutlich, warum du genau diesen Beruf und genau diesen Betrieb gewählt hast?",
        "Sind deine Stärken mit konkreten Beispielen aus Unterricht oder Praktikum belegt?",
        "Steht am Schluss der Hinweis „Anlagen“ (Lebenslauf, Zeugnis, Praktikumsbescheinigung)?"
      ]
    },

    {
      id: "avdual-stellungnahme",
      level: 2,
      tracks: ["AVDual", "2BFS"],
      context: "all",
      badgeTrack: "AVDual (HSA) & 2BFS • Argumentieren",
      title: "5. Begründete Stellungnahme & Leserbrief (B-B-B-Formel)",
      examRelevance: "Pflichtformat in der Hauptschulabschlussprüfung (AVDual) und Vorstufe zur Erörterung (2BFS): Zu einer Streitfrage eine klare eigene Position beziehen und diese mit nachvollziehbaren Argumenten stützen.",
      profile: {
        tempus: "Präsens (Gegenwart)",
        stil: "Sachlich-überzeugend, logisch verknüpft (weil, da, deshalb, außerdem, ein wichtiges Argument ist...)",
        umfang: "Einleitung (Thema + Streitfrage), Hauptteil (2–3 entfaltete Argumente nach der B-B-B-Formel), Schluss (Fazit/Vorschlag)"
      },
      rules: [
        "Jedes vollständige Argument besteht aus 3 Bausteinen (B-B-B-Regel):\n1. Behauptung (These)\n2. Begründung (Warum ist das so? → weil, da, denn)\n3. Beispiel / Beleg (Wo zeigt sich das konkret im Alltag, in der Schule oder im Beruf?)",
        "Ordne deine Argumente vom schwächeren zum stärksten Argument (Steigerungsprinzip: das überzeugendste Argument steht am Ende des Hauptteils!).",
        "Bleibe immer sachlich und respektvoll – Beschimpfungen oder bloßes „Das ist halt blöd“ zählen nicht als Argument."
      ],
      structureTable: {
        headers: ["Bauteil", "Aufgabe im Text", "Formulierungshilfen / Satzstarter"],
        rows: [
          ["Einleitung", "Anlass + Streitfrage vorstellen", "Aktuell wird an unserer Schule intensiv darüber diskutiert, ob ... / Die Frage, ob ..., betrifft alle Schülerinnen und Schüler direkt."],
          ["Argument 1 (B-B-B)", "Erstes Argument mit Begründung + Beispiel", "Zunächst spricht für/gegen diesen Vorschlag, dass ... (Behauptung). Dies liegt daran, dass ... (Begründung). So zeigt sich im Schulalltag beispielsweise, dass ... (Beispiel)."],
          ["Argument 2 & 3 (Steigerung)", "Wichtigstes Argument zum Schluss des Hauptteils", "Darüber hinaus muss bedacht werden, dass ... / Das gewichtigste Argument ist jedoch, dass ..."],
          ["Schluss (Fazit & Ausblick)", "Eigenes Gesamturteil + Kompromiss- oder Lösungsvorschlag", "Zusammenfassend bin ich der Überzeugung, dass ... Sinnvoll wäre es daher, wenn ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Unvollständige Meinung vs. vollständiges B-B-B-Argument (Thema: Gesundes Schulfrühstück)",
          weak: "Ich bin dafür, dass es in der Cafeteria weniger Energydrinks gibt, weil die ungesund sind und schlecht für Schüler.",
          strong: "Ein zentrales Argument gegen den Verkauf von Energydrinks an Schulen ist der Gesundheitsschutz der Jugendlichen (Behauptung). Aufgrund des extrem hohen Koffein- und Zuckergehalts führen diese Getränke zu Herzrasen, Schlafstörungen und einem raschen Leistungsabfall im Unterricht (Begründung). Erst kürzlich berichteten Lehrkräfte unserer Schule, dass Schüler nach dem Konsum im Morgenunterricht unter starken Konzentrationsproblemen litten (Beispiel).",
          reason: "Erst durch die Kombination aus klarer Behauptung, fachlicher Begründung (Koffein/Zucker → Leistungsabfall) und konkretem Praxisbeispiel entsteht ein vollwertiges Prüfungsargument."
        }
      ],
      checklist: [
        "Wird in der Einleitung die Streitfrage klar benannt?",
        "Enthält jedes Argument im Hauptteil alle drei Teile: Behauptung + Begründung + konkretes Beispiel (B-B-B)?",
        "Sind die Argumente nach ihrer Wichtigkeit geordnet (das stärkste Argument zuletzt)?",
        "Werden abwechslungsreiche Konnektoren (zunächst, darüber hinaus, zudem, folglich) genutzt?",
        "Rundet der Schluss den Text mit einem klaren Gesamturteil oder Lösungsvorschlag ab?"
      ]
    },

    /* ======================================================================
       3. 2BFS / Mittlere Reife BW (Stufe 3)
       ====================================================================== */
    {
      id: "2bfs-sachtextanalyse",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      badgeTrack: "2BFS • Mittlerer Bildungsabschluss BW",
      title: "6. Sachtextanalyse mit anschließender / textgebundener Erörterung",
      examRelevance: "Zentrales Abschlussprüfungsformat der zweijährigen Berufsfachschule (2BFS) in Baden-Württemberg sowie Grundlage für das BG: Einen Sachtext strukturiert zusammenfassen, sprachlich-argumentativ untersuchen und anschließend kritisch erörtern.",
      profile: {
        tempus: "Präsens (Gegenwart); für die Wiedergabe von Autorenaussagen: Indirekte Rede im Konjunktiv I („Der Autor betont, es sei...“)",
        stil: "Analytisch-distanziert im Analyseteil (keine eigene Meinung!); sachlich-abwägend im Erörterungsteil",
        umfang: "1. Einleitung (TATTE-Basissatz), 2. Strukturierte Inhaltswiedergabe, 3. Analyse von Argumentation & Sprache, 4. Erörterung (Pro/Contra), 5. Fazit"
      },
      rules: [
        "Einleitung mit TATTE-Formel: Titel, Autor, Textsorte (z. B. Kommentar, Fachartikel), Thema, Erscheinungsjahr/-ort + kurze Benennung der Hauptthese des Autors.",
        "Strikte Trennung von Analyse und eigener Meinung: Im Analyseteil gibst du neutral im Präsens und Konjunktiv I wieder, WAS der Autor sagt und WIE er den Leser überzeugt.",
        "Sprach- und Argumentationsanalyse im Dreischritt: 1. Gestaltungsmittel / Argumenttyp benennen → 2. Mit Zitat und Zeilenangabe belegen → 3. Wirkung/Funktion für die Leserlenkung erklären!",
        "Im anschließenden Erörterungsteil knüpfst du an die Thesen des Textes an, prüfst deren Tragfähigkeit und ergänzt eigene Pro- und Contra-Argumente."
      ],
      structureTable: {
        headers: ["Prüfungsteil", "Was wird verlangt?", "Formulierungshilfen für die Prüfung"],
        rows: [
          ["1. Einleitung (TATTE)", "Basisdaten + Thema + Intention des Autors", "In dem [Textsorte] „[Titel]“, verfasst von [Autor] und erschienen am [Datum] in [Medium], setzt sich der Verfasser kritisch mit der Frage auseinander, ob ... Ziel des Textes ist es, ..."],
          ["2. Inhaltsangabe & Gedankengang", "Sinnabschnitte und Hauptthese in eigenen Worten + Konjunktiv I", "Zu Beginn (Z. 1–15) stellt die Autorin dar, dass ... Anschließend (Z. 16–38) begründet sie ihre These, indem sie ... Abschließend fordert sie, man müsse ... (vgl. Z. 40 ff.)."],
          ["3. Sprach- & Argumentationsanalyse", "Fakten-/Autoritäts-/Erfahrungsargumente & Stilmittel (Metapher, Anapher, rhetorische Frage) auf Wirkung prüfen", "Um ihre Forderung zu untermauern, zieht die Autorin ein Faktenargument heran (vgl. Z. 19). Zudem nutzt sie die Metapher „...“ (Z. 24), wodurch beim Leser ... hervorgerufen wird."],
          ["4. Anschließende Erörterung", "Kritische Auseinandersetzung mit der Autorposition + eigene Pro-/Contra-Argumente", "Der These des Autors, dass ..., ist insofern zuzustimmen, als ... Allerdings lässt der Text unberücksichtigt, dass ... Demgegenüber steht das gewichtige Argument, dass ..."],
          ["5. Schluss / Fazit", "Abgewogenes Gesamturteil & Ausblick", "Wägt man die Argumente des Textes und die weiterführenden Aspekte gegeneinander ab, so zeigt sich, dass ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Sprachanalyse: Bloßes Aufzählen von Stilmitteln vs. Funktions-Dreischritt",
          weak: "In Zeile 12 ist eine rhetorische Frage („Wollt ihr wirklich so leben?“) und in Zeile 18 benutzt der Autor eine Metapher. Er schreibt auch viele lange Sätze.",
          strong: "Mit der direkt an die Leserschaft gerichteten rhetorischen Frage „Wollt ihr wirklich so leben?“ (Z. 12) durchbricht der Autor die sachliche Distanz und zwingt die Rezipienten zur kritischen Selbstreflexion.",
          reason: "In der Prüfung gibt es Punkte nicht für das bloße Finden eines Stilmittels, sondern erst für die Verknüpfung von Mittel + Zitatbeleg + konkreter Funktion im Text."
        }
      ],
      checklist: [
        "Enthält die Einleitung alle TATTE-Angaben (Titel, Autor, Textsorte, Thema, Erscheinungsdatum) sowie die Hauptthese?",
        "Ist die Inhaltswiedergabe in eigenen Worten, nach Sinnabschnitten geordnet und im Konjunktiv I verfasst?",
        "Werden bei der Sprach- und Argumentationsanalyse alle Befunde mit Zitat und Zeilenangabe (Z. ...) belegt und auf ihre Wirkung gedeutet?",
        "Ist der Analyseteil frei von deiner persönlichen Meinung?",
        "Wird im Erörterungsteil differenziert mit Pro- und Contra-Argumenten (B-B-B-Struktur) argumentiert?"
      ]
    },

    {
      id: "2bfs-textbeschreibung",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      badgeTrack: "2BFS • Mittlerer Bildungsabschluss BW",
      title: "7. Textbeschreibung Lyrik & Kurzprosa (sowie Aufgaben zur Ganzschrift)",
      examRelevance: "Abschlussprüfungsformat der 2BFS in Baden-Württemberg: Eine Kurzgeschichte, Parabel oder ein Gedicht inhaltlich, formal und sprachlich untersuchen und deuten.",
      profile: {
        tempus: "Präsens (Gegenwart)",
        stil: "Sachlich-interpretierend, präzise Fachbegriffe (Erzählperspektive, Wendepunkt, Leitmotiv / lyrisches Ich, Strophe, Vers, Reimschema, Metrum)",
        umfang: "Einleitung (Basissatz + Deutungshypothese), Inhaltskern, Aufbau/Form, Figuren/Beziehungen & Sprache, Gesamtdeutung"
      },
      rules: [
        "Form und Inhalt nie isoliert abhandeln: Erkläre bei jedem formalen oder sprachlichen Merkmal sofort, wie es den Inhalt unterstützt!",
        "Bei Kurzprosa (Kurzgeschichte): Achte auf den unmittelbaren Einstieg, Alltagssprache, Zeitraffung/Zeitdehnung, Erzählperspektive (personal, auktorial, Ich-Erzähler), Leitmotive/Symbole und den offenen Schluss.",
        "Bei Lyrik (Gedicht): Unterscheide strikt zwischen dem Autor und dem „lyrischen Ich“! Untersuche Strophen-/Versbau, Reimschema (Paarreim aabb, Kreuzreim abab, umarmender Reim abba), Rhythmus und sprachliche Bilder.",
        "Bei der Charakterisierung (Ganzschrift): Beschreibe äußere Merkmale, soziale Lage, Verhalten, Beziehungen und Figurenentwicklung – belegt durch Textstellen!"
      ],
      structureTable: {
        headers: ["Untersuchungsschritt", "Schwerpunkt bei Kurzprosa / Ganzschrift", "Schwerpunkt bei Lyrik (Gedicht)"],
        rows: [
          ["1. Einleitung & Deutungshypothese", "Titel, Autor, Textsorte (Kurzgeschichte), Erscheinungsjahr, zentrales Thema (z. B. gestörte Kommunikation)", "Titel, Autor, Gedichtform/Epoche, Erscheinungsjahr, Grundstimmung und zentrales Motiv"],
          ["2. Inhalt & Aufbau", "Knappe Zusammenfassung der Handlung nach Sinnabschnitten; Wendepunkt markieren", "Inhalt und Atmosphäre Strophe für Strophe; Entwicklung des lyrischen Ichs nachzeichnen"],
          ["3. Formale & erzählerische Gestaltung", "Erzählperspektive, innerer Monolog / erlebte Rede, Zeitgestaltung, offener Anfang/Schluss", "Anzahl der Strophen und Verse, Reimschema, Metrum (Jambus, Trochäus), Enjambements (Zeilensprünge)"],
          ["4. Sprachliche Gestaltung & Deutung", "Wortwahl, Satzbau (Parataxe/Hypotaxe), Symbole, Metaphern, Kommunikation zwischen den Figuren", "Bildsprache (Metapher, Personifikation, Symbol), Klangfiguren, Kontraste und ihre Deutung"],
          ["5. Schluss & Gesamtwürdigung", "Rückbezug zur Deutungshypothese, Aussageabsicht des Textes, ggf. Aktualitätsbezug", "Zusammenführung von Form und Inhalt, zentrale Botschaft des Gedichts"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Gedichtbeschreibung: Autor vs. lyrisches Ich & Form-Inhalt-Verknüpfung",
          weak: "Der Autor ist in dem Gedicht sehr traurig. Das Gedicht hat 3 Strophen mit je 4 Versen und einen Kreuzreim (abab). Außerdem gibt es viele Personifikationen.",
          strong: "Das lyrische Ich bringt in den drei vierzeiligen Strophen ein Gefühl tiefer Einsamkeit zum Ausdruck. Während der regelmäßige Kreuzreim (abab) äußere Ordnung andeutet, spiegelt die Personifikation der „schweigenden Wände“ (V. 6) die innere Isolation des Sprechers wider.",
          reason: "Das „lyrische Ich“ wird sauber vom realen Autor getrennt, und Reimschema sowie Personifikation werden direkt mit der inhaltlichen Aussage (Isolation) verknüpft."
        }
      ],
      checklist: [
        "Wird bei Gedichten konsequent vom „lyrischen Ich“ (und bei Epik vom „Erzähler“) statt vom Autor gesprochen?",
        "Enthält die Einleitung neben den Basisdaten bereits eine übergeordnete Deutungshypothese?",
        "Werden formale Merkmale (Erzählperspektive / Reimschema / Satzbau) nicht nur benannt, sondern in ihrer Wirkung gedeutet?",
        "Ist jede Beobachtung zu Figuren oder Sprachbildern mit Vers- (V. ...) bzw. Zeilenangabe (Z. ...) belegt?",
        "Führt der Schluss alle Untersuchungsergebnisse zu einer stimmigen Gesamtdeutung zusammen?"
      ]
    },

    /* ======================================================================
       4. BG / Abitur BW – SGG & EG (Stufe 4)
       ====================================================================== */
    {
      id: "bg-interpretation-eroerterung",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (SGG / EG) • Abitur Baden-Württemberg",
      title: "8. Abiturformate: Literarische Interpretation / Werkvergleich & Analyse pragmatischer Texte",
      examRelevance: "Schriftliche Abiturprüfung am Beruflichen Gymnasium (SGG / EG) in Baden-Württemberg: Tiefgehende werkimmanente Interpretation (bzw. Werkvergleich), Gedichtvergleich oder detaillierte Analyse und Erörterung eines komplexen pragmatischen Sachtextes.",
      profile: {
        tempus: "Präsens (Vorzeitigkeit im Perfekt); indirekte Rede strikt im Konjunktiv I (bzw. Konjunktiv II als Ersatzform)",
        stil: "Wissenschaftspropädeutisch, präzise Fachterminologie, hypotaktisch differenziert, analytisch-abwägend",
        umfang: "Umfassender, aspektorientiert gegliederter Aufsatz mit nahtlosen Übergängen und fundierter Belegtechnik"
      },
      rules: [
        "Aspektorientierte Gliederung statt rein chronologischem Abarbeiten: Verbinde Inhalt, Struktur, Erzähltechnik/Rhetorik und Deutung unter übergeordneten Untersuchungsaspekten!",
        "Beim Werk- oder Gedichtvergleich: Nach der Einzelerschließung folgt ein kriteriengeleiteter Vergleich (Tertium Comparationis: z. B. Figurenkonzeption, Gesellschaftskritik, Sprachgestaltung, Naturbild).",
        "Bei der Erörterung (dialektisch): Nutze entweder das Sanduhr-Modell (erst alle Gegenargumente zur eigenen Position entkräften, dann die stützenden Argumente steigernd entfalten) oder das Ping-Pong-Modell (direkte Konfrontation von These und Antithese pro Aspekt) mit einer differenzierten Synthese am Schluss."
      ],
      structureTable: {
        headers: ["Abitur-Aufgabentyp", "Kernanforderungen im Hauptteil", "Wissenschaftspropädeutische Redemittel"],
        rows: [
          ["Literarische Interpretation & Werkvergleich", "Szenen-/Textstellenanalyse (Inhalt, Gesprächsverlauf/Erzähltechnik, Sprache), Einordnung in das Gesamtwerk, kriteriengeleiteter Vergleich mit Werk B", "Die vorliegende Textpassage markiert einen dramatischen Wendepunkt innerhalb der Werkhandlung, da ... / Im direkten Vergleich beider Protagonisten zeigt sich eine gegensätzliche Bewältigungsstrategie: Während Figur A ..., reagiert Figur B ..."],
          ["Analyse & Erörterung pragmatischer Texte", "Präzise Rekonstruktion der Argumentationsstruktur (Thesen, Argumenttypen, Belege, Leserlenkung), Sprach- und Stilanalyse, kritische Erörterung der Autorposition", "Der Verfasser entfaltet seine Argumentation antithetisch, indem er zunächst ... gegenüberstellt (vgl. Z. ...). / Dieser Argumentationslinie lässt sich entgegenhalten, dass sie strukturelle Faktoren wie ... verkürzt darstellt."],
          ["Dialektische Erörterung (Synthese)", "Mehrperspektivische Abwägung (individuell, gesellschaftlich, ökonomisch, ethisch, gesundheitlich) mit begründeter Synthese", "Zusammenfassend lässt sich konstatieren, dass eine eindimensionale Lösung der Komplexität des Problems nicht gerecht wird. Vielmehr bedarf es einer Verzahnung von ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Erörterungs-Synthese auf Abiturniveau (SGG/EG)",
          weak: "Zusammenfassend kann man sagen, dass es sowohl Vor- als auch Nachteile gibt und jeder selbst entscheiden muss, was er besser findet.",
          strong: "In der Gesamtschau erweist sich eine rein individuelle Verantwortungszuschreibung bei ernährungsbedingten Erkrankungen als unzureichend. Zwar bleibt die persönliche Ernährungskompetenz ein wichtiger Faktor, doch erst durch verbindliche Verhältnisprävention – etwa transparente Kennzeichnungen und gesunde Gemeinschaftsverpflegung – lassen sich gesundheitliche Ungleichheiten nachhaltig verringern.",
          reason: "Ein Abitur-Schluss darf niemals mit einer unverbindlichen Floskel („jeder muss selbst entscheiden“) enden, sondern muss eine differenzierte Synthese (z. B. Verhaltens- UND Verhältnisprävention) formulieren."
        }
      ],
      checklist: [
        "Ist in der Einleitung eine präzise Deutungshypothese bzw. Problemfrage formuliert, die als roter Faden dient?",
        "Erfolgt die Analyse aspektorientiert unter Verknüpfung von Inhalt, Form/Sprache und Funktion?",
        "Werden beim Werk- oder Gedichtvergleich konkrete Vergleichskriterien (Tertia Comparationis) systematisch gegenübergestellt?",
        "Ist die indirekte Rede durchgehend korrekt im Konjunktiv I (bzw. Ersatzform Konjunktiv II) gehalten?",
        "Mündet die Erörterung in eine eigenständige, differenzierte Synthese statt in ein unentschiedenes „Einerseits-Andererseits“?"
      ]
    },

    {
      id: "bg-materialgestuetzt",
      level: 4,
      tracks: ["BG", "2BFS"],
      context: "pflege",
      badgeTrack: "BG • Abitur BW (Materialgestütztes Schreiben)",
      title: "9. Materialgestütztes Verfassen argumentierender & informierender Texte",
      examRelevance: "Modernes Abiturformat am Beruflichen Gymnasium BW: Auf Grundlage eines Dossiers (Sachtexte, Statistiken/Diagramme, Zitate, Fallbeispiele) einen eigenen journalistischen oder fachlichen Zieltext (z. B. Kommentar, Leitartikel, Rede, Informationsbeitrag) für ein definiertes Publikum verfassen.",
      profile: {
        tempus: "Präsens (mit Rückgriffen ins Perfekt/Präteritum für Studien & historische Entwicklungen)",
        stil: "Adressaten- und textsortengerecht (z. B. pointiert-überzeugend im Kommentar; sachlich-erklärend im Informationsbeitrag)",
        umfang: "Eigenständige Überschrift (+ Untertitel/Lead), strukturierter Hauptteil mit Materialsynthese & eigenem Fachwissen, Fazit"
      },
      rules: [
        "Schreibe KEINE aneinandergereihten Zusammenfassungen von Material 1, Material 2, Material 3! Du musst die Materialien nach eigenen inhaltlichen Schwerpunkten (Themenblöcken) miteinander verknüpfen (Materialsynthese)!",
        "Beachtung der kommunikativen Situierung: Wer bist du (Rolle)? Für wen schreibst du (Zielgruppe: z. B. Schülerzeitung, Fachzeitschrift für Gesundheit & Pflege, Jugendgemeinderat)? Welche Textsorte wird verlangt?",
        "Quellen sauber im Fließtext einbinden (ohne Zeilenangaben wie in einer Analyse, sondern journalistisch/fachlich: „Wie eine Erhebung des Statistischen Bundesamtes aus dem Jahr 2025 belegt (M 2), ...“ oder „Laut dem Ernährungswissenschaftler Prof. X (M 4) ...“).",
        "Eigenes Vorwissen aus dem Unterricht ergänzen und die Materialien kritisch zueinander in Beziehung setzen."
      ],
      structureTable: {
        headers: ["Bauteil des Zieltextes", "Anforderung & Umsetzung", "Formulierungshilfen zur Materialeinbindung"],
        rows: [
          ["Überschrift & Lead / Einstieg", "Neugier wecken (Aufhänger aus aktuellem Anlass oder Fallbeispiel aus M 1) + Thema & rote Linie vorstellen", "Titel: „Gesunde Ernährung ist keine Privatsache“ – Warum Prävention bereits in der Kita beginnen muss. / Ein Blick in aktuelle Gesundheitsstatistiken zeigt ein alarmierendes Bild: ..."],
          ["Hauptteil: Themenblock 1 (Diagnose & Zahlen)", "Statistiken/Schaubilder (z. B. M 2) auswerten und mit Fachtexten (M 3) verknüpfen", "Wie aus der aktuellen Umfrage des Instituts ... (M 2) hervorgeht, sind bereits ... Prozent betroffen. Diesen Befund bestätigt auch die Studie von ... (M 3), wonach ..."],
          ["Hauptteil: Themenblock 2 (Kontroverse & Abwägung)", "Gegenpositionen aus den Materialien kontrastieren und entkräften/gewichten", "Befürworter einer rein freiwilligen Regelung verweisen zwar mit dem Ökonomen ... (M 4) darauf, dass ... Dem hält jedoch die Deutsche Gesellschaft für Ernährung (M 5) zu Recht entgegen, dass ..."],
          ["Schluss (Appell / Ausblick)", "Rückgriff auf den Einstieg (Rahmenbildung) + konkretes Fazit für die Adressaten", "Es liegt daher an politischen Entscheidungsträgern wie auch an Bildungseinrichtungen, die Weichen neu zu stellen, damit ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Materialeinbindung: Isoliertes Aufzählen vs. vernetzte Materialsynthese",
          weak: "In Material 1 steht etwas über Zuckerkonsum. In Material 2 ist ein Balkendiagramm von 2025. In Material 3 sagt Frau Dr. Klein, dass Kinder zu viel Zucker essen.",
          strong: "Wie eng sozialer Status und Ernährungsverhalten verknüpft sind, belegt die Erhebung des Robert Koch-Instituts aus dem Jahr 2025 (M 2): Demnach konsumieren Jugendliche aus einkommensschwachen Haushalten fast doppelt so häufig zuckerhaltige Softdrinks. Die Ernährungsmedizinerin Dr. Klein (M 3) führt dies vor allem auf die aggressive Werbung und den niedrigen Preis hochverarbeiteter Produkte zurück (vgl. auch M 1).",
          reason: "Statt die Materialien nacheinander abzuhaken, werden Statistik (M 2) und Expertenanalyse (M 3, M 1) unter einem gemeinsamen Argumentationspunkt zusammengeführt."
        }
      ],
      checklist: [
        "Hat dein Text eine eigene, zur Textsorte (Kommentar / Fachartikel / Rede) passende Überschrift?",
        "Passt der Sprachstil genau zur geforderten Textsorte und zur genannten Zielgruppe (Adressatenbezug)?",
        "Wurden die Materialien thematisch miteinander verknüpft (Synthese) statt der Reihe nach (M 1, M 2, M 3...) abgearbeitet?",
        "Sind Zahlen aus Diagrammen/Tabellen korrekt ausgewertet und Quellen namentlich im Text benannt (mit Verweis M 1, M 2...)?",
        "Wurde eigenes Fachwissen sinnvoll ergänzt und ein überzeugender Schlussbogen zum Einstieg gespannt?"
      ]
    }
  ],

  /* Statische Wissens-Checks zu den Grundregeln der Textarten */
  exercises: [
    {
      id: "at-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "cloze_task",
      title: "Grundregeln-Check: Welche Zeitform (Tempus) gehört zu welcher Textart?",
      prompt: "Ordne jeder Textart die verbindliche Hauptzeitform und das wichtigste Stilmerkmal zu.",
      hint: "Vorgänge, die man jederzeit wiederholen kann = Präsens. Abgeschlossene Vorfälle/Unfälle in der Vergangenheit = Präteritum.",
      items: [
        {
          textBefore: "1. Eine Vorgangsbeschreibung (z. B. Händedesinfektion oder Rezept) steht immer im",
          options: ["Präsens (Gegenwart)", "Präteritum (1. Vergangenheit)", "Futur II"],
          answer: "Präsens (Gegenwart)",
          textAfter: "."
        },
        {
          textBefore: "2. Ein sachlicher Unfall-, Praktikums- oder Pflegebericht wird im",
          options: ["Präteritum (und Vorzeitiges im Plusquamperfekt)", "Präsens mit viel wörtlicher Rede", "Konjunktiv II"],
          answer: "Präteritum (und Vorzeitiges im Plusquamperfekt)",
          textAfter: "verfasst."
        },
        {
          textBefore: "3. Nach dem Komma der Anrede („Sehr geehrte Frau Müller,“) schreibt man das erste Wort der E-Mail oder Bewerbung",
          options: ["klein (außer es ist ein Nomen oder „Sie“)", "immer groß", "in Großbuchstaben"],
          answer: "klein (außer es ist ein Nomen oder „Sie“)",
          textAfter: "."
        }
      ],
      explanation: "Vorgangsbeschreibungen stehen im Präsens, da der Ablauf allgemeingültig ist. Sachberichte über vergangene Ereignisse stehen im Präteritum (Vorzeitiges im Plusquamperfekt). Nach dem Anrede-Komma wird klein weitergeschrieben."
    },
    {
      id: "at-ex-2",
      level: 2,
      tracks: ["AVDual", "2BFS"],
      context: "all",
      type: "choice_task",
      title: "Die B-B-B-Formel in der begründeten Stellungnahme",
      prompt: "Aus welchen drei Bausteinen muss jedes überzeugende Argument in einer Stellungnahme oder Erörterung aufgebaut sein?",
      hint: "Denke an die drei B!",
      options: [
        "1. Behauptung (These) – 2. Begründung (Warum ist das so?) – 3. Beispiel / Beleg (Wo zeigt sich das konkret?)",
        "1. Begrüßung – 2. Beschreibung – 3. Bitte um Rückmeldung",
        "1. Bauchgefühl – 2. Beschwerde – 3. Beleidigung der Gegenmeinung",
        "1. Bericht im Präteritum – 2. Bildbeschreibung – 3. Briefform"
      ],
      answer: "1. Behauptung (These) – 2. Begründung (Warum ist das so?) – 3. Beispiel / Beleg (Wo zeigt sich das konkret?)",
      explanation: "Ein Argument überzeugt in Prüfungen nur dann vollständig, wenn auf die Behauptung (These) eine logische Begründung und ein anschauliches Beispiel bzw. ein Fachbeleg folgen."
    },
    {
      id: "at-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "choice_task",
      title: "Prüfungsregeln für die Sachtextanalyse & Textbeschreibung (2BFS / BG)",
      prompt: "Welche Grundregel gilt verbindlich für den Analyseteil einer Sachtextanalyse bzw. einer Gedichtbeschreibung?",
      hint: "Achte auf die Trennung von Analyse und Erörterung, auf den Konjunktiv I und auf das „lyrische Ich“.",
      options: [
        "Im Analyseteil werden Aussagen des Sachtextautors neutral im Konjunktiv I wiedergegeben und sprachliche Mittel im Dreischritt (Benennung – Zitatbeleg – Wirkung) untersucht, während die eigene Meinung erst in den Erörterungsteil gehört.",
        "Man sollte schon im ersten Satz der Inhaltsangabe ausführlich schreiben, ob man den Text gut oder langweilig fand, und lange Textstellen ohne Zeilenangabe abschreiben.",
        "In einer Gedichtbeschreibung setzt man das „lyrische Ich“ immer mit dem realen Autor gleich und zählt am Ende alle Reime ohne Erklärung auf.",
        "Eine Sachtextanalyse wird komplett im Präteritum und ohne Zitate geschrieben."
      ],
      answer: "Im Analyseteil werden Aussagen des Sachtextautors neutral im Konjunktiv I wiedergegeben und sprachliche Mittel im Dreischritt (Benennung – Zitatbeleg – Wirkung) untersucht, während die eigene Meinung erst in den Erörterungsteil gehört.",
      explanation: "Sachliche Neutralität (Konjunktiv I), die strikte Trennung von Textwiedergabe/Analyse und eigener Wertung sowie der Funktions-Dreischritt bei sprachlichen Mitteln sind die Kernkriterien in der Mittleren Reife und im Abitur."
    },
    {
      id: "at-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "choice_task",
      title: "Materialgestütztes Schreiben im Abitur: Synthese statt Einzelzusammenfassung",
      prompt: "Worauf kommt es beim **Materialgestützten Verfassen eines argumentierenden oder informierenden Textes** im Abitur (BG) besonders an?",
      hint: "Wie geht man mit den Materialien M 1 bis M 5 und der kommunikativen Situation (Zielgruppe, Textsorte) um?",
      options: [
        "Die Materialien (Statistiken, Fachtexte, Zitate) werden NICHT der Reihe nach einzeln zusammengefasst, sondern thematisch miteinander vernetzt (Materialsynthese), durch eigenes Fachwissen ergänzt und passend zu Textsorte und Zielgruppe formuliert.",
        "Man schreibt nacheinander jeweils eine eigene Inhaltsangabe zu Material 1, Material 2, Material 3 und Material 4 ohne eigene Überschrift.",
        "Man ignoriert die Materialien vollständig und schreibt eine freie Erzählung ohne Quellenverweise.",
        "Man kopiert ganze Absätze wörtlich aus den Materialien, ohne die Quellen (z. B. M 2) zu kennzeichnen."
      ],
      answer: "Die Materialien (Statistiken, Fachtexte, Zitate) werden NICHT der Reihe nach einzeln zusammengefasst, sondern thematisch miteinander vernetzt (Materialsynthese), durch eigenes Fachwissen ergänzt und passend zu Textsorte und Zielgruppe formuliert.",
      explanation: "Das Kernkriterium beim materialgestützten Schreiben ist die thematische Synthese der Materialien unter Berücksichtigung von Textsorte (z. B. Kommentar vs. Fachbeitrag), eigenem Vorwissen und Adressatenbezug."
    }
  ]
};
