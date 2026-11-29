/* ==========================================================================
   SprachKompass – Mathilde-Weber-Schule
   Säule C: Statischer Aufsatztrainer & Prüfungsformate (Baden-Württemberg)
   Inkl. der offiziellen 2BFS-Abschlussprüfung (Aufgabentypen I–IV & Korrekturzeichen)
   sowie VABO, AVDual (HSA) und Berufliches Gymnasium (EG, BTG, SG)
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

window.SK_DATA.modules.aufsatztrainer = {
  id: "aufsatztrainer",
  title: "Aufsatztrainer & Prüfungsformate",
  kicker: "Textarten, Grundregeln, Stil-Vergleiche & Checklisten",
  description: "Grundregeln, Baupläne, Stil-Gegenüberstellungen und Checklisten für alle Textarten und Abschlussprüfungen im allgemeinbildenden Deutschunterricht (VABO, AVDual, 2BFS Aufgabentypen I–IV sowie BG Abitur).",

  genres: [
    /* ======================================================================
       STUFE 1: VABO & Grundlagen (Einfache, klare Sprache)
       ====================================================================== */
    {
      id: "vabo-nachricht",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      badgeTrack: "VABO • Grundlagen",
      title: "1. Offizielle E-Mail & Krankmeldung schreiben",
      examRelevance: "Eine höfliche E-Mail oder Entschuldigung an die Schule oder den Praktikumsbetrieb schreiben.",
      profile: {
        tempus: "Gegenwart (Präsens: „ich bin krank“); für Gestern: 2. Vergangenheit (Perfekt: „ich habe Fieber bekommen“)",
        stil: "Höflich und sachlich in der Sie-Form („Sie“, „Ihnen“ und „Ihr“ werden immer großgeschrieben)",
        umfang: "Betreffzeile, Anrede, kurzer Text mit Grund, Gruß und Name"
      },
      rules: [
        "Schreibe oben in die Betreffzeile kurz hinein, worum es geht (z. B. „Krankmeldung Samira Al-Mansoor, Klasse VABO 1“).",
        "Beginne mit einer höflichen Anrede und einem Komma („Sehr geehrte Frau Müller,“). Nach dem Komma schreibst du das erste Wort im nächsten Satz klein!",
        "Beantworte kurz die wichtigsten Fragen: Wer ist krank? Seit wann / wie lange? Wann bringst du die Entschuldigung oder das Attest vom Arzt mit?",
        "Schreibe am Ende den Gruß „Mit freundlichen Grüßen“ (ohne Punkt und ohne Komma) und darunter deinen Vor- und Nachnamen."
      ],
      structureTable: {
        headers: ["Teil der E-Mail", "Worauf musst du achten?", "Satzbausteine zum Abschreiben"],
        rows: [
          ["Betreffzeile", "Kurz schreiben, worum es geht (ohne Punkt)", "Krankmeldung [Vorname Nachname], Klasse [X]"],
          ["Anrede", "Höfliche Anrede + Komma am Ende", "Sehr geehrte Frau [Name], / Sehr geehrter Herr [Name],"],
          ["Erster Satz (Grund)", "Nach dem Komma der Anrede klein weiterschreiben!", "leider kann ich heute, am [Datum], nicht in die Schule kommen, weil ich krank bin."],
          ["Weiteres Vorgehen", "Sagen, wann die Bescheinigung kommt", "Ich gehe heute zum Arzt. Die Entschuldigung bringe ich mit, sobald ich wieder gesund bin."],
          ["Schluss & Gruß", "Freundlicher Gruß + Vor- und Nachname", "Vielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\n[Vorname Nachname]"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Krankmeldung an die Lehrerin",
          weak: "Hallo Frau Schmidt, ich komme heute nicht in Schule weil bin krank. Bis morgen! Ali",
          strong: "Sehr geehrte Frau Schmidt,\nleider kann ich heute, am 12. November, nicht zum Unterricht kommen, weil ich erkältet bin und Fieber habe. Die Entschuldigung bringe ich morgen mit.\nMit freundlichen Grüßen\nAli Yilmaz",
          reason: "In einer E-Mail an Lehrkräfte oder Betriebe schreibt man höflich mit „Sehr geehrte...“, setzt im Nebensatz mit „weil“ das Verb ans Ende und schließt mit „Mit freundlichen Grüßen“."
        }
      ],
      checklist: [
        "Steht oben eine klare Betreffzeile mit deinem Namen?",
        "Beginnt die Nachricht mit „Sehr geehrte Frau ... / Sehr geehrter Herr ...“ und einem Komma?",
        "Ist das erste Wort nach der Anrede kleingeschrieben?",
        "Hast du „Sie“ und „Ihr“ großgeschrieben?",
        "Steht am Ende „Mit freundlichen Grüßen“ und dein voller Name?"
      ]
    },

    {
      id: "vabo-vorgang",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      badgeTrack: "VABO & AVDual • Beschreiben",
      title: "2. Vorgangsbeschreibung (Einen Ablauf Schritt für Schritt erklären)",
      examRelevance: "Einen Ablauf aus dem Alltag, der Küche oder der Werkstatt so genau erklären, dass ihn jeder nachmachen kann.",
      profile: {
        tempus: "Gegenwart (Präsens: „man schneidet“, „man wäscht“) – weil die Anleitung immer gilt",
        stil: "Sachlich, genau und in der richtigen Reihenfolge (mit „man“)",
        umfang: "Überschrift, Liste der benötigten Dinge, Schritte in der richtigen Reihenfolge, Schlusssatz"
      },
      rules: [
        "Schreibe zuerst als Liste auf, welche Dinge, Werkzeuge oder Zutaten man braucht.",
        "Erkläre die Schritte genau in der Reihenfolge, in der man sie nacheinander macht.",
        "Beginne nicht jeden Satz mit „Dann“! Nutze verschiedene Satzanfänge: „Zuerst“, „Danach“, „Als Nächstes“, „Anschließend“, „Zum Schluss“.",
        "Verwende genaue Tuwörter (Verben) wie „waschen, schälen, schneiden, mischen, prüfen“ statt immer nur „machen“ oder „tun“."
      ],
      structureTable: {
        headers: ["Abschnitt", "Was gehört hinein?", "Hilfreiche Satzanfänge"],
        rows: [
          ["1. Überschrift", "Sagt klar, was gemacht wird", "Anleitung: Wie man ... zubereitet / repariert"],
          ["2. Was man braucht", "Liste aller Werkzeuge oder Zutaten", "Für diese Aufgabe braucht man: ..."],
          ["3. Die Schritte", "Schritt für Schritt in der Gegenwart (Präsens) erklären", "Zuerst legt man ... bereit. / Danach ... / Als Nächstes ... / Anschließend ... / Dabei muss man darauf achten, dass ..."],
          ["4. Schluss", "Ergebnis prüfen und aufräumen", "Zum Schluss prüft man das Ergebnis und räumt den Arbeitsplatz sauber auf."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Verschiedene Satzanfänge und genaue Verben nutzen",
          weak: "Dann macht man die Kartoffeln sauber. Dann tut man sie schälen. Dann macht man sie in kleine Stücke und tut sie in den Topf rein.",
          strong: "Zuerst wäscht man die Kartoffeln gründlich unter fließendem Wasser ab. Danach schält man sie mit einem Schäler. Anschließend schneidet man die Kartoffeln in kleine Würfel und gibt sie in den Topf.",
          reason: "Durch die Satzanfänge „Zuerst – Danach – Anschließend“ und genaue Verben („wäscht ab, schält, schneidet, gibt“) versteht jeder sofort, was zu tun ist."
        }
      ],
      checklist: [
        "Steht am Anfang eine Liste mit allen benötigten Dingen oder Zutaten?",
        "Ist der ganze Text in der Gegenwart (Präsens) geschrieben?",
        "Stimmt die Reihenfolge der einzelnen Schritte?",
        "Hast du verschiedene Satzanfänge (Zuerst, Danach, Anschließend, Zum Schluss) benutzt?",
        "Hast du genaue Verben statt „machen“ und „tun“ verwendet?"
      ]
    },

    /* ======================================================================
       STUFE 2: AVDual / Hauptschulabschluss BW & Einstieg 2BFS
       ====================================================================== */
    {
      id: "avdual-bericht",
      level: 2,
      tracks: ["AVDual", "VABO"],
      context: "all",
      badgeTrack: "AVDual • Hauptschulabschluss BW",
      title: "3. Sachlicher Bericht (Unfall- und Praktikumsbericht)",
      examRelevance: "Wichtige Textart für den Hauptschulabschluss (AVDual) und den Beruf: Sachlich und wahrheitsgemäß über ein vergangenes Ereignis berichten.",
      profile: {
        tempus: "1. Vergangenheit (Präteritum: „passierte, stürzte, rief“); für Dinge, die noch früher passiert waren: Vorvergangenheit (Plusquamperfekt: „hatte vergessen, war ausgelaufen“)",
        stil: "Streng sachlich: keine eigenen Gefühle, keine Übertreibungen und keine wörtliche Rede",
        umfang: "Beantwortet alle W-Fragen: Wer? Wann? Wo? Was? Wie? Warum? Welche Folgen?"
      },
      rules: [
        "Der erste Satz (Einleitung): Beantwortet sofort kurz die vier Fragen Wann? Wo? Wer? Was ist passiert?",
        "Der Hauptteil: Erklärt Schritt für Schritt in der richtigen zeitlichen Reihenfolge, WIE und WARUM der Vorfall passiert ist.",
        "Schreibe den Bericht in der 1. Vergangenheit (Präteritum). Nur wenn du erwähnst, was schon VOR dem Unfall passiert war, nutzt du die Vorvergangenheit mit „hatte / war“ (Plusquamperfekt).",
        "Der Schluss: Nennt die Folgen (z. B. Verletzung, Schaden) und was danach getan wurde (z. B. Erste Hilfe, Arzt gerufen).",
        "Lass Gefühls- und Spannungswörter („plötzlich, zum Glück, schrecklich, total“) sowie wörtliche Rede („Au!“) komplett weg!"
      ],
      structureTable: {
        headers: ["Teil des Berichts", "Welche W-Fragen werden beantwortet?", "Satzbausteine für den Bericht"],
        rows: [
          ["Einleitung (1–2 Sätze)", "Wann? Wo? Wer? Was?", "Am [Datum] passierte gegen [Uhrzeit] Uhr in [Ort] ein Unfall, bei dem [Person] verletzt wurde."],
          ["Hauptteil 1: Vorgeschichte", "Was war schon vorher passiert? (mit hatte / war)", "Zuvor war auf dem Boden Wasser ausgelaufen, das noch nicht aufgewischt worden war."],
          ["Hauptteil 2: Verlauf", "Wie genau und warum passierte es? (1. Vergangenheit)", "Als [Person] den Raum betrat, übersah sie die nasse Stelle, rutschte aus und fiel auf den rechten Arm."],
          ["Schluss: Folgen & Hilfe", "Welche Folgen gab es? Was wurde getan?", "Die Lehrkraft leistete sofort Erste Hilfe, kühlte den Arm und informierte das Sekretariat."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Spannende Erzählung vs. Sachlicher Unfallbericht",
          weak: "Gestern ist etwas total Schreckliches passiert! Lukas lief durch den Flur und auf einmal lag er am Boden und schrie: „Au, mein Arm tut so weh!“ Wir hatten alle voll den Schock.",
          strong: "Am 18. November stürzte der Schüler Lukas M. gegen 09:15 Uhr auf dem Schulflur. Da er auf dem nassen Boden ausrutschte, fiel er auf den rechten Arm und klagte danach über starke Schmerzen. Die Lehrkraft verständigte sofort den Rettungsdienst.",
          reason: "Ein Bericht informiert sachlich über Fakten: Er nutzt die 1. Vergangenheit (stürzte, fiel, verständigte) und verzichtet auf Ausrufe, Gefühle und wörtliche Rede."
        }
      ],
      checklist: [
        "Nennt der erste Satz sofort Wann, Wo, Wer und Was?",
        "Steht der Bericht in der 1. Vergangenheit (Präteritum)?",
        "Werden die Ereignisse in der richtigen zeitlichen Reihenfolge geschildert?",
        "Hast du alle Gefühlswörter („plötzlich“, „schrecklich“, „zum Glück“) und wörtliche Rede weggelassen?",
        "Stehen am Schluss die Folgen und die geleistete Hilfe?"
      ]
    },

    {
      id: "avdual-bewerbung",
      level: 2,
      tracks: ["AVDual", "VABO", "2BFS"],
      context: "all",
      badgeTrack: "AVDual & 2BFS • Bewerbung",
      title: "4. Bewerbungsanschreiben (für Praktikum und Ausbildung)",
      examRelevance: "Sich überzeugend, höflich und fehlerfrei um einen Praktikums- oder Ausbildungsplatz bewerben.",
      profile: {
        tempus: "Gegenwart (Präsens: aktuelle Schule & Stärken) und Vergangenheit (Perfekt/Präteritum: bisherige Praktika)",
        stil: "Höflich, sachlich und selbstbewusst; fehlerfreie Rechtschreibung",
        umfang: "Höchstens 1 DIN-A4-Seite mit Absender, Adresse des Betriebs, Datum, Betreff, Anrede, 4 Absätzen, Gruß und Anlagen"
      },
      rules: [
        "Beginne den ersten Satz nicht langweilig mit „Hiermit bewerbe ich mich...“, sondern erkläre direkt, warum dich dieser Beruf und dieser Betrieb interessieren.",
        "Nenne nicht nur Stärken (wie „Ich bin teamfähig und pünktlich“), sondern beweise jede Stärke mit einem kurzen Beispiel aus der Schule, einem Praktikum oder einem Hobby!",
        "Schreibe im letzten Satz selbstbewusst „Über eine Einladung zu einem persönlichen Gespräch freue ich mich.“ (ohne „würde“!)."
      ],
      structureTable: {
        headers: ["Absatz", "Was steht darin?", "Formulierungshilfen"],
        rows: [
          ["Betreffzeile", "Um welche Stelle bewirbst du dich?", "Bewerbung um einen Ausbildungsplatz als ... ab September 2027"],
          ["1. Einleitung", "Warum interessiert dich genau dieser Beruf / Betrieb?", "Bei meinem Praktikum im Frühjahr habe ich gemerkt, wie viel Freude mir die Arbeit in diesem Bereich macht. Sehr gerne möchte ich meine Ausbildung in Ihrem Betrieb beginnen."],
          ["2. Schule & Praxis", "Welche Schule besuchst du und was hast du schon gelernt?", "Zurzeit besuche ich die [Klasse/Schulart] an der Mathilde-Weber-Schule in Tübingen und mache im Sommer meinen Abschluss. Im Praxisunterricht konnte ich bereits ..."],
          ["3. Deine Stärken + Beispiel", "Was kannst du gut und wo hast du das gezeigt?", "Zuverlässigkeit und Teamfähigkeit habe ich bei unserem Schulprojekt bewiesen, als wir gemeinsam ... vorbereitet haben."],
          ["4. Schluss & Gruß", "Wunsch nach einem Gespräch oder Probearbeitstag", "Gerne stelle ich mich Ihnen in einem persönlichen Gespräch vor. Über Ihre Einladung freue ich mich.\nMit freundlichen Grüßen"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Stärken in der Bewerbung: Bloßes Aufzählen vs. Überzeugendes Beispiel",
          weak: "Ich bin teamfähig, pünktlich, zuverlässig und arbeite gerne mit Menschen zusammen.",
          strong: "Im praktischen Unterricht arbeite ich zuverlässig im Team und achte auch dann auf saubere Ergebnisse, wenn einmal wenig Zeit ist.",
          reason: "Ein konkretes Beispiel aus dem Unterricht oder Praktikum überzeugt Betriebe viel mehr als eine bloße Liste von Adjektiven."
        }
      ],
      checklist: [
        "Stehen oben deine eigene Adresse, die Adresse des Betriebs, das aktuelle Datum und die Betreffzeile?",
        "Sprichst du die Kontaktperson in der Anrede mit Namen an („Sehr geehrte Frau ...“)?",
        "Wird klar, warum du dich für diesen Beruf und diesen Betrieb interessierst?",
        "Hast du deine Stärken mit einem konkreten Beispiel aus Schule oder Praktikum belegt?",
        "Steht ganz unten das Wort „Anlagen“ (für Lebenslauf und Zeugnisse)?"
      ]
    },

    {
      id: "avdual-stellungnahme",
      level: 2,
      tracks: ["AVDual", "2BFS"],
      context: "all",
      badgeTrack: "AVDual (HSA) & 2BFS • Argumentieren",
      title: "5. Begründete Stellungnahme (Grundform & B-B-B-Aufbau)",
      examRelevance: "Grundlegendes Prüfungsformat im AVDual (HSA) und Basis für die Stellungnahme-Aufgaben der 2BFS: Einen eigenen Standpunkt zu einer Streitfrage einnehmen und mit Argumenten überzeugend begründen.",
      profile: {
        tempus: "Präsens (Gegenwart)",
        stil: "Sachlich-überzeugend, logisch verknüpft (da, weil, deshalb, darüber hinaus, ein zentrales Argument ist...)",
        umfang: "Einleitung (Thema + Streitfrage + eigene These), Hauptteil (Argumente nach der B-B-B-Formel), Schluss (Fazit/Ausblick)"
      },
      rules: [
        "Anders als bei einer neutralen Erörterung vertrittst du in einer Stellungnahme von Anfang an klar deinen eigenen Standpunkt (These)!",
        "Jedes Argument im Hauptteil folgt der B-B-B-Regel:\n1. Behauptung (These/Teilargument)\n2. Begründung (Warum ist das so?)\n3. Beispiel oder Beleg (Wo zeigt sich das konkret im Alltag, in Studien oder in Materialien?)",
        "Ordne deine Argumente steigernd an: Das stärkste und gewichtigste Argument steht am Ende des Hauptteils.",
        "Du kannst ein mögliches Gegenargument aufgreifen, um es anschließend mit deinen eigenen Argumenten zu entkräften."
      ],
      structureTable: {
        headers: ["Bauteil", "Aufgabe im Text", "Formulierungshilfen / Satzstarter"],
        rows: [
          ["Einleitung", "Thema + Streitfrage + eigener Standpunkt", "Aktuell wird häufig diskutiert, ob ... Meiner Ansicht nach sollte ..., da die Vorteile deutlich überwiegen."],
          ["Argument 1 (B-B-B)", "Erstes Argument mit Begründung + Beispiel", "Zunächst spricht für meinen Standpunkt, dass ... (Behauptung). Dies lässt sich damit begründen, dass ... (Begründung). Ein konkretes Beispiel hierfür ist ... (Beispiel)."],
          ["Gegenargument entkräften (optional)", "Einwand nennen und widerlegen", "Zwar wird dagegen oft eingewendet, dass ..., doch dieses Problem lässt sich lösen, indem ..."],
          ["Stärkstes Argument", "Gewichtigstes Argument zum Abschluss des Hauptteils", "Das entscheidende Argument ist schließlich, dass ..."],
          ["Schluss", "Zusammenfassung der Position + Vorschlag/Ausblick", "Zusammenfassend lässt sich festhalten, dass ... Wichtig wäre für die Zukunft, dass ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Unvollständige Meinungsäußerung vs. entfaltetes B-B-B-Argument",
          weak: "Ich bin gegen Einwegbecher, weil die schlecht für die Umwelt sind und viel Müll machen.",
          strong: "Gegen die Nutzung von Einwegbechern spricht vor allem die enorme Umweltbelastung durch Verpackungsmüll (Behauptung). Da die Becher meist eine Kunststoffbeschichtung besitzen, lassen sie sich kaum recyceln und verbrauchen bei der Herstellung wertvolle Rohstoffe (Begründung). Würde man beim täglichen Kaffee unterwegs auf einen Mehrwegbecher umsteigen, ließen sich pro Person jährlich dutzende Einwegbecher einsparen (Beispiel).",
          reason: "Erst durch die Verbindung von Behauptung, sachlicher Begründung und konkretem Beispiel entsteht ein überzeugendes Prüfungsargument."
        }
      ],
      checklist: [
        "Wird in der Einleitung die Streitfrage und dein eigener Standpunkt (These) klar formuliert?",
        "Besteht jedes Argument aus Behauptung + Begründung + konkretem Beispiel/Beleg (B-B-B)?",
        "Sind die Argumente steigernd (vom schwächeren zum stärksten Argument) angeordnet?",
        "Werden treffende Konnektoren (zunächst, darüber hinaus, zwar ... jedoch, folglich) genutzt?",
        "Bekräftigt der Schluss deinen Standpunkt mit einem abrundenden Fazit?"
      ]
    },

    /* ======================================================================
       STUFE 3: Offizielle 2BFS-Abschlussprüfung BW (IBBW ab 2021)
       ====================================================================== */
    {
      id: "2bfs-typ1-materialgestuetzt",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      badgeTrack: "2BFS Abschlussprüfung • Aufgabentyp I",
      title: "6. 2BFS Aufgabentyp I: Materialgestützte Stellungnahme",
      examRelevance: "Offizieller Aufgabentyp I der 2BFS-Abschlussprüfung in Baden-Württemberg: Zu einer vorgegebenen Aussage/These Stellung nehmen, dabei beigefügte Materialien (Sachtexte, Zeitungsberichte, Infografiken/Statistiken) gezielt nutzen und durch eigene Gedanken ergänzen.",
      profile: {
        tempus: "Präsens (Rückgriffe auf vergangene Studien/Daten im Präteritum oder Perfekt)",
        stil: "Sachlich-argumentierend, überzeugend; Materialien werden mit Quellenverweis (z. B. „Laut Material 1...“) in die eigenen Argumente eingebunden",
        umfang: "Einleitung (Anlass + vorgegebene These + eigener Standpunkt), Hauptteil (Argumentationskette aus Materialien + eigenen Gedanken, ggf. Widerlegung von Gegenargumenten), Schluss"
      },
      rules: [
        "Zentrale Vorgabe des IBBW-Erwartungshorizonts: Gefordert ist eine **Stellungnahme** und **KEINE neutrale (dialektische) Erörterung**! Du bildest eine klare eigene These, die deinen Standpunkt zur vorgegebenen Aussage verdeutlicht, und überzeugst die Lesenden mit Argumenten von deiner Position.",
        "Mögliche Gegenargumente dürfen (und sollen) aufgegriffen werden, aber um sie **argumentativ zu widerlegen bzw. zu entkräften** und so die eigene Position zu stärken!",
        "Wichtig: Eine Stellungnahme, die nur die Fakten und Informationen der Materialien wiedergibt oder nacheinander zusammenfasst, ist laut Prüfungsordnung **nicht ausreichend**! Du musst auswählen, was zu deiner Argumentation passt, und zwingend **eigene Gedanken und Beispiele** ergänzen.",
        "Infografiken und Tabellen (z. B. Material 3 von Statista / Umweltbundesamt) nicht nur erwähnen, sondern konkrete Zahlenvergleiche oder Entwicklungen als Faktenbeleg in dein Argument einbauen."
      ],
      structureTable: {
        headers: ["Abschnitt", "Umsetzung in der 2BFS-Prüfung (Aufgabentyp I)", "Formulierungshilfen zur Materialnutzung"],
        rows: [
          ["1. Einleitung", "Hinführung zum Thema (z. B. Müllproblem), Vorstellung der vorgegebenen Aussage und klare Formulierung des eigenen Standpunkts", "Die Frage, wie sich ... lösen lässt, gehört zu den großen Herausforderungen unserer Zeit. Zu der Aussage „...“ vertrete ich den klaren Standpunkt, dass ..."],
          ["2. Hauptteil: Mögliche Gegenargumente entkräften", "Einwände aus den Materialien (z. B. Bequemlichkeit, Kosten) aufgreifen und widerlegen", "Zwar zeigt der Bericht von [Autor/in] (Material 2), dass viele Verbraucher aus Bequemlichkeit ... ablehnen. Dennoch darf dies keine Ausrede sein, da ..."],
          ["3. Hauptteil: Stützende Argumente (Material + eigene Gedanken)", "Fakten aus Texten (M 1) und Grafiken (M 3) mit eigenen Überlegungen zu B-B-B-Argumenten verbinden", "Ein gewichtiges Argument für meinen Standpunkt liefert Material 1: Demnach ... / Diese Entwicklung bestätigt auch die Statistik des Umweltbundesamtes (Material 3), wonach der Verbrauch von ... auf ... kg gestiegen ist. Daraus folgt, dass ..."],
          ["4. Schluss (Fazit & Ausblick)", "Eigene These bekräftigen, eigene Lösungsideen bündeln", "Insgesamt zeigt sich, dass ... Nur wenn sowohl jeder Einzelne sein Verhalten ändert als auch ..., lässt sich das Problem langfristig lösen."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Materialverwendung: Bloßes Nacherzählen vs. Argumentative Einbindung (Beispiel: Plastik- & Verpackungsmüll)",
          weak: "In Material 1 steht, dass jeder 176 Kilogramm Plastik im Jahr verbraucht. In Material 2 geht es um Recup-Becher in Ravensburg. In Material 3 sieht man ein Diagramm vom Verpackungsmüll von 1991 bis 2016.",
          strong: "Dass ein Umdenken jedes Einzelnen dringend notwendig ist, belegen die Zahlen aus Material 1: Allein pro Kopf fallen jährlich 176 Kilogramm Plastik an, die sich in den Weltmeeren und schließlich in unserer Nahrungskette anreichern. Wie das Beispiel des Recup-Pfandsystems in Ravensburg (Material 2) zeigt, existieren bereits praxistaugliche Alternativen zum Einwegbecher – entscheidend ist jedoch, dass wir unsere eigene Bequemlichkeit im Alltag überwinden.",
          reason: "Laut Erwartungshorizont reicht das bloße Aufzählen der Materialinhalte nicht aus. Die Fakten aus M 1 und das Fallbeispiel aus M 2 müssen als Belege in ein eigenes, begründetes Argument eingebaut werden."
        }
      ],
      checklist: [
        "Wird bereits in der Einleitung dein eigener Standpunkt (These) zur vorgegebenen Aussage klar deutlich?",
        "Ist dein Text als überzeugende Stellungnahme (und nicht als unentschiedene Pro-Contra-Aufzählung) aufgebaut?",
        "Hast du Informationen aus allen passenden Materialien (Texte UND Statistik/Grafik) als Belege in deine Argumente eingebaut?",
        "Hast du die Materialien ausdrücklich durch eigene Gedanken und Beispiele ergänzt (statt sie nur nachzuerzählen)?",
        "Werden mögliche Gegenargumente sachlich aufgegriffen und zugunsten deiner Position entkräftet?"
      ]
    },

    {
      id: "2bfs-typ2-sachtext",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      badgeTrack: "2BFS Abschlussprüfung • Aufgabentyp II",
      title: "7. 2BFS Aufgabentyp II: Stellungnahme auf der Grundlage eines Sachtextes",
      examRelevance: "Offizieller Aufgabentyp II der 2BFS-Abschlussprüfung in Baden-Württemberg: Zweigeteilte Aufgabe – 1. Die Hauptaussagen eines Sachtextes zusammenfassen und 2. zur Streitfrage des Textes unter Einbezug der Autor-Überlegungen Stellung nehmen.",
      profile: {
        tempus: "Präsens (Gegenwart); in Teil 1 (Zusammenfassung) strikte Verwendung der indirekten Rede (Konjunktiv I, ggf. Ersatzform Konjunktiv II)",
        stil: "Teil 1: Streng sachlich, neutral, zusammenhängender Fließtext ohne eigene Meinung. Teil 2: Überzeugend argumentierend mit Bezug auf den Text",
        umfang: "Teil 1: Einleitungssatz (Basissatz) + Zusammenfassung der Hauptaussagen. Teil 2: Überleitung + begründete Stellungnahme + Fazit"
      },
      rules: [
        "Beachte die klare Zweiteilung der Prüfungsaufgabe:\n• Teilaufgabe 1: „Fassen Sie die Hauptaussagen des Textes zusammen.“\n• Teilaufgabe 2: „[Streitfrage] Nehmen Sie Stellung. Beziehen Sie die Überlegungen von [Autor/in] mit ein.“",
        "Regeln für Teil 1 (Zusammenfassung): Starte mit einem Basissatz (Autor, Titel, Textsorte, Erscheinungsdatum, Kernthema). Fasse die wesentlichen Aussagen sachlich, neutral, in eigenen Worten und als Fließtext (keine Stichpunkte!) zusammen. Nutze durchgehend die **indirekte Rede (Konjunktiv I)**, um zu markieren, dass du die Aussagen des Autors wiedergibst!",
        "Regeln für Teil 2 (Stellungnahme): Nimm eine klare eigene Position zur Streitfrage ein. Greife die Argumente der Autorin / des Autors aus dem Text auf (stimme ihnen begründet zu oder widerlege sie mit Gegenargumenten) und ergänze eigene, plausible Argumente nach dem B-B-B-Prinzip."
      ],
      structureTable: {
        headers: ["Prüfungsteil", "Anforderung laut IBBW-Erwartungshorizont", "Formulierungshilfen & Satzstarter"],
        rows: [
          ["Teil 1: Basissatz der Zusammenfassung", "Autor, Titel, Quelle/Datum und zentrales Thema benennen", "In dem Sachtext „[Titel]“ von [Autor/in], veröffentlicht am [Datum] auf [Quelle], geht es um die Frage, warum ... und ob ..."],
          ["Teil 1: Hauptaussagen im Konjunktiv I", "Wesentliche Textaussagen knapp, neutral und in eigenen Worten als Fließtext bündeln", "Zunächst legt die Autorin dar, der Markt für ... sei stark gewachsen (vgl. Z. 1–4). Unter Berufung auf eine Studie führt sie aus, dass bereits ... darüber nachdächten (vgl. Z. 13 ff.). Abschließend gibt sie zu bedenken, ein generelles Verbot erschwere ... (vgl. Z. 33 ff.)."],
          ["Teil 2: Überleitung & eigener Standpunkt", "Von der Textwiedergabe zur eigenen Stellungnahme überleiten", "Ausgehend von den Darlegungen der Autorin stellt sich die Frage, ob man ... generell verbieten sollte. Meiner Überzeugung nach ist ein solches Verbot sinnvoll / nicht sinnvoll, da ..."],
          ["Teil 2: Auseinandersetzung mit dem Text + eigene Argumente", "Überlegungen des Autors einbeziehen, prüfen und durch eigene Argumente stützen", "Dr. Giessler weist zwar zu Recht darauf hin, dass seriöse Ärzte ... (vgl. Z. 36). Dennoch überzeugt mich dieses Argument nur teilweise, weil Jugendliche in der Pubertät Risiken noch nicht vollständig abschätzen können. Hinzu kommt, dass ..."],
          ["Teil 2: Schluss / Fazit", "Gesamturteil und weiterführender Gedanke", "Zusammenfassend spreche ich mich klar für / gegen ... aus. Wichtiger als ... wäre es, ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Teil 1 (Zusammenfassung): Indikativ & wörtliches Abschreiben vs. Eigene Worte im Konjunktiv I",
          weak: "Immer mehr Kinder sind mit ihrem Körper unzufrieden. Kylie Jenner ist das Vorbild und ließ sich mit 17 Jahren operieren. Ich finde das total falsch von ihr.",
          strong: "Die Autorin führt aus, dass immer mehr Heranwachsende durch soziale Medien und Vorbilder wie Kylie Jenner unzufrieden mit ihrem eigenen Körper seien (vgl. Z. 6–11).",
          reason: "In Teil 1 darf noch keine eigene Wertung („Ich finde das falsch“) stehen. Zudem muss durch eigene Formulierung und den Konjunktiv I („seien“) die neutrale Distanz zur Textvorlage gewahrt bleiben."
        }
      ],
      checklist: [
        "Hast du Teil 1 (Zusammenfassung) und Teil 2 (Stellungnahme) optisch durch einen Absatz klar getrennt?",
        "Beginnt Teil 1 mit einem vollständigen Basissatz (Autor, Titel, Quelle, Datum, Thema)?",
        "Ist Teil 1 komplett neutral (ohne eigene Meinung), in eigenen Worten und in der indirekten Rede (Konjunktiv I) verfasst?",
        "Beziehst du dich in Teil 2 ausdrücklich auf die Überlegungen des Autors aus dem Sachtext?",
        "Stützt du deinen eigenen Standpunkt in Teil 2 durch nachvollziehbare, plausible Argumente und Beispiele?"
      ]
    },

    {
      id: "2bfs-typ3-interpretation",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      badgeTrack: "2BFS Abschlussprüfung • Aufgabentyp III/1 & III/2",
      title: "8. 2BFS Aufgabentyp III: Textinterpretation Prosa (Kurzgeschichte) & Lyrik (Gedicht)",
      examRelevance: "Offizieller Aufgabentyp III/1 (Prosa) und III/2 (Lyrik) der 2BFS-Abschlussprüfung in Baden-Württemberg: 1. Eine wertungsfreie Inhaltsangabe verfassen und 2. die Kurzgeschichte bzw. das Gedicht im Zusammenspiel von Inhalt, Aufbau und Sprache interpretieren.",
      profile: {
        tempus: "Präsens (Gegenwart; Vorzeitiges im Perfekt)",
        stil: "Sachlich-analytisch, präzise Fachbegriffe (Erzähler / lyrisches Ich, Parataxe, Ellipse, Anapher, Metapher, Inversion, Reimschema), Textbelege mit Zeilen- (Z.) bzw. Versangabe (V.)",
        umfang: "Teil 1: Inhaltsangabe. Teil 2: Interpretation entlang der 5 IBBW-Schwerpunkte (Situation & Titel, Figuren / lyrisches Ich, Aufbau, Sprache, Aussage & aktueller Bezug)"
      },
      rules: [
        "Zweigeteilter Arbeitsauftrag:\n1. „Verfassen Sie eine Inhaltsangabe.“\n2. „Interpretieren Sie die Kurzgeschichte.“ (Typ III/1) bzw. „Interpretieren Sie das Gedicht.“ (Typ III/2)",
        "Teil 1 (Inhaltsangabe): Fasse den Inhalt der Kurzgeschichte bzw. des Gedichts knapp, im Präsens und **ohne eigene Wertung oder Deutung** nach Sinnabschnitten bzw. Strophen zusammen.",
        "Teil 2 (Interpretation nach dem offiziellen IBBW-Erwartungshorizont): Arbeite die 5 zentralen Untersuchungsbereiche ab:\n1. **Situation & Titel**: Welche Grundsituation liegt vor und wie hängt der Titel mit der Handlung/Aussage zusammen?\n2. **Charakterisierung der Hauptfiguren (Prosa) bzw. des lyrischen Ichs (Lyrik)**: Wie verhalten sich die Figuren, welche Gefühle, Ängste und Beziehungen haben sie? (Bei Lyrik: Tritt das lyrische Ich als einzelnes „Ich“ oder kollektives „Wir“ auf? Welchen Erkenntnisprozess durchläuft es?)\n3. **Aufbau**: Bei der Kurzgeschichte unmittelbarer Einstieg, Sinnabschnitte und offenes Ende; beim Gedicht Strophen-/Versbau, Reimschema (z. B. Paarreim, unreiner Reim) und Metrum (spiegeln Brüche im Bau eine innere Unruhe wider?).\n4. **Sprache (funktional deuten!)**: Nicht nur Stilmittel aufzählen, sondern ihre Wirkung für den Inhalt erklären (z. B. Jugendsprache/Umgangssprache, Parataxen/einfache Hauptsätze, Ellipsen, Inversionen, rhetorische Fragen, Anaphern, Metaphern, Gegensätze/Widersprüche).\n5. **Aussagen & Aktueller Bezug**: Welche zentrale Botschaft vermittelt der Text und warum ist das Thema für Jugendliche / heute zeitlos aktuell?"
      ],
      structureTable: {
        headers: ["Prüfungsschritt (IBBW)", "Fokus bei III/1: Prosa (Kurzgeschichte)", "Fokus bei III/2: Lyrik (Gedicht)"],
        rows: [
          ["Teil 1: Inhaltsangabe", "Basissatz + knappe, wertungsfreie Zusammenfassung der Handlung im Präsens (keine wörtliche Rede)", "Basissatz + wertungsfreie Zusammenfassung der Strophen / des Gedankengangs im Präsens"],
          ["Teil 2.1: Situation & Titel", "Überleitende Kernsituation + Deutung des Titels im Hinblick auf Figuren und Konflikt", "Zentrale Lebensfrage des Gedichts + Deutung des (oft offenen) Titels"],
          ["Teil 2.2: Charakterisierung", "Hauptfigur und Nebenfiguren: äußere Lage, innere Zerrissenheit, Beziehungen in der Gruppe/Familie (mit Z.-Belegen)", "Lyrisches Ich (Singular „Ich“ oder Plural „Wir“ zur Einbeziehung der Lesenden): Gefühlslage, Zweifel, Erkenntnisgewinn (mit V.-Belegen)"],
          ["Teil 2.3: Aufbau", "Gattungstypischer unmittelbarer Beginn, Gliederung in Sinnabschnitte, Wendepunkt und offenes Ende", "Strophen- und Verszahl, Reimschema (rein vs. unrein), Metrum/Hebungen als Spiegel innerer Ordnung oder Unruhe"],
          ["Teil 2.4: Sprache (Funktionale Deutung)", "Umgangssprache/Jugendsprache, Satzbau (Parataxen, Ellipsen), Anapher, Parallelismus, Metapher, Wortgegensätze („Glückspilz“ vs. „Krüppel“)", "Fragen, rhetorische Fragen, Ausrufe (Emotionalität), Inversionen (Satzumstellungen), Aufzählungen, Ellipsen, Anaphern"],
          ["Teil 2.5: Aussage & Aktueller Bezug", "Gesamtaussage (z. B. Suche nach Anerkennung und Selbstwert) + Bezug zur heutigen Lebenswelt", "Zentrale Botschaft des Gedichts + persönlicher/aktueller Bezug für Jugendliche heute"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Sprachanalyse in der 2BFS-Interpretation: Bloßes Benennen vs. Funktionale Deutung (IBBW-Kriterium)",
          weak: "In der Kurzgeschichte gibt es viel Jugendsprache wie „total durchgeknallt“ (Z. 51). Außerdem nutzt die Autorin in Zeile 57 die Wörter „Glückspilz“ und „Krüppel“ und schreibt kurze Hauptsätze.",
          strong: "Durch die jugendsprachlichen Wendungen wie „total durchgeknallt“ (Z. 51) wirkt die Erzählung authentisch und ermöglicht den Lesenden eine direkte Empathie mit Ben. Seine innere Zerrissenheit zeigt sich besonders im scharfen Gegensatz der Begriffe „Glückspilz“ und „Krüppel“ (Z. 57): Während er nach außen den unerschrockenen Draufgänger spielt, leidet er innerlich unter der Angst, wegen seiner Behinderung nicht als vollwertiges Mitglied der Clique akzeptiert zu werden.",
          reason: "Laut IBBW-Erwartungshorizont wird für eine gute Interpretation erwartet, dass sprachliche Mittel mit Textstellen belegt und funktional (im Hinblick auf Figurenpsychologie und Wirkung) gedeutet werden."
        }
      ],
      checklist: [
        "Enthält dein Aufsatz zuerst eine sachliche, wertungsfreie Inhaltsangabe im Präsens?",
        "Hast du im Interpretationsteil den Titel und die Ausgangssituation gedeutet?",
        "Sind die Hauptfiguren (Prosa) bzw. das lyrische Ich (Lyrik) gründlich mit Textbelegen (Z. / V.) charakterisiert?",
        "Hast du den Aufbau (Kurzgeschichten-Merkmale bzw. Strophen/Reim/Metrum) in seiner Wirkung beschrieben?",
        "Wurden auffällige sprachliche Mittel (Satzbau, Wortwahl, Stilfiguren) nicht nur genannt, sondern funktional gedeutet?",
        "Schließt deine Interpretation mit der zentralen Textaussage und einem aktuellen Lebensweltbezug?"
      ]
    },

    {
      id: "2bfs-typ4-gestaltend",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      badgeTrack: "2BFS Abschlussprüfung • Aufgabentyp IV",
      title: "9. 2BFS Aufgabentyp IV: Gestaltendes Interpretieren (Tagebucheintrag, Brief, Szenisches Schreiben)",
      examRelevance: "Offizieller Aufgabentyp IV der 2BFS-Abschlussprüfung in Baden-Württemberg: Auf Grundlage eines literarischen Textes durch einen Perspektivwechsel (Tagebucheintrag oder Brief einer Figur) oder eine Dialogfortführung (Szenisches Schreiben) das Textverständnis gestaltend zum Ausdruck bringen.",
      profile: {
        tempus: "Präsens (für aktuelle Gefühle, Gedanken und im Dialog) sowie Perfekt/Präteritum (für den Rückblick auf die vergangenen Ereignisse im Tagebuch/Brief)",
        stil: "Figurengerecht, persönlich, emotional nachvollziehbar; beim Szenischen Schreiben: Direkte Rede mit korrekten Satzzeichen und Regieanweisungen",
        umfang: "Vollständiger Tagebucheintrag, persönlicher Brief oder ausgearbeitete Dialogszene unter Einbezug aller im Text angelegten Ereignisse und Figurenreaktionen"
      },
      rules: [
        "Gestaltendes Interpretieren ist **kein freies Fantasieren**: Dein Text muss eng an die Ereignisse, Figurencharaktere und Konflikte der Textvorlage angebunden sein! Darüber hinausgehende Ergänzungen sind erlaubt, müssen aber zur Figur und zur Textlogik passen.",
        "Anforderungen bei **Tagebucheintrag & Brief** (Perspektivwechsel in die Ich-Perspektive einer Figur):\n1. Schildere den **Verlauf der Ereignisse** aus der Sicht der Figur.\n2. Beschreibe das **Verhalten und die Reaktionen der einzelnen Figuren** (z. B. Mutter, Opa, Vater).\n3. Bringe das **eigene Verhalten, die Gefühle, Vorwürfe und Vorsätze** der schreibenden Figur persönlich und emotional zum Ausdruck.",
        "Anforderungen beim **Szenischen Schreiben / Szenischen Gestalten** (Fortführung eines begonnenen Gesprächs):\n1. Knüpfe nahtlos an die vorgegebenen ersten Dialogzeilen an.\n2. Beziehe die inhaltlichen Aspekte der Geschichte sowie die **Gefühle beider Gesprächspartner** ein (z. B. Reue, Trauer, Enttäuschung, Versöhnung).\n3. Achte strikt auf die **Satzzeichen der direkten Rede** (oder die dramatische Rollenform `Mutter: „...“`) und setze gezielt **Regieanweisungen in Klammern** ein – z. B. `Silvia (leise, blickt zu Boden):` –, um Gesprächssituation, Mimik, Tonfall und Gefühlslage zu veranschaulichen!"
      ],
      structureTable: {
        headers: ["Aufgabenformat (Typ IV)", "Pflichtelemente laut IBBW-Erwartungshorizont", "Gestaltungsmittel & Formulierungshilfen"],
        rows: [
          ["Format A: Tagebucheintrag", "Datum/Anrede („Liebes Tagebuch,“), Rückblick auf die Ereignisse, Verhalten der anderen Figuren, eigene Gefühle & Konsequenzen/Vorsatz am Ende", "Innere Fragen, Ausrufe, Gefühlsverben: „Ich kann immer noch nicht fassen, was in den letzten Tagen passiert ist... / Als ich sah, wie ..., schnürte es mir die Kehle zu. / Eins steht für mich fest: Nie wieder...“"],
          ["Format B: Brief an eine/n Freund/in", "Ort/Datum, persönliche Anrede („Liebe Bea,“), Schilderung der Vorfälle und Familienreaktionen für eine außenstehende Vertrauensperson, Gefühle, Grußformel", "Direkte Ansprache des Briefpartners: „Du weißt doch, wie sehr mein Opa an der alten Trauerweide hing... / Am meisten bedrückt mich, dass meine Mutter jetzt ganz allein im Wohnzimmer sitzt...“"],
          ["Format C: Szenisches Schreiben (Dialog)", "Fortführung des vorgegebenen Gesprächsanfangs, Einbezug der Gefühle beider Figuren, Entwicklung des Gesprächs (Konflikt -> Aussprache), Regieanweisungen", "Rollenname + (Regieanweisung zu Tonfall/Geste) + Doppelpunkt + „Direkte Rede“:\nMutter (seufzt schwer, legt die Hände aufs Gesicht): „Ich wollte doch nur, dass die Terrasse ordentlich aussieht. Ich habe nicht geahnt, was das Gift anrichtet.“\nSilvia (zögernd, tritt einen Schritt näher): „Aber Opa hat dich doch gewarnt...“"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Szenisches Schreiben: Nüchterner Wortwechsel ohne Regie vs. Gestalteter Dialog mit Regieanweisungen & Gefühlen",
          weak: "Mutter: Es tut mir leid, dass die Pflanzen kaputt sind.\nSilvia: Du bist schuld, weil du das Gift gekauft hast. Opa ist jetzt traurig.\nMutter: Wir kaufen einfach neue Pflanzen.",
          strong: "Mutter (mit zitternder Stimme, weicht Silvias Blick aus): „Silvia, glaubst du etwa, mir tut das nicht weh? Als Opa heute die Trauerweide absägen musste, hätte ich am liebsten alles rückgängig gemacht.“\nSilvia (erst vorwurfsvoll, dann leiser werdend): „Er hat gesagt, die Terrasse sieht jetzt aus wie ein Friedhof. Warum hast du nicht auf ihn gehört, als er dich vor dem Gift gewarnt hat?“\nMutter (streicht sich müde über die Stirn, blickt ihre Tochter bittend an): „Weil ich stur war. Aber ich verspreche dir: So ein Mittel kommt mir nie wieder in den Garten.“",
          reason: "Durch die Regieanweisungen in Klammern und das Aufgreifen konkreter Textdetails (Trauerweide, Friedhof-Vergleich des Opas) werden die Gefühlslage beider Figuren und das Textverständnis sichtbar."
        }
      ],
      checklist: [
        "Hast du die geforderte Textform (Tagebucheintrag, Brief oder Dialogszene) formal korrekt eingehalten?",
        "Sind alle wichtigen Ereignisse und die Reaktionen der einzelnen Figuren aus der Textvorlage inhaltlich verarbeitet?",
        "Werden die Gefühle und inneren Beweggründe der Figur(en) persönlich und glaubwürdig dargestellt?",
        "Beim Szenischen Schreiben: Hast du aussagekräftige Regieanweisungen in Klammern und korrekte Zeichensetzung der direkten Rede verwendet?",
        "Passt der Schluss deines Textes stimmig zum Charakter der Figur und zum Ende der Textvorlage?"
      ]
    },

    {
      id: "2bfs-korrekturzeichen",
      level: 3,
      tracks: ["2BFS", "AVDual", "BG"],
      context: "all",
      badgeTrack: "2BFS & BAS • Offizielle Korrekturzeichen (ab 2021)",
      title: "10. Offizielle Korrekturzeichen im Fach Deutsch (2BFS / BAS) & Fehlervermeidung",
      examRelevance: "Offizielle Liste der Korrekturzeichen des Kultusministeriums Baden-Württemberg (IBBW, gültig ab 2021): Verstehen, was die Randkorrekturen der Lehrkraft bedeuten und wie man sprachlich-formale sowie inhaltliche Mängel vor der Abgabe gezielt behebt.",
      profile: {
        tempus: "Gilt für die Überarbeitungsphase (letzte 15–20 Minuten der 180-minütigen Prüfungszeit)",
        stil: "Sprachliche Richtigkeit (Rechtschreibung, Zeichensetzung, Grammatik) und Angemessenheit des Ausdrucks fließen maßgeblich in die Gesamtnote ein",
        umfang: "3 Kategorien: Allgemeine Korrekturzeichen, Sprachlich-formale Mängel, Mängel inhaltlicher Art"
      },
      rules: [
        "Plane in der 180-minütigen Abschlussprüfung mindestens 15 Minuten am Ende ausschließlich für die sprachliche und inhaltliche Endkontrolle ein!",
        "Prüfe deinen Text in zwei getrennten Durchgängen: 1. Inhalt & Logik (Begründungen `Bg`, Textbelege `Bl`, Zusammenhang `Zs`, Thema `Th`) und 2. Sprache & Form (Satzbau `Sb`, Bezüge `Bz`, Ausdruck/Stil `A`/`St`, Rechtschreibung `R` und Kommasetzung `Z`).",
        "Ein Rechtschreibwörterbuch ist in der Prüfung ausdrücklich als Hilfsmittel zugelassen (für Migrantinnen und Migranten nach § 22 SchG zusätzlich ein zweisprachiges Wörterbuch ohne Kommentare) – nutze es bei jedem Zweifelsfall!"
      ],
      structureTable: {
        headers: ["Kürzel", "Offizielle Bedeutung (IBBW)", "Typischer Fehler im Schüleraufsatz", "So korrigierst / vermeidest du den Mangel"],
        rows: [
          ["ug / F", "ungenau / Form", "Vage Aussage („irgendwie“, „Sachen“) oder Verstoß gegen die äußere Form (fehlende Absätze, falsche Zitatform)", "Präzise Begriffe wählen; Einleitung, Hauptteil und Schluss durch deutliche Absätze gliedern"],
          ["A / St", "Ausdruck / Stil", "Umgangssprache („krass“, „halt“, „tun + Infinitiv“) oder unpassendes Wort im Sachtext", "Standardsprachliche, sachliche Verben und Nomen wählen (vgl. Modul B2 Bildungssprache)"],
          ["Sb", "Satzbau", "Unvollständiger Satz, falsche Verbstellung im Nebensatz oder unübersichtlicher Schachtelsatz", "Im topologischen Feldermodell prüfen: Steht im Hauptsatz das Verb in der LSK und im Nebensatz am Ende in der RSK?"],
          ["Bz", "Fehlender / falscher Bezug", "Ein Pronomen („er“, „sie“, „dieses“) passt grammatisch nicht zum Bezugswort oder ist mehrdeutig", "Bei jedem Pronomen prüfen, auf welches Nomen im Vorgängersatz es sich nach Genus und Numerus bezieht"],
          ["Gr / R / Z", "Grammatik / Rechtschreibung / Zeichensetzung", "Kasusfehler nach Präposition, das/dass-Verwechslung, fehlendes Komma vor Nebensatz oder Infinitivgruppe", "Kasus-Probe und das/dass-Ersatzprobe durchführen; vor jedem Nebensatz und „um/ohne/statt ... zu“ Komma setzen"],
          ["I / Log / Th", "Inhalt / Logik / Thema", "Widersprüchlicher Gedanke, falsches Textverständnis oder Abweichung von der Aufgabenstellung", "Aufgabenstellung Wort für Wort abhaken: Beantwortet der Absatz wirklich die gestellte Frage?"],
          ["Bg / Bsp", "Begründung / Beispiel", "Eine bloße Behauptung steht im Raum, ohne dass erklärt wird, warum sie gilt (`Bg`), oder es fehlt ein Beispiel (`Bsp`)", "B-B-B-Check: Auf jede These muss ein begründender Satz (weil, da, denn) und ein konkretes Beispiel folgen"],
          ["Zs / W", "Zusammenhang / Wiederholung", "Gedankensprung zwischen zwei Sätzen (`Zs`) oder dasselbe Argument/Wort wird mehrfach wiederholt (`W`)", "Passende Konnektoren (folglich, darüber hinaus, demgegenüber) als Brücke einbauen; Wiederholungen streichen"],
          ["Bl", "Fehlender Beleg (auch fehlerhaftes Zitat)", "In der Interpretation wird etwas über eine Figur oder die Sprache behauptet, ohne die Zeile/den Vers anzugeben", "Hinter jede Textbeobachtung den Beleg mit Zeilen- oder Versangabe setzen, z. B. (Z. 14) bzw. (vgl. V. 8)"],
          ["Def / Fs", "Falsche Definition / Fachsprache", "Ein Fachbegriff (z. B. Metapher, Parataxe, lyrisches Ich) wird falsch erklärt oder verwechselt", "Fachbegriffe für Stilmittel und Textsorten präzise verwenden (Autor niemals mit dem lyrischen Ich verwechseln!)"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Typische Randkorrektur [Bz + Sb + Bl]: Bezugs-, Satzbau- und Belegfehler beheben",
          weak: "Ben sitzt im Rollstuhl und Rainbow gefällt ihm, weil sie hat bunte Haare, was man im Text sieht.",
          strong: "Obwohl Ben wegen seiner gelähmten Beine auf den Rollstuhl angewiesen ist, empfindet er tiefe Zuneigung für Rainbow, deren bunte Haare und unbeschwertes Lachen ihn faszinieren (vgl. Z. 28–31).",
          reason: "Die korrigierte Fassung behebt den Satzbaufehler nach „weil“ (`Sb`), ersetzt den vagen Relativbezug „was man sieht“ (`Bz`, `ug`) und ergänzt den exakten Zeilenbeleg (`Bl`)."
        }
      ],
      checklist: [
        "Wurden alle Teilaufgaben der gewählten Prüfungsaufgabe vollständig bearbeitet (`Th`, `I`)?",
        "Ist jede Behauptung logisch begründet (`Bg`) und durch ein Beispiel (`Bsp`) oder ein Zitat mit Zeilenangabe (`Bl`) gestützt?",
        "Sind alle Sätze durch passende Konnektoren logisch miteinander verbunden (`Zs`)?",
        "Stimmt bei jedem Nebensatz die Verbendstellung (`Sb`) und das abtrennende Komma (`Z`)?",
        "Hast du unsichere Wörter im Rechtschreibwörterbuch nachgeschlagen (`R`)?"
      ]
    },

    /* ======================================================================
       STUFE 4: BG / Abitur BW – EG, BTG & SG (Alle 8 offiziellen Aufgabenarten)
       ====================================================================== */
    {
      id: "bg-typ1-interpretation-kontext",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 1",
      title: "11. BG Abitur: Interpretation literarischer Texte im Kontext (Drama & Roman / Werkvergleich)",
      examRelevance: "Zentrale Abitur-Aufgabenart am Beruflichen Gymnasium (EG, BTG, SG) in Baden-Württemberg: Einen Textauszug aus einem Drama oder Roman (Pflichtlektüre) textnah interpretieren, in das Gesamtwerk einordnen und im Kontext (Werkvergleich mit einer weiteren Pflichtlektüre oder Bezug auf ein Außentext-Zitat) untersuchen.",
      profile: {
        tempus: "Präsens (Vorzeitiges innerhalb der Handlung im Perfekt)",
        stil: "Wissenschaftspropädeutisch, präzise literaturwissenschaftliche Fachterminologie (Figurenkonzeption, Dialogführung, Wendepunkt, Epochenkontext), lückenlose Zitatbelege",
        umfang: "1. Einleitung mit Deutungshypothese, 2. Einordnung in den Werkkontext, 3. Aspektorientierte Analyse der Textstelle (Inhalt, Gesprächs-/Erzählstruktur, Sprache), 4. Vergleichende Kontextualisierung (Werkvergleich), 5. Schluss"
      },
      rules: [
        "Formuliere bereits in der Einleitung eine übergeordnete **Deutungshypothese** zur Textstelle, die als roter Faden durch deine gesamte Interpretation führt.",
        "Kontextualisierung innerhalb des Gesamtwerks: Kläre präzise, was unmittelbar vor der Szene/Textstelle geschehen ist und welche Funktion die Passage für den weiteren Handlungs- und Konfliktverlauf des Dramas oder Romans hat.",
        "Aspektorientierte Feinanalyse: Trenne Inhalt, Form und Sprache niemals künstlich! Zeige an jedem Untersuchungsaspekt (z. B. Machtverhältnis im Dialog, innere Zerrissenheit, Schuldfrage), *wie* sprachliche Mittel, Regieanweisungen, Redeanteile oder Erzählperspektive diesen Aspekt gestalten.",
        "Vergleichender Teil (Werkvergleich / Kontext): Arbeite nach der Analyse der Textstelle die geforderten Vergleichsaspekte (z. B. Figurenverhalten, Gesellschaftskritik, Scheitern, Selbstbestimmung) kriteriengeleitet im Vergleich zum zweiten Pflichtwerk heraus."
      ],
      structureTable: {
        headers: ["Arbeitsschritt im Abitur", "Anforderung & Schwerpunkt", "Wissenschaftspropädeutische Formulierungshilfen"],
        rows: [
          ["1. Einleitung & Deutungshypothese", "Basisdaten (Autor, Titel, Gattung, Erscheinungsjahr, Epoche) + Kernthema der Szene + Deutungshypothese", "In dem Auszug aus [Akt/Szene bzw. Kapitel] des [Gattung] „[Titel]“ ([Jahr]) von [Autor] spitzt sich der zentrale Konflikt um ... zu. Es lässt sich die Deutungshypothese aufstellen, dass die Textstelle einen Wendepunkt markiert, in dem ..."],
          ["2. Einordnung in das Gesamtwerk", "Stellenwert der Szene im Handlungsgefüge (Vorgeschichte & Folgen)", "Unmittelbar vor dem vorliegenden Auszug hat sich ... ereignet. Für den weiteren Verlauf des Werks ist die Passage wegweisend, da hier erstmals ..."],
          ["3. Aspektorientierte Szenen-/Textanalyse", "Figurenbeziehung, Gesprächsstrategie (Dominanz, Ausweichen, Wendepunkte) bzw. Erzähltechnik und sprachlich-rhetorische Gestaltung funktional deuten", "Der Dialog ist durch ein asymmetrisches Gesprächsverhalten geprägt: Während Figur A durch Imperative und Ellipsen („...“, Z. X) Dominanz beansprucht, verrät die Metaphorik in Figur Bs Replik („...“, Z. Y) deren innere Ohnmacht."],
          ["4. Werkvergleich / Kontextualisierung", "Kriteriengeleiteter Vergleich mit Werk B oder Prüfung anhand eines Außentext-Impulses", "Stellt man diesem Befund die Figurenkonzeption in [Autor B]s Werk „[Titel B]“ gegenüber, so zeigt sich hinsichtlich des Kriteriums der Selbstbestimmung eine deutliche Parallele / Divergenz: Während ..., gelingt es ..."],
          ["5. Schluss & Gesamtwürdigung", "Rückbezug zur Deutungshypothese, epochenspezifische Einordnung", "Abschließend bestätigt sich die eingangs formulierte Deutungshypothese: Die Textstelle führt exemplarisch vor Augen, wie ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Werkvergleich im Abitur: Isoliertes Nacheinander vs. Kriteriengeleitete Verschränkung",
          weak: "In Werk A ist die Hauptfigur sehr verzweifelt und scheitert an der Gesellschaft. Jetzt komme ich zu Werk B. In Werk B hat die Hauptfigur auch Probleme mit den gesellschaftlichen Normen, aber sie wehrt sich am Ende.",
          strong: "Hinsichtlich der Reaktion auf einengende gesellschaftliche Normen (Vergleichskriterium) offenbart der Vergleich beider Protagonisten gegensätzliche Bewältigungsstrategien: Während die Hauptfigur in Werk A die äußeren Zwänge verinnerlicht und in sprachloser Resignation verstummt (vgl. S. ...), entwickelt die Protagonistin in Werk B ein reflexives Aufbegehren, mit dem sie ihre Handlungsautonomie behauptet.",
          reason: "Im Abitur darf Werk B nicht bloß als getrennter zweiter Aufsatz angehängt werden; der Vergleich muss über gemeinsame Vergleichskriterien (Tertia Comparationis) sprachlich und gedanklich verschränkt werden."
        }
      ],
      checklist: [
        "Enthält die Einleitung alle Werkdaten, den Epochenbezug und eine präzise Deutungshypothese?",
        "Ist die Textstelle exakt in den Handlungsverlauf des Gesamtwerks eingeordnet?",
        "Wurden Dialogführung bzw. Erzähltechnik und sprachliche Mittel funktional mit dem Inhalt verknüpft?",
        "Erfolgt der Werkvergleich kriteriengeleitet anhand konkreter Vergleichsaspekte statt durch bloßes Nacherzählen?",
        "Sind sämtliche Textbeobachtungen mit präzisen Zeilen- bzw. Seitenangaben belegt?"
      ]
    },

    {
      id: "bg-typ2-kurzprosa",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 2",
      title: "12. BG Abitur: Interpretation eines Kurzprosatextes (Kurzgeschichte & Parabel)",
      examRelevance: "Abitur-Aufgabenart am Beruflichen Gymnasium BW: Eigenständige Erschließung und werkimmanente Interpretation eines unbekannten epischen Kurztextes (moderne Kurzgeschichte oder Parabel des 20./21. Jahrhunderts).",
      profile: {
        tempus: "Präsens (Vorzeitiges im Perfekt)",
        stil: "Analytisch-interpretierend, präzise Erzähltext-Terminologie (Erzählform, Erzählverhalten, Erzählhaltung, Zeitraffung/Zeitdehnung, innerer Monolog, erlebte Rede, Bildebene/Sachebene)",
        umfang: "Einleitung mit Deutungshypothese, Inhalts- und Strukturkern, Analyse der Erzähltechnik & Figurendarstellung, Deutung von Symbolik/Parabolik & Sprache, Gesamtdeutung"
      },
      rules: [
        "Unterscheide genau nach der vorliegenden Textgattung:\n• **Kurzgeschichte**: Fokus auf den unmittelbaren Einstieg (in medias res), Alltagsszenerie, Wendepunkt/Krisenmoment, unterschwellige Kommunikation (Eisberg-Modell), Leitmotive/Dingsymbole und den offenen Schluss.\n• **Parabel**: Fokus auf die Doppelbödigkeit! Du musst systematisch die **Bildebene** (das wörtlich Erzählte) entschlüsseln und auf die **Sachebene** (die gemeinte übertragene, philosophisch-existentielle oder gesellschaftliche Bedeutung) übertragen!",
        "Untersuche die **Erzähltechnik** nach den drei Kategorien:\n1. *Erzählform*: Ich-Erzähler oder Er-/Sie-Erzähler?\n2. *Erzählverhalten*: Auktorial (allwissend kommentierend), personal (aus der begrenzten Wahrnehmung einer Figur) oder neutral?\n3. *Darbietungsformen*: Erzählerbericht, Figurenrede, innerer Monolog oder erlebte Rede (3. Person Indikativ mit Innensicht der Figur)?",
        "Zeige, wie Satzbau (z. B. abgehackte Parataxen, Ellipsen oder verschachtelte Hypotaxen) und Wortwahl die psychische Verfassung der Figuren spiegeln."
      ],
      structureTable: {
        headers: ["Untersuchungsschritt", "Schwerpunkt bei der Kurzgeschichte", "Schwerpunkt bei der Parabel"],
        rows: [
          ["1. Einleitung & Deutungshypothese", "Autor, Titel, Erscheinungsjahr, Gattung (Kurzgeschichte), Konfliktkern & Deutungshypothese", "Autor, Titel, Jahr, Gattung (Parabel), Benennung des Grundverhältnisses von Bild- und Sachebene"],
          ["2. Inhalt & Aufbau", "Knappe Strukturierung nach Sinnabschnitten; Wendepunkt, Raum- und Zeitgestaltung (Erzählzeit vs. erzählte Zeit)", "Handlungsverlauf auf der Bildebene + Aufzeigen des gedanklichen Kipppunkts / der Verfremdung"],
          ["3. Erzähltechnik & Figuren", "Personales/auktoriales Erzählverhalten, erlebte Rede, innerer Monolog, Kommunikationsstörung zwischen den Figuren", "Typisierte / modellhafte Figuren ohne individuelle Psychologie als Träger übergeordneter Haltungen"],
          ["4. Sprache, Symbolik & Übertragung", "Leitmotive, Dingsymbole, Metaphorik, Syntax (Parataxe/Hypotaxe) zur Darstellung der inneren Krise", "Systematischer Transfer von den Bildelementen (z. B. Türhüter, Weg, Käfig) auf die existentielle Sachebene"],
          ["5. Schluss & Einordnung", "Rückbezug zur Deutungshypothese, Funktion des offenen Endes, zeitgeschichtlicher/existentieller Horizont", "Zusammenfassende Gesamtdeutung der parabolischen Lehraussage bzw. offenen Denkaufgabe"]
        ]
      },
      styleComparisons: [
        {
          aspect: "Erzähltechnische Analyse: Oberflächliche Beschreibung vs. Präzise Fachterminologie",
          weak: "Der Erzähler schreibt in der Er-Form, aber man weiß genau, was die Hauptfigur gerade denkt und fühlt. Im Satz „Morgen musste es endlich klappen!“ merkt man ihre Hoffnung.",
          strong: "Obwohl der Text in der Er-Erzählform verfasst ist, dominiert ein personales Erzählverhalten aus der Innensicht des Protagonisten. Durch den Einsatz der erlebten Rede – „Morgen musste es endlich klappen!“ (Z. 24) – verschmilzt der Erzählerbericht unmittelbar mit dem Bewusstsein der Figur, sodass deren Selbsttäuschung für die Lesenden ungefiltert erfahrbar wird.",
          reason: "Die präzise Unterscheidung von Erzählform (Er-Form), Erzählverhalten (personal) und Darbietungsform (erlebte Rede) mit Funktionsdeutung kennzeichnet eine Analyse auf Abiturniveau."
        }
      ],
      checklist: [
        "Enthält die Einleitung eine tragfähige Deutungshypothese (und bei Parabeln den Hinweis auf Bild- und Sachebene)?",
        "Wurden Erzählform, Erzählverhalten und Darbietungsformen (z. B. erlebte Rede, innerer Monolog) fachsprachlich exakt bestimmt?",
        "Bei einer Parabel: Wurden alle zentralen Elemente der Bildebene schlüssig auf die Sachebene übertragen?",
        "Sind zentrale Leitmotive, Symbole und syntaktische Auffälligkeiten mit Zeilenangaben belegt und funktional gedeutet?",
        "Wird am Schluss die Wirkung des offenen Endes bzw. der parabolischen Struktur reflektiert?"
      ]
    },

    {
      id: "bg-typ3-lyrik",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 3",
      title: "13. BG Abitur: Gedichtinterpretation & Gedichtvergleich (Lyrik)",
      examRelevance: "Abitur-Aufgabenart am Beruflichen Gymnasium BW: Aspektorientierte Interpretation eines einzelnen Gedichts oder vergleichende Interpretation zweier motivisch bzw. epochal verbundener Gedichte (z. B. Natur-, Reise-, Großstadt- oder Liebeslyrik).",
      profile: {
        tempus: "Präsens",
        stil: "Wissenschaftspropädeutisch, sichere Lyrik-Terminologie (lyrisches Ich, Strophik, Metrum/Kadenzen, Enjambement, Bildfelder, Epochenmerkmale), Versbelege (V. ...)",
        umfang: "Beim Gedichtvergleich: 1. Einleitung zu beiden Gedichten, 2. Interpretation Gedicht A, 3. Überleitung & Interpretation Gedicht B (bereits mit Seitenblicken), 4. Systematischer, kriteriengeleiteter Vergleich, 5. Gesamtwürdigung"
      },
      rules: [
        "Tenne strikt zwischen dem historischen Autor / der Autorin und der textinternen Sprecherinstanz (**lyrisches Ich** bzw. impliziter Sprecher).",
        "Form-Inhalt-Einheit als oberstes Gebot: Beschreibe formale Merkmale wie Metrum (Jambus, Trochäus, Daktylus, freie Rhythmen), Kadenzen (männlich/stumpf vs. weiblich/klingend), Reimschema und Enjambements (Zeilensprünge) niemals isoliert, sondern erkläre sofort, wie sie den Inhalt stützen oder brechen!",
        "Beim **Gedichtvergleich**: Vermeide eine bloße Addition zweier Einzelaufsätze! Nach der Erschließung musst du beide Gedichte anhand übergeordneter **Vergleichskriterien (Tertia Comparationis)** direkt aufeinander beziehen: 1. Situation und Haltung des lyrischen Ichs, 2. Motivgestaltung (z. B. Naturbild als Zuflucht vs. Bedrohung), 3. Formale und sprachlich-bildliche Gestaltung, 4. Epochenbezug (z. B. Romantik vs. Expressionismus vs. Gegenwart)."
      ],
      structureTable: {
        headers: ["Aufbauschritt (Gedichtvergleich)", "Inhaltliche & analytische Umsetzung", "Formulierungshilfen für das Abitur"],
        rows: [
          ["1. Gemeinsame Einleitung", "Beide Gedichte (Titel, Autoren, Entstehungsjahre, Epochen) vorstellen + gemeinsames Rahmenthema & vergleichende Deutungshypothese", "Sowohl [Autor A]s Gedicht „[Titel A]“ ([Jahr]) als auch [Autor B]s „[Titel B]“ ([Jahr]) thematisieren die Erfahrung von ... Während jedoch in Text A ein romantisches Harmonieverständnis dominiert, entwirft Text B das Bild einer modernen Entfremdung."],
          ["2. Erschließung Gedicht A", "Inhaltliche Entwicklung, Strophen-/Versbau, Metrum, Reim, Bildsprache und Epochenprägung im Zusammenspiel deuten", "Das lyrische Ich in [Titel A] durchläuft von der ersten zur letzten Strophe einen Wandel: Unterstützt durch den ruhigen vierhebigen Trochäus und den Kreuzreim wird zunächst ... entfaltet (V. 1–4)."],
          ["3. Überleitung & Erschließung Gedicht B", "Kontrastierende oder anknüpfende Überleitung zu Gedicht B; Analyse unter denselben Leitkategorien", "Einen deutlichen Kontrast zu dieser harmonischen Naturerfahrung bildet [Autor B]s Gedicht „[Titel B]“: Bereits der Verzicht auf ein festes Reimschema und die harten Enjambements (V. 3 f.) signalisieren ..."],
          ["4. Kriteriengeleiteter Vergleich", "Direkte Gegenüberstellung nach 3–4 Vergleichskriterien (Sprecherhaltung, Motivik, Form/Sprache, Epoche)", "Vergleicht man beide Gedichte hinsichtlich der Position des lyrischen Ichs, so fällt auf, dass ... Auch auf der Ebene der Bildsprache zeigt sich dieser Wandel: Steht die Metapher „...“ in Text A noch für ..., so verweist die Chiffre „...“ in Text B auf ..."],
          ["5. Schluss", "Zusammenfassung des Vergleichsergebnisses vor dem literaturgeschichtlichen Hintergrund", "In der Gesamtschau spiegeln beide Texte exemplarisch den Bewusstseinswandel von der [Epoche A] zur [Epoche B] wider."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Metrum & Form in der Lyrikanalyse: Mechanisches Aufzählen vs. Funktionale Deutung",
          weak: "Das Gedicht hat vier Strophen mit je vier Versen. Das Metrum ist ein fünfhebiger Jambus. In Vers 1 und 3 gibt es weibliche Kadenzen und in Vers 2 und 4 männliche Kadenzen. Außerdem gibt es in Vers 7 ein Enjambement.",
          strong: "Die strenge äußere Form aus vier vierzeiligen Strophen im gleichmäßigen fünfhebigen Jambus mit wechselnden weiblichen und männlichen Kadenzen erzeugt zunächst den Eindruck von Ruhe und Stabilität. Umso stärker wirkt der formale Bruch in der zweiten Strophe: Durch das harte Enjambement von Vers 7 zu Vers 8 („...“) wird der harmonische Sprachfluss abrupt zerrissen, was den plötzlichen Einbruch der Angst im lyrischen Ich rhythmisch spürbar macht.",
          reason: "Metrum, Kadenz und Enjambement entfalten im Abitur erst dann ihren analytischen Wert, wenn gezeigt wird, welches Spannungsverhältnis sie zum Gedichtinhalt aufbauen."
        }
      ],
      checklist: [
        "Wird durchgehend präzise vom „lyrischen Ich“ (oder der Sprecherinstanz) statt vom Autor gesprochen?",
        "Sind Strophenbau, Reimschema, Metrum, Kadenzen und Rhythmus funktional mit dem Inhalt verknüpft?",
        "Werden Bildfelder (Metaphern, Personifikationen, Symbole, Chiffren) präzise mit Versangaben (V. ...) gedeutet?",
        "Beim Gedichtvergleich: Erfolgt der Vergleich kriteriengeleitet nach übergeordneten Vergleichsaspekten?",
        "Wurden epochenspezifische Merkmale (z. B. Barock, Aufklärung, Romantik, Expressionismus, Moderne) fundiert eingebunden?"
      ]
    },

    {
      id: "bg-typ4-eroerterung-literarisch",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 4",
      title: "14. BG Abitur: Erörterung literarischer Texte (Außentext-Analyse & Werkbezogene Erörterung)",
      examRelevance: "Abitur-Aufgabenart in Baden-Württemberg: Einen literaturwissenschaftlichen, essayistischen oder publizistischen Außentext (Sekundärtext / Zitat) zu einem literarischen Werk oder Thema kriterienorientiert erfassen und dessen Thesen anschließend am literarischen Werk (Pflichtlektüre) kritisch erörtern.",
      profile: {
        tempus: "Präsens; Wiedergabe der Außentext-Positionen strikt im Konjunktiv I (indirekte Rede)",
        stil: "Analytisch-argumentierend, Verbindung von Sachtextanalyse (Teil 1) und textgestützter literarischer Argumentation (Teil 2)",
        umfang: "1. Einleitung (Außentext + Bezugswerk vorstellen), 2. Strukturierte Analyse der Aussagen des Außentextes, 3. Überleitung, 4. Kritische Erörterung der Thesen am literarischen Werk (Zustimmung, Einschränkung, Gegenbelege aus der Lektüre), 5. Fazit"
      },
      rules: [
        "Verstehe das Zusammenspiel von **Sekundärtext (Außentext)** und **Primärtext (Pflichtlektüre)**: Der vorgelegte Außentext stellt eine bestimmte Lesart, These oder Bewertung eines literarischen Werks (oder Figurentyps) auf. Deine Aufgabe ist es zu prüfen, inwieweit diese These dem literarischen Werk gerecht wird!",
        "Teil 1 (Erfassung des Außentextes): Arbeite die Hauptthese und den Argumentationsgang des Außentextes strukturiert, in eigenen Worten und im **Konjunktiv I** heraus.",
        "Teil 2 (Literarische Erörterung): Überprüfe die Thesen des Außentextes Schritt für Schritt am literarischen Werk! Wo trifft die Einschätzung des Außentext-Autors zu (belegt durch konkrete Szenen, Figurenhandlungen und Zitate aus der Pflichtlektüre)? Wo greift seine These zu kurz oder übersieht widersprüchliche Facetten des Werks?",
        "Fälle am Schluss ein differenziertes Gesamturteil über die Tragfähigkeit der im Außentext vertretenen Position."
      ],
      structureTable: {
        headers: ["Prüfungsteil", "Was wird im Abitur verlangt?", "Formulierungshilfen für die literarische Erörterung"],
        rows: [
          ["1. Einleitung", "Vorstellung des Außentextes (Autor, Titel, Jahr, Kernthese) und Anknüpfung an das literarische Bezugswerk", "In seinem essayistischen Beitrag „[Titel]“ ([Jahr]) vertritt [Autor des Außentextes] die provokante These, dass [Werk / Figurentyp] vor allem durch ... bestimmt sei. Im Folgenden soll nach einer Analyse seiner Argumentation überprüft werden, inwieweit diese Deutung auf [Autor der Pflichtlektüre]s Werk „[Titel]“ zutrifft."],
          ["2. Analyse des Außentextes", "Kriterienorientierte Darstellung der Thesen und Begründungen des Außentextes im Konjunktiv I", "Zunächst legt der Verfasser dar, dass ... (vgl. Z. ...). Zur Begründung führt er an, literarische Figuren dieser Epoche seien ... (vgl. Z. ...). Abschließend gelangt er zu dem Schluss, ..."],
          ["3. Erörterung Teil A: Bestätigende Werkbefunde", "Aspekte des Außentextes, die sich am literarischen Werk belegen lassen", "Bezieht man die Thesen des Verfassers auf „[Werk]“, so erweist sich seine Beobachtung in Bezug auf ... als durchaus treffend: Exemplarisch zeigt sich dies in der Szene ..., in der der Protagonist ..."],
          ["4. Erörterung Teil B: Einschränkung & Gegenargumente aus dem Werk", "Facetten des literarischen Werks aufzeigen, die der Außentext verkürzt oder ausblendet", "Allerdings greift die Einschätzung des Autors zu kurz, wenn er behauptet, die Figur handle ausschließlich aus ... Hierbei bleibt unberücksichtigt, dass im zweiten Teil des Werks ... deutlich wird."],
          ["5. Schluss (Synthese)", "Differenziertes Gesamturteil über die Gültigkeit der Außentext-These für das Werk", "Zusammenfassend lässt sich festhalten, dass [Autor des Außentextes] zwar einen wesentlichen Teilaspekt des Werks erfasst, der Vielschichtigkeit der Figurenkonzeption jedoch nur teilweise gerecht wird."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Literarische Erörterung: Allgemeine Meinungsäußerung vs. Werkgeleitete Überprüfung einer Außentext-These",
          weak: "Der Autor des Sachtextes sagt, dass der Protagonist selbst an seinem Untergang schuld ist. Ich finde auch, dass jeder für sein Leben selbst verantwortlich ist. In dem Buch macht die Hauptfigur viele Fehler.",
          strong: "Der These des Rezensenten, der Protagonist trage die alleinige Verantwortung für sein Scheitern (vgl. Z. 18 f.), lässt sich mit Blick auf die soziale Milieuschilderung des Romans nur bedingt zustimmen: Zwar trifft die Figur im dritten Kapitel eine verhängnisvolle Fehlentscheidung, doch zeigt bereits die Exposition, wie stark ihr Handlungsspielraum durch ökonomische Abhängigkeit und gesellschaftliche Vorurteile begrenzt ist.",
          reason: "Bei der Erörterung literarischer Texte wird nicht über das Leben allgemein philosophiert, sondern mit präzisen Textbefunden aus dem literarischen Werk für oder gegen die Deutungsthese des Außentextes argumentiert."
        }
      ],
      checklist: [
        "Sind in Teil 1 die Hauptthese und der Argumentationsgang des Außentextes neutral und im Konjunktiv I herausgearbeitet?",
        "Wird in Teil 2 jede These des Außentextes konkret am literarischen Werk (Szenen, Figuren, Motive) überprüft?",
        "Beziehst du sowohl stützende als auch relativierende/widersprechende Textstellen der Pflichtlektüre ein?",
        "Bleibt deine Argumentation konsequent auf das literarische Werk bezogen (statt in eine allgemeine Sacherörterung abzudriften)?",
        "Mündet der Schluss in ein abgewogenes Urteil über die Erklärungskraft des Außentextes?"
      ]
    },

    {
      id: "bg-typ5-pragmatische-texte",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 5",
      title: "15. BG Abitur: Analyse und Erörterung pragmatischer Texte (Sachtextanalyse & Erörterung)",
      examRelevance: "Klassische Abitur-Aufgabenart am Beruflichen Gymnasium BW: Einen komplexen, meinungsbildenden Sachtext (Essay, Rede, Kommentar, kultur- oder gesellschaftskritischer Fachtext) in seiner Argumentations- und Sprachstruktur analysieren und die Position des Autors anschließend fundiert erörtern.",
      profile: {
        tempus: "Präsens; Wiedergabe von Autoraussagen im Analyseteil strikt im Konjunktiv I (bzw. Konjunktiv II als Ersatzform)",
        stil: "Teil 1 (Analyse): Analytisch-distanziert, Beschreibung von Argumentationsstrategie und Rhetorik. Teil 2 (Erörterung): Dialektisch-abwägend auf wissenschaftspropädeutischem Niveau",
        umfang: "1. Einleitung (TATTE + Intention), 2. Analyse des Argumentationsgangs & der Argumenttypen, 3. Analyse der sprachlich-rhetorischen Leserlenkung, 4. Kritische Erörterung der Autorposition & weiterführender Aspekte, 5. Synthese"
      },
      rules: [
        "Strikte Trennung von Analyse und Erörterung: Im Analyseteil bewertest du die Thesen noch nicht inhaltlich, sondern untersuchst neutral, *was* der Autor behauptet, *wie* er seine Argumentation aufbaut und *mit welchen sprachlichen Mitteln* er die Leserschaft lenkt.",
        "Bestimme die **Argumenttypen** präzise: Faktenargument (Statistik, historische Daten), Autoritätsargument (Expertenzitat, Studie), normatives Argument (ethische/gesellschaftliche Wertmaßstäbe), Analogieargument (Vergleich) oder Erfahrungsargument.",
        "Untersuche die **sprachlich-rhetorische Strategie**: Wortwahl (Hochwert-/Abwertwörter, Fachsprache, Metaphorik), Satzbau (Parataxe vs. Hypotaxe, rhetorische Fragen, Klimax, Antithese) und Sprecherhaltung (polemisch, appellativ, sachlich-abwägend, ironisch).",
        "Im **Erörterungsteil**: Prüfe zunächst kritisch die Schlüssigkeit und Vollständigkeit der Autor-Argumentation (Kritik an Verkürzungen, einseitigen Prämissen oder veralteten Annahmen) und entfalte anschließend eine eigenständige Pro- und Contra-Abwägung mit klarem Gesamturteil (Synthese)."
      ],
      structureTable: {
        headers: ["Prüfungsabschnitt", "Analytische & argumentative Anforderung", "Formulierungshilfen für das Abitur"],
        rows: [
          ["1. Einleitung (TATTE & Intention)", "Titel, Autor, Textsorte, Thema, Erscheinungsjahr/-medium + Hauptthese und Wirkungsabsicht", "In dem [Textsorte] „[Titel]“, erschienen am [Datum] in [Medium], setzt sich [Autor] kritisch mit ... auseinander. Der Verfasser verfolgt die Intention, die Leserschaft für ... zu sensibilisieren und für ... zu plädieren."],
          ["2. Analyse der Argumentationsstruktur", "Entfaltung des Gedankengangs nach Sinnabschnitten, Bestimmung von Thesen, Argumenttypen und Belegen (Konjunktiv I)", "Seinen Argumentationsgang eröffnet der Autor mit einer provokanten Zustandsbeschreibung (Z. 1–14): Er vertritt die These, dass ... Zur Untermauerung zieht er im Folgenden ein Autoritätsargument heran, indem er auf die Forschungsergebnisse von ... verweist (vgl. Z. 19 ff.)."],
          ["3. Analyse der sprachlich-rhetorischen Mittel", "Funktionale Deutung von Bildsprache, Satzbau, Wortwahl und Tonfall für die Leserlenkung", "Sprachlich stützt der Verfasser seine Kritik durch eine durchgehende Krankheitsmetaphorik („...“, Z. X), wodurch die gesellschaftliche Entwicklung als akut bedrohlich markiert wird. Zudem zwingen antithetische Parallelismen (Z. Y) die Rezipienten dazu, ..."],
          ["4. Erörterung: Prüfung der Autorposition & Erweiterung", "Kritische Würdigung der Autorthesen + eigene Pro- und Contra-Argumentation", "In der kritischen Auseinandersetzung mit [Autor]s Position ist zunächst anzuerkennen, dass ... Gleichwohl greift seine Argumentation in einem entscheidenden Punkt zu kurz: Er blendet aus, dass ... Demgegenüber lässt sich anführen, dass ..."],
          ["5. Schluss (Synthese)", "Differenziertes Gesamturteil & Ausblick", "Wägt man die Tragfähigkeit der im Text entwickelten Thesen gegen die genannten Gegenargumente ab, so gelangt man zu dem Ergebnis, dass ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Argumentationsanalyse: Reine Inhaltswiedergabe vs. Strukturelle Analyse der Argumentationsstrategie",
          weak: "In Zeile 15 bis 30 sagt der Autor, dass soziale Medien die Demokratie gefährden. Dann nennt er eine Studie der Universität Oxford und sagt, dass Algorithmen immer nur extreme Meinungen zeigen.",
          strong: "Im zweiten Sinnabschnitt (Z. 15–30) untermauert der Verfasser seine Hauptthese einer demokratiegefährdenden Polarisierung durch eine Kausalkette: Zunächst erläutert er die Funktionsweise algorithmischer Filterblasen, wonach extremistische Inhalte systematisch bevorzugt würden (vgl. Z. 18–22). Um dieser Diagnose wissenschaftliche Glaubwürdigkeit zu verleihen, stützt er sie anschließend auf ein empirisches Fakten- und Autoritätsargument unter Berufung auf eine Studie der Universität Oxford (vgl. Z. 24 ff.).",
          reason: "In der Abitur-Sachtextanalyse wird nicht nur referiert, *was* im Text steht, sondern mit präzisen Verben (*untermauern, stützen, entkräften*) beschrieben, *welche argumentative Funktion* jeder Abschnitt im Textganzen erfüllt."
        }
      ],
      checklist: [
        "Enthält die Einleitung alle Basisdaten, das Kernthema sowie die Hauptthese und Intention des Autors?",
        "Wird im Analyseteil nicht nur der Inhalt, sondern die genaue Argumentationsstrategie (Thesen, Argumenttypen, Belege) im Konjunktiv I rekonstruiert?",
        "Sind sprachlich-rhetorische Gestaltungsmittel im Dreischritt (Mittel + Zitatbeleg + Funktion für die Leserlenkung) analysiert?",
        "Ist der Analyseteil vollständig frei von persönlichen Wertungen?",
        "Setzt sich der Erörterungsteil erst konkret mit den Stärken und Schwächen der Autorposition auseinander, bevor eigene weiterführende Argumente abgewogen werden?"
      ]
    },

    {
      id: "bg-typ6-materialgestuetzt-argumentierend",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 6",
      title: "16. BG Abitur: Materialgestütztes Verfassen argumentierender Texte (Kommentar, Leitartikel, Rede)",
      examRelevance: "Abitur-Aufgabenart in Baden-Württemberg: Auf Grundlage eines Materialdossiers (Sachtexte, Statistiken/Diagramme, Zitate, Karikaturen/Fallbeispiele) einen eigenen argumentierenden Zieltext (meist einen journalistischen Kommentar, Leitartikel oder Redebeitrag) für ein definiertes Publikum verfassen.",
      profile: {
        tempus: "Präsens (mit Rückgriffen ins Perfekt/Präteritum für Studien & historische Entwicklungen)",
        stil: "Pointiert-argumentierend, adressaten- und textsortengerecht (journalistischer Kommentarstil mit klarer eigener Position und thematischer Materialsynthese)",
        umfang: "Eigenständige Überschrift (+ Untertitel/Lead), Einstieg mit Aufhänger, Hauptteil mit thematisch vernetzter Pro-/Contra-Argumentation aus Materialien & eigenem Vorwissen, Schluss"
      },
      rules: [
        "Beachte die **kommunikative Situierung** der Aufgabe: Welche Textsorte wird verlangt (z. B. Kommentar für eine überregionale Tageszeitung, Beitrag für ein Jugendmagazin, Eröffnungsrede)? Wer sind deine Adressaten? Dein Sprachstil und deine Überschrift müssen exakt dazu passen!",
        "Im **Kommentar / argumentierenden Beitrag** vertrittst du eine klare eigene Position, setzt dich aber auf hohem Niveau dialektisch mit Gegenpositionen aus dem Dossier auseinander.",
        "**Materialsynthese statt Einzelabhandlung**: Arbeite niemals Material 1, Material 2, Material 3 nacheinander ab! Ordne deinen Hauptteil nach **eigenen Argumentationsschwerpunkten** und verknüpfe innerhalb eines Absatzes z. B. eine Zahl aus der Statistik (M 2) mit einem Expertenzitat (M 4) und deinem eigenen Unterrichtswissen!",
        "Journalistisch-fachliche Quellenreferenz: Zitiere im Kommentar nicht wie in einer Klausuranalyse mit bloßen Zeilennummern ohne Kontext, sondern nenne Autor, Funktion oder Institution im Fließtext und setze den Materialverweis in Klammern: „Wie der Medienwissenschaftler Prof. X betont (M 3), ...“ oder „Nach Angaben des Statistischen Bundesamtes aus dem Jahr 2025 (M 2)...“"
      ],
      structureTable: {
        headers: ["Bauteil des Kommentars / Zieltextes", "Anforderung & Umsetzung im Abitur", "Formulierungshilfen zur Materialsynthese"],
        rows: [
          ["Überschrift & Lead / Aufhänger", "Pointierter Titel + Untertitel; Einstieg über ein aktuelles Phänomen, Paradoxon oder Fallbeispiel aus M 1 + eigene Leitfrage/Position", "Titel: „[Pointierte Überschrift]“ – Warum ... kein Randproblem mehr ist.\nEin Blick in aktuelle Debatten zeigt ein deutliches Paradoxon: ..."],
          ["Hauptteil Block 1: Problemanalyse & Fakten", "Statistiken/Grafiken (M 2) auswerten und mit Ursachenanalysen (M 3) verknüpfen", "Wie aus der jüngsten Erhebung des Instituts ... (M 2) hervorgeht, ist der Anteil ... innerhalb weniger Jahre um ... Prozent gestiegen. Diesen Befund führt die Soziologin ... (M 3) vor allem darauf zurück, dass ..."],
          ["Hauptteil Block 2: Auseinandersetzung mit Gegenpositionen", "Einwände aus den Materialien (z. B. M 4) aufgreifen und mithilfe anderer Quellen (M 5) sowie eigenem Wissen entkräften", "Kritiker einer Regulierung wenden zwar mit dem Verband ... (M 4) ein, dass ... Dieser Argumentation hält jedoch ... (M 5) zu Recht entgegen, dass ... Hinzu kommt aus gesellschaftlicher Perspektive, dass ..."],
          ["Schluss (Fazit & Appell)", "Rückbogen zum Einstieg (Rahmenbildung), pointiertes Schlussurteil und Ausblick", "Es greift daher zu kurz, wenn ... Nur durch ein Zusammenspiel von ... und ... lässt sich erreichen, dass ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Materialeinbindung im Kommentar: Klausurhaftes Abhaken vs. Journalistische Materialsynthese",
          weak: "In Material 1 steht in Zeile 5, dass Sprache sich verändert. In Material 2 sieht man eine Statistik von 2024. In Material 3 sagt Herr Müller in Zeile 12, dass Anglizismen gut sind.",
          strong: "Dass der Sprachwandel längst den beruflichen Alltag erreicht hat, zeigt nicht zuletzt die repräsentative Umfrage des Instituts für Deutsche Sprache aus dem Jahr 2024 (M 2), nach der über 60 Prozent der Befragten täglich englische Fachbegriffe nutzen. Während Sprachpuristen darin einen Verlust kultureller Identität beklagen (vgl. M 1), verweist der Linguist Dr. Müller (M 3) überzeugend darauf, dass Lehnwörter die Ausdrucksfähigkeit einer Sprache seit Jahrhunderten bereichern.",
          reason: "Im materialgestützten Kommentar werden die Quellen mit Namen/Institution vorgestellt und entlang einer kontroversen Fragestellung flüssig miteinander ins Gespräch gebracht."
        }
      ],
      checklist: [
        "Besitzt dein Text eine eigenständige, textsortengerechte Überschrift (ggf. mit Untertitel)?",
        "Sind Rolle, Textsorte (z. B. Kommentar) und Adressatenbezug sprachlich durchgehend getroffen?",
        "Wurden die Materialien thematisch vernetzt (Materialsynthese) statt der Reihe nach abgearbeitet?",
        "Werden die Quellen im Fließtext namentlich/institutionell benannt und mit (M 1, M 2...) nachgewiesen?",
        "Hast du über das Dossier hinaus eigenes Fach- und Hintergrundwissen eingebracht und eine klare eigene Position vertreten?"
      ]
    },

    {
      id: "bg-typ7-materialgestuetzt-informierend",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 7",
      title: "17. BG Abitur: Materialgestütztes Verfassen informierender Texte (Fachbeitrag, Informationsartikel)",
      examRelevance: "Eigenständige Abitur-Aufgabenart in Baden-Württemberg: Auf Grundlage eines Materialpakets einen sachlich-informierenden, adressatengerechten Zieltext (z. B. Informationsbeitrag für ein Themenheft, Handbuchartikel, Einführungsbeitrag für eine Tagung) verfassen.",
      profile: {
        tempus: "Präsens (historische Hintergründe im Präteritum/Perfekt)",
        stil: "Sachlich-informierend, erklärend, präzise, objektiv und adressatenorientiert (Zwischenüberschriften zur Leserführung empfohlen)",
        umfang: "Hauptüberschrift, orientierender Vorspann (Lead), thematisch gegliederter Hauptteil mit Zwischenüberschriften unter Einbezug ALLER Materialien, zusammenfassender Schluss"
      },
      rules: [
        "Wichtigster Unterschied zum argumentierenden Schreiben (Aufgabenart 6): Beim **informierenden Schreiben** steht **NICHT deine eigene Meinung oder eine Überzeugungsabsicht** im Vordergrund, sondern die sachliche, strukturierte, verständliche und neutrale Darstellung eines komplexen Themengebiets für deine Zielgruppe!",
        "**Vollständigkeitsgebot**: Alle im Dossier bereitgestellten Materialien (Texte, Diagramme, Tabellen, Definitionen) müssen ausgewertet und an passender Stelle in deinen Informationstext integriert werden!",
        "Bestehen zwischen zwei Materialien unterschiedliche wissenschaftliche oder gesellschaftliche Positionen, referierst du diese Kontroverse **neutral und ausgewogen im Konjunktiv I** („Während in der Forschung einerseits betont wird, dass ..., verweisen andere Studien darauf, dass ...“).",
        "Nutze **aussagekräftige Zwischenüberschriften**, Definitionen von Fachbegriffen und anschauliche Erklärungen von Statistikdaten, um den Lesenden eine schnelle Orientierung zu ermöglichen."
      ],
      structureTable: {
        headers: ["Bauteil des Informationstextes", "Funktion & Anforderung", "Formulierungshilfen für informierende Zieltexte"],
        rows: [
          ["Titel & Vorspann (Lead)", "Klarer Sachtitel + Untertitel; Vorspann fasst das Thema und die Relevanz für die Leserschaft in 3–4 Sätzen zusammen", "Titel: „[Sachthema]: Grundlagen, Entwicklungen und aktuelle Perspektiven“\nVorspann: Das Phänomen ... gewinnt in Wissenschaft und Alltag zunehmend an Bedeutung. Der folgende Beitrag gibt einen Überblick über Begriff, historische Entwicklung und aktuelle Forschungsdiskussionen."],
          ["Abschnitt 1 (mit Zwischenüberschrift): Begriff & Grundlagen", "Definitionen aus den Materialien und eigenem Fachwissen verständlich einführen", "Unter dem Begriff „...“ versteht man im Allgemeinen ... (vgl. M 1). Charakteristisch hierfür sind vor allem drei Merkmale: ..."],
          ["Abschnitt 2 (mit Zwischenüberschrift): Zahlen & Entwicklungen", "Statistiken, Tabellen und Schaubilder (z. B. M 2, M 3) sachlich auswerten und einordnen", "Einen präzisen Einblick in die quantitative Entwicklung liefert die Statistik des ... (M 2): Zwischen [Jahr] und [Jahr] veränderte sich ... von ... auf ... Besonders auffällig ist dabei, dass ..."],
          ["Abschnitt 3 (mit Zwischenüberschrift): Forschungsstand & Debatte", "Unterschiedliche Erklärungsansätze oder Streitpunkte aus den Materialien neutral gegenüberstellen", "In der Fachdiskussion wird dieser Trend unterschiedlich bewertet: Während [Experte A] (M 4) die Chancen für ... hervorhebt, gibt [Expertin B] (M 5) zu bedenken, dass ..."],
          ["Schlussabschnitt: Zusammenfassung & Ausblick", "Bündelung der Kerninformationen und Blick auf offene Zukunftsfragen (ohne subjektiven Appell)", "Zusammenfassend zeigt sich, dass ... Für die zukünftige Entwicklung wird vor allem entscheidend sein, wie ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Informierendes vs. Argumentierendes Schreiben: Subjektive Wertung vs. Neutrale Darstellung einer Kontroverse",
          weak: "Meiner Meinung nach hat Autor A in Material 4 völlig recht, und die Kritik in Material 5 ist übertrieben. Wir müssen deshalb sofort handeln!",
          strong: "Hinsichtlich der langfristigen Auswirkungen gehen die Einschätzungen in der Fachwelt auseinander: Einerseits wird mit Verweis auf Effizienzgewinne argumentiert, das Verfahren entlaste bestehende Strukturen erheblich (M 4). Andererseits weisen ethische Gutachten darauf hin, dass Fragen des Datenschutzes und der sozialen Teilhabe bislang noch nicht abschließend geklärt seien (M 5).",
          reason: "Ein informierender Zieltext klärt die Leserschaft neutral und mehrperspektivisch über den Sachstand und bestehende Kontroversen auf, statt selbst Partei zu ergreifen."
        }
      ],
      checklist: [
        "Ist der gesamte Text streng sachlich, neutral und informierend (ohne persönliche Meinungsäußerung) gehalten?",
        "Gliedern ein orientierender Vorspann (Lead) und aussagekräftige Zwischenüberschriften den Beitrag für die Zielgruppe?",
        "Wurden Informationen aus sämtlichen bereitgestellten Materialien thematisch geordnet verarbeitet?",
        "Werden Fachbegriffe und statistische Kennzahlen adressatengerecht erklärt und eingeordnet?",
        "Werden kontroverse Positionen aus den Materialien neutral im Konjunktiv I gegenübergestellt?"
      ]
    },

    {
      id: "bg-typ8-essay",
      level: 4,
      tracks: ["BG"],
      context: "all",
      badgeTrack: "BG (EG / BTG / SG) • Abitur Aufgabenart 8",
      title: "18. BG Abitur: Der Essay (Dossiergestütztes essayistisches Schreiben)",
      examRelevance: "Anspruchsvolle Abitur-Aufgabenart in Baden-Württemberg: Ausgehend von einem Dossier kürzerer Impulstexte oder Materialien eine kulturelle, gesellschaftliche, ethische oder sprachphilosophische Fragestellung in der offenen, geistreich-abwägenden Form eines Essays reflektieren.",
      profile: {
        tempus: "Präsens (mit flexiblen Zeitwechseln für historische/kulturelle Beispiele)",
        stil: "Reflektiert, gedanklich beweglich, sprachlich-rhetorisch anspruchsvoll (Metaphern, Antithesen, Paradoxien, Fragen), subjektiv geprägt, aber argumentativ fundiert",
        umfang: "Origineller Titel, gedanklicher Einstieg, mehrperspektivischer Hauptteil (Spaziergang durch das Thema mit rotem Faden), offener oder pointierter Schlussbogen"
      },
      rules: [
        "Was unterscheidet den **Essay** von einer klassischen Erörterung? Während die Erörterung ein Problem nach einem starren Pro-Contra-Schema endgültig zu entscheiden versucht, ist der Essay ein **gedanklicher Versuch** (von franz. *essai* = Versuch): Du beleuchtest ein Thema aus überraschenden Perspektiven, hinterfragst scheinbare Selbstverständlichkeiten, stellst Fragen und nimmst die Lesenden mit auf deinen Denkweg!",
        "**Subjektivität auf hohem Bildungsniveau**: Im Essay ist eine persönliche Handschrift ausdrücklich erwünscht – jedoch nicht als flaches Alltagsgeplauder („Ich finde halt...“), sondern gestützt auf Kultur-, Literatur-, Geschichts- und Alltagswissen sowie die Impulse des Dossiers.",
        "**Umgang mit dem Dossier**: Du musst im Essay NICHT alle Materialien des Dossiers pflichtgemäß zusammenfassen! Die Materialien dienen als **Denkanstöße, Zitatgeber oder Reibungsflächen**, die du frei und elegant in deinen Gedankengang einflechtest.",
        "**Roter Faden trotz Offenheit**: Auch ein Essay braucht eine klare innere Kohärenz. Verbinde deine Absätze durch leitmotivische Fragen, Begriffsreflexionen oder wiederkehrende Bilder."
      ],
      structureTable: {
        headers: ["Phase des Essays", "Gestaltungsprinzip im Abitur", "Rhetorische & essayistische Einstiegsimpulse"],
        rows: [
          ["Titel & Einstieg", "Neugier weckender, oft doppeldeutiger oder fragender Titel; Einstieg über ein Paradoxon, eine Alltagsbeobachtung, eine Begriffsbedeutung oder ein Zitat aus dem Dossier", "Titel: „Vom Glück der Ungewissheit“ / „Die vermessene Zeit“\nEinstieg: Wer heute von ... spricht, meint meist das Gegenteil dessen, was der Begriff einst bedeutete. / Es gibt Wörter, die klingen wie ein Versprechen und wirken wie ein Befehl: ..."],
          ["Hauptteil: Perspektivenwechsel & Begriffsreflexion", "Begriff schärfen, historische, literarische oder philosophische Bezüge herstellen, Impulse aus dem Dossier aufgreifen und weiterdenken", "Betrachtet man das Phänomen aus der Distanz, so fällt ein eigentümlicher Widerspruch ins Auge: ... / Schon [Autor/Philosoph aus Dossier] wies darauf hin, dass „...“ (M 2). Doch lässt sich dieser Gedanke in einer digitalisierten Gegenwart noch halten?"],
          ["Hauptteil: dialektische Wendung & Gedankenexperiment", "Gegenpositionen durchspielen, eigene Annahmen selbstkritisch hinterfragen („Was wäre, wenn...?“)", "Freilich ließe sich einwenden, dass ... Stellen wir uns für einen Moment das Gegenteil vor: Was bliebe von ..., wenn ...? Genau an dieser Bruchstelle zeigt sich ..."],
          ["Schluss (Pointe / Offene Frage)", "Rückgriff auf das Einstiegsbild (Rahmenkomposition); kein belehrender Zeigefinger, sondern eine pointierte Einsicht oder weiterführende Frage", "Vielleicht liegt die Antwort am Ende gar nicht in einem Entweder-oder. Wenn wir erkennen, dass ..., gewinnt das eingangs erwähnte Bild eine neue Bedeutung: ..."]
        ]
      },
      styleComparisons: [
        {
          aspect: "Erörterungs-Tonfall vs. Essayistischer Stil (Thema: Beschleunigung & Muße)",
          weak: "In diesem Aufsatz möchte ich erörtern, ob Muße heute noch wichtig ist. Zuerst nenne ich die Vorteile von Pausen, danach die Nachteile. In Material 1 steht, dass Menschen heute viel Stress haben.",
          strong: "Wir sparen heute täglich Stunden ein – durch schnelle Züge, sofortige Nachrichten und intelligente Algorithmen. Doch wohin verschwindet all die gesparte Zeit? Je effizienter wir den Tag vermessen, desto atemloser scheinen wir ihm hinterherzulaufen. Muße, einst wie bei Seneca der edelste Raum menschlicher Selbstbesinnung (vgl. M 1), gilt in der modernen Leistungsgesellschaft beinahe als verdächtiger Stillstand.",
          reason: "Der Essay verzichtet auf trockene Metakommunikation („In diesem Aufsatz möchte ich...“) und eröffnet den Gedankengang unmittelbar mit einem stilistisch geformten Paradoxon und der eleganten Einbindung des Dossier-Impulses."
        }
      ],
      checklist: [
        "Trägt dein Essay einen eigenständigen, gedanklich anregenden Titel?",
        "Verzichtet der Text auf schwerfällige Ankündigungen („Im Folgenden werde ich zuerst...“) zugunsten eleganter gedanklicher Übergänge?",
        "Wird das Thema aus verschiedenen Blickwinkeln (kulturell, gesellschaftlich, literarisch, philosophisch) beleuchtet?",
        "Sind ausgewählte Impulse oder Zitate aus dem Dossier organisch als Denkanstöße in den eigenen Gedankengang verwoben?",
        "Zeichnet sich der Text durch stilistische Prägnanz (Antithesen, Metaphern, rhetorische Fragen) und einen stimmigen Schlussbogen aus?"
      ]
    }
  ],

  /* Wissens-Checks zu den Grundregeln der Textarten & der 2BFS-Abschlussprüfung */
  exercises: [
    {
      id: "at-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "cloze_task",
      title: "Grundregeln-Check: Welche Zeitform (Tempus) gehört zu welcher Textart?",
      prompt: "Ordne jeder Textart die verbindliche Hauptzeitform und das passende formale Merkmal zu.",
      hint: "Wiederholbare Abläufe = Präsens. Abgeschlossene Vorfälle/Unfälle in der Vergangenheit = Präteritum.",
      items: [
        {
          textBefore: "1. Eine Vorgangsbeschreibung steht immer im",
          options: ["Präsens (Gegenwart)", "Präteritum (1. Vergangenheit)", "Futur II"],
          answer: "Präsens (Gegenwart)",
          textAfter: "."
        },
        {
          textBefore: "2. Ein sachlicher Unfall- oder Praktikumsbericht wird im",
          options: ["Präteritum (und Vorzeitiges im Plusquamperfekt)", "Präsens mit wörtlicher Rede", "Konjunktiv II"],
          answer: "Präteritum (und Vorzeitiges im Plusquamperfekt)",
          textAfter: "verfasst."
        },
        {
          textBefore: "3. Nach dem Komma der Anrede („Sehr geehrte Frau Müller,“) schreibt man das erste Wort der Nachricht",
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
      prompt: "Aus welchen drei Bausteinen muss jedes überzeugende Argument in einer Stellungnahme aufgebaut sein?",
      hint: "Denke an die drei B: Was behauptest du, warum gilt das, und wo sieht man das konkret?",
      options: [
        "1. Behauptung (These) – 2. Begründung (Warum ist das so?) – 3. Beispiel / Beleg (Wo zeigt sich das konkret?)",
        "1. Begrüßung – 2. Beschreibung – 3. Bitte um Rückmeldung",
        "1. Bauchgefühl – 2. Beschwerde – 3. Bewertung ohne Begründung",
        "1. Bericht im Präteritum – 2. Bildbeschreibung – 3. Briefform"
      ],
      answer: "1. Behauptung (These) – 2. Begründung (Warum ist das so?) – 3. Beispiel / Beleg (Wo zeigt sich das konkret?)",
      explanation: "Ein Argument überzeugt in Prüfungen nur dann vollständig, wenn auf die Behauptung (These) eine logische Begründung und ein anschauliches Beispiel bzw. ein Beleg folgen."
    },
    {
      id: "at-ex-3",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      type: "cloze_task",
      title: "Prüfungs-Check: Die 4 offiziellen Aufgabentypen der 2BFS-Abschlussprüfung (BW)",
      prompt: "Prüfe dein Wissen zu den offiziellen Anforderungen der 2BFS-Abschlussprüfung im Fach Deutsch (180 Minuten, Wahl 1 aus 4 Aufgaben).",
      hint: "Achte auf den Unterschied zwischen Stellungnahme und dialektischer Erörterung (Typ I), die Zweiteilung bei Typ II & III sowie Regieanweisungen bei Typ IV.",
      items: [
        {
          textBefore: "1. Bei Aufgabentyp I (Materialgestützte Stellungnahme) wird laut Erwartungshorizont",
          options: ["eine überzeugende Stellungnahme für den eigenen Standpunkt (mit Nutzung der Materialien UND eigenen Gedanken) verlangt – keine neutrale dialektische Erörterung", "nur eine reine Zusammenfassung der beigefügten Materialien ohne eigene Gedanken verlangt", "ein fiktives Gedicht ohne Bezug zu den Materialien verlangt"],
          answer: "eine überzeugende Stellungnahme für den eigenen Standpunkt (mit Nutzung der Materialien UND eigenen Gedanken) verlangt – keine neutrale dialektische Erörterung",
          textAfter: "."
        },
        {
          textBefore: "2. Bei Aufgabentyp II (Stellungnahme auf Grundlage eines Sachtextes) muss man im ersten Teil die Hauptaussagen des Textes",
          options: ["sachlich und neutral als Fließtext unter Berücksichtigung der indirekten Rede (Konjunktiv I) zusammenfassen", "sofort mit der eigenen persönlichen Meinung vermischen", "stichpunktartig im Präteritum abschreiben"],
          answer: "sachlich und neutral als Fließtext unter Berücksichtigung der indirekten Rede (Konjunktiv I) zusammenfassen",
          textAfter: ", bevor man im zweiten Teil selbst Stellung nimmt."
        },
        {
          textBefore: "3. Bei Aufgabentyp III (Textinterpretation Prosa oder Lyrik) besteht die Arbeit aus einer wertungsfreien Inhaltsangabe und einer Interpretation, in der sprachliche Mittel",
          options: ["mit Textstellen belegt und funktional (in ihrer Wirkung für den Inhalt) gedeutet werden", "nur ohne Zeilenangabe aufgezählt werden", "komplett ignoriert werden dürfen"],
          answer: "mit Textstellen belegt und funktional (in ihrer Wirkung für den Inhalt) gedeutet werden",
          textAfter: "."
        },
        {
          textBefore: "4. Wenn du bei Aufgabentyp IV (Gestaltendes Interpretieren) das „Szenische Schreiben“ (Dialogfortführung) wählst, musst du neben den Gefühlen beider Figuren unbedingt",
          options: ["die Satzzeichen der direkten Rede sowie Regieanweisungen (in Klammern) zur Gesprächssituation nutzen", "im indirekten Berichtsstil ohne wörtliche Rede schreiben", "eine Sachtextanalyse verfassen"],
          answer: "die Satzzeichen der direkten Rede sowie Regieanweisungen (in Klammern) zur Gesprächssituation nutzen",
          textAfter: "."
        }
      ],
      explanation: "Die vier offiziellen Aufgabentypen der 2BFS-Prüfung verlangen: Typ I = eigene These + Argumente aus Materialien & eigenen Gedanken; Typ II = 1. neutrale Zusammenfassung (Konjunktiv I) + 2. Stellungnahme mit Textbezug; Typ III = 1. Inhaltsangabe + 2. Interpretation (Situation/Titel, Figuren/lyrisches Ich, Aufbau, funktionale Sprachdeutung, Aussage); Typ IV = Perspektivwechsel (Tagebuch/Brief) oder Dialog mit Regieanweisungen."
    },
    {
      id: "at-ex-3b",
      level: 3,
      tracks: ["2BFS"],
      context: "all",
      type: "cloze_task",
      title: "Korrekturzeichen-Training (2BFS): Typische Aufsatzfehler erkennen und beheben",
      prompt: "Die Lehrkraft hat am Rand deines Aufsatzes ein offizielles Korrekturzeichen (`Sb`, `Bl`, `Bg`) notiert. Wähle jeweils die korrigierte Satzfassung aus, die den Mangel behebt!",
      hint: "Sb = Satzbau (Verbstellung im Nebensatz) | Bl = Fehlender Beleg (Zitat + Zeilenangabe) | Bg = Fehlende Begründung.",
      items: [
        {
          textBefore: "1. Randkorrektur [Sb – Satzbau] bei: *„Obwohl Tanja B. gerne Kaffee trinkt, sie lehnt das Pfandsystem ab.“* -> Richtige Korrektur:",
          options: ["„Obwohl Tanja B. gerne Kaffee trinkt, lehnt sie das Pfandsystem ab.“ (Verb folgt direkt nach dem Vorfeld-Nebensatz)", "„Obwohl Tanja B. trinkt gerne Kaffee, sie lehnt das Pfandsystem ab.“", "„Trotz Tanja B. gerne Kaffee trinkt, lehnt sie das Pfandsystem ab.“"],
          answer: "„Obwohl Tanja B. gerne Kaffee trinkt, lehnt sie das Pfandsystem ab.“ (Verb folgt direkt nach dem Vorfeld-Nebensatz)",
          textAfter: ""
        },
        {
          textBefore: "2. Randkorrektur [Bl – Fehlender Beleg] in der Interpretation bei: *„Ben fühlt sich auf der Treppe hilflos.“* -> Richtige Korrektur:",
          options: ["„Ben fühlt sich beim Hochtragen auf der Treppe hilflos, was im Vergleich „wie eine verdammte Braut“ (Z. 10) deutlich zum Ausdruck kommt.“", "„Ben fühlt sich auf der Treppe total hilflos und traurig.“", "„Im Text steht irgendwo, dass Ben hilflos ist.“"],
          answer: "„Ben fühlt sich beim Hochtragen auf der Treppe hilflos, was im Vergleich „wie eine verdammte Braut“ (Z. 10) deutlich zum Ausdruck kommt.“",
          textAfter: ""
        },
        {
          textBefore: "3. Randkorrektur [Bg – Fehlende Begründung] in der Stellungnahme bei: *„Ein generelles Verbot von Schönheitsoperationen für Jugendliche ist sinnvoll.“* -> Richtige Ergänzung:",
          options: ["„..., da Heranwachsende in der Pubertät die langfristigen körperlichen und seelischen Risiken eines solchen Eingriffs noch nicht zuverlässig abschätzen können.“", "„..., weil ich Operationen einfach nicht gut finde.“", "„..., und deshalb sollte man es verbieten.“"],
          answer: "„..., da Heranwachsende in der Pubertät die langfristigen körperlichen und seelischen Risiken eines solchen Eingriffs noch nicht zuverlässig abschätzen können.“",
          textAfter: ""
        }
      ],
      explanation: "1. Nach einem vorangestellten Nebensatz folgt im Hauptsatz sofort das gebeugte Verb („lehnt sie...“ -> behebt `Sb`). 2. Jede Deutung braucht ein Zitat mit Zeilenangabe (`Bl`). 3. Eine These muss durch ein sachliches Argument begründet werden (`Bg`)."
    },
    {
      id: "at-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "cloze_task",
      title: "Abitur-Check (BG): Die offiziellen Aufgabenarten im Deutsch-Abitur (BW) unterscheiden",
      prompt: "Ordne den Aufgabenarten des schriftlichen Deutsch-Abiturs am Beruflichen Gymnasium (EG, BTG, SG) ihre jeweils verbindliche Kernanforderung zu.",
      hint: "Achte auf den Unterschied zwischen Erörterung literarischer Texte (Außentext + Pflichtlektüre), Parabel-Interpretation (Bild-/Sachebene), informierendem vs. argumentierendem Schreiben und Essay.",
      items: [
        {
          textBefore: "1. Bei der „Erörterung literarischer Texte“ (Aufgabenart 4) analysiert man zunächst einen",
          options: ["literaturwissenschaftlichen oder essayistischen Außentext (im Konjunktiv I) und überprüft dessen Thesen anschließend kritisch am literarischen Werk (Pflichtlektüre)", "unbekannten Sachtext ohne Bezug zu einem literarischen Werk", "Gedichttext ausschließlich hinsichtlich des Metrums"],
          answer: "literaturwissenschaftlichen oder essayistischen Außentext (im Konjunktiv I) und überprüft dessen Thesen anschließend kritisch am literarischen Werk (Pflichtlektüre)",
          textAfter: "."
        },
        {
          textBefore: "2. Beim „Materialgestützten Verfassen informierender Texte“ (Aufgabenart 7) steht im Gegensatz zum argumentierenden Kommentar",
          options: ["nicht die eigene Meinung, sondern die neutrale, sachliche und adressatengerechte Aufbereitung aller Materialien (inkl. Darstellung von Kontroversen im Konjunktiv I) im Zentrum", "ein leidenschaftlicher persönlicher Appell unter Weglassung der Statistiken im Zentrum", "das freie Erfinden einer Kurzgeschichte im Zentrum"],
          answer: "nicht die eigene Meinung, sondern die neutrale, sachliche und adressatengerechte Aufbereitung aller Materialien (inkl. Darstellung von Kontroversen im Konjunktiv I) im Zentrum",
          textAfter: "."
        },
        {
          textBefore: "3. Bei der Interpretation einer Parabel (Aufgabenart 2: Kurzprosa) ist es zwingend erforderlich,",
          options: ["die wörtlich erzählte Bildebene systematisch auf die übertragene, philosophisch-existentielle oder gesellschaftliche Sachebene zu übertragen", "nur die äußere Handlung nachzuerzählen", "ein festes Reimschema und Metrum nachzuweisen"],
          answer: "die wörtlich erzählte Bildebene systematisch auf die übertragene, philosophisch-existentielle oder gesellschaftliche Sachebene zu übertragen",
          textAfter: "."
        },
        {
          textBefore: "4. Der dossiergestützte „Essay“ (Aufgabenart 8) unterscheidet sich von der strengen Erörterung dadurch, dass",
          options: ["das Thema gedanklich beweglich, mehrperspektivisch und stilistisch pointiert reflektiert wird, wobei das Dossier als Denkanstoß dient", "alle Materialien M 1 bis M 5 der Reihe nach stichpunktartig zusammengefasst werden müssen", "keinerlei eigene Gedanken oder Fragen formuliert werden dürfen"],
          answer: "das Thema gedanklich beweglich, mehrperspektivisch und stilistisch pointiert reflektiert wird, wobei das Dossier als Denkanstoß dient",
          textAfter: "."
        }
      ],
      explanation: "Die 8 Abitur-Aufgabenarten am BG verlangen präzise Differenzierung: 1. Interpretation im Kontext (Werkauszug + Werkvergleich), 2. Kurzprosa (Kurzgeschichte / Parabel mit Bild-Sachebene-Transfer), 3. Lyrik (Einzelgedicht / kriteriengeleiteter Gedichtvergleich), 4. Erörterung literarischer Texte (Außentext + Pflichtlektüre), 5. Analyse & Erörterung pragmatischer Texte, 6. Materialgestütztes argumentierendes Schreiben (Kommentar), 7. Materialgestütztes informierendes Schreiben (neutral-erklärend unter Einbezug aller Materialien), 8. Dossiergestützter Essay."
    }
  ]
};
