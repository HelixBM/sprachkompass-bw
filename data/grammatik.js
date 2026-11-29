/* ==========================================================================
   SprachKompass – Mathilde-Weber-Schule
   Grammatik-Module A1–A3 (Sprachlich gestuft von einfacher Sprache auf
   Stufe 1 bis zur Oberstufen-Fachsprache auf Stufe 4)
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

/* --------------------------------------------------------------------------
   MODUL A1: WORTARTEN
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.wortarten = {
  id: "wortarten",
  title: "Wortarten",
  kicker: "Grammatik",
  description: "Wörter haben im Satz unterschiedliche Aufgaben. Hier lernst du Schritt für Schritt, wie du Wortarten sicher erkennst.",

  theory: [
    /* STUFE 1: Einfache, klare Sprache ohne unnötige Fachbegriffe */
    {
      id: "wa-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Die 4 wichtigsten Wortarten: Nomen, Artikel, Verb und Adjektiv",
      rule: "Fast jeder Satz besteht aus diesen vier Grundbausteinen:\n• Nomen (Namenwörter) bezeichnen Menschen, Dinge oder Ideen. Man schreibt sie immer groß.\n• Artikel (Begleiter) stehen vor dem Nomen: der, die, das oder ein, eine.\n• Verben (Tuwörter) sagen, was jemand tut oder was passiert.\n• Adjektive (Wiewörter) beschreiben, wie jemand oder etwas ist.",
      workedExample: {
        sentence: "„Der schnelle Bus fährt.“",
        steps: [
          "Schritt 1 (Artikel & Nomen suchen): „Der“ ist der Begleiter (Artikel) zum großgeschriebenen Ding „Bus“ (Nomen).",
          "Schritt 2 (Wie-Frage für das Adjektiv): Wie ist der Bus? -> „schnelle“ (Adjektiv, steht zwischen Artikel und Nomen).",
          "Schritt 3 (Verb-Probe): Was tut der Bus? -> „fährt“ (Verb: ich fahre, er fährt)."
        ]
      },
      probe: "Drei einfache Tests:\n1. Nomen-Test: Kannst du der, die oder das davor setzen? (der Tisch, die Schule, das Buch)\n2. Verb-Test: Kannst du ich, du oder er/sie davor setzen? (ich lerne, du lernst, sie lernt)\n3. Adjektiv-Test: Frage „Wie ist es?“ und mache den Vergleichstest (schnell – schneller – am schnellsten).",
      table: {
        headers: ["Wortart", "Frage / Merkmal", "Beispiele"],
        rows: [
          ["Nomen (Namenwort)", "Wer oder was? Wird immer großgeschrieben.", "der Schüler, die Pause, das Heft, die Hilfe"],
          ["Artikel (Begleiter)", "Steht vor dem Nomen.", "Bestimmt: der, die, das | Unbestimmt: ein, eine"],
          ["Verb (Tuwort)", "Was tut jemand? Verändert seine Endung.", "lernen, schreiben, kochen, helfen, sein"],
          ["Adjektiv (Wiewort)", "Wie ist etwas?", "neu, freundlich, pünktlich, warm, gesund"]
        ]
      },
      examples: [
        { context: "all", text: "Die neue Schülerin (Artikel + Adjektiv + Nomen) schreibt (Verb) einen kurzen Text (Artikel + Adjektiv + Nomen)." }
      ]
    },

    /* STUFE 2: Verständliche Schulsprache (AVDual / Einstieg 2BFS) */
    {
      id: "wa-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Verbgruppen (Voll-, Hilfs-, Modalverb), Pronomen und Präpositionen",
      rule: "Oft stehen zwei Verben in einem Satz. Dann hilft ein Hilfsverb (haben, sein, werden) oder ein Modalverb (müssen, können, dürfen, wollen, sollen) dem Hauptverb (Vollverb).\nPronomen (Fürwörter wie er, sie, mein, dieser) ersetzen oder begleiten ein Nomen, damit du nicht immer dasselbe Wort wiederholen musst.\nPräpositionen (Verhältniswörter wie mit, nach, für, ohne, in, auf) zeigen Ort, Zeit oder Grund an und bestimmen den Fall des nächsten Nomens.",
      probe: "So unterscheidest du Präpositionen mit dem 3. Fall (Dativ) und 4. Fall (Akkusativ):\n• Nach aus, bei, mit, nach, seit, von, zu folgt immer der 3. Fall (Wem? -> mit dem Bus, nach der Pause).\n• Nach durch, für, gegen, ohne, um folgt immer der 4. Fall (Wen oder was? -> für den Beruf, ohne den Schlüssel).\n• Bei in, an, auf, über, unter, vor, hinter, neben, zwischen gilt: Frage „Wo?“ = 3. Fall (im Raum) | Frage „Wohin?“ = 4. Fall (in den Raum).",
      table: {
        headers: ["Wortart", "Aufgabe im Satz", "Wichtige Wörter"],
        rows: [
          ["Hilfsverb", "Bildet zusammengesetzte Zeiten (z. B. ich habe gelernt) und das Passiv", "haben, sein, werden"],
          ["Modalverb", "Drückt aus, ob man etwas tun muss, kann, darf, soll oder will", "müssen, können, dürfen, sollen, wollen, mögen"],
          ["Pronomen (Fürwort)", "Steht für ein Nomen (Personalpronomen) oder zeigt Besitz an (Possessivpronomen)", "ich, dir, ihm, sie, wir | mein, dein, ihr, unser | dieser, jeder"],
          ["Präposition", "Steht vor einem Nomen und verlangt einen festen Fall (3. oder 4. Fall)", "mit, nach, bei, von, zu (3. Fall) | für, ohne, durch, gegen (4. Fall) | in, auf, an (Wo/Wohin?)"]
        ]
      },
      examples: [
        { context: "all", text: "Nach dem Unterricht (Präposition + 3. Fall) muss (Modalverb) sie (Pronomen) noch für die Prüfung (Präposition + 4. Fall) lernen (Vollverb)." }
      ]
    },

    /* STUFE 3: Standard-Schulsprache für die 2BFS (Mittlerer Bildungsabschluss) */
    {
      id: "wa-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Systematik der 10 Wortarten: Veränderbar vs. Unveränderbar & Bindewörter",
      rule: "Alle zehn Wortarten lassen sich in zwei Gruppen einteilen:\n1. Veränderbare (flektierbare) Wortarten passen ihre Endung im Satz an (Nomen, Artikel, Pronomen, Zahlwort/Numerale, Adjektiv, Verb).\n2. Unveränderbare (unflektierbare) Wortarten behalten immer exakt dieselbe Form (Adverb, Präposition, Konjunktion/Subjunktion, Partikel).\nFür das Schreiben von Aufsätzen ist besonders der Unterschied zwischen Präposition (trotz), Subjunktion (obwohl) und Adverb (trotzdem) wichtig.",
      probe: "Trotz – Obwohl – Trotzdem sicher unterscheiden:\n• Nach einer Präposition (trotz, wegen) folgt nur ein Nomen im Genitiv: „Trotz des starken Regens...“\n• Nach einer Subjunktion (obwohl, weil) folgt ein Nebensatz mit dem Verb am Ende: „Obwohl es stark regnete,...“\n• Nach einem Konjunktionaladverb (trotzdem, deshalb) im Hauptsatz folgt sofort das gebeugte Verb: „Es regnete stark, trotzdem gingen wir...“",
      table: {
        headers: ["Gruppe", "Wortart", "Merkmal", "Beispiele"],
        rows: [
          ["Veränderbar", "1. Nomen | 2. Artikel | 3. Pronomen | 4. Numerale | 5. Adjektiv", "Deklinierbar (Fall, Zahl, Geschlecht); Adjektive sind steigerbar", "die zweite Aufgabe, ein besseres Ergebnis, dieser Vorschlag"],
          ["Veränderbar", "6. Verb", "Konjugierbar (Person, Zahl, Zeitform, Aktiv/Passiv, Konjunktiv)", "erklärte, wird geprüft, habe gesagt"],
          ["Unveränderbar", "7. Adverb (Umstandswort)", "Bezeichnet Ort, Zeit, Grund oder Art; kann allein vor dem Verb stehen", "heute, dort, deshalb, trotzdem, leider, sehr"],
          ["Unveränderbar", "8. Präposition", "Steht vor einer Nomengruppe und bestimmt deren Fall", "während (der Pause), trotz (des Fehlers), laut (Bericht)"],
          ["Unveränderbar", "9. Konjunktion & Subjunktion", "Verbindet Hauptsätze (und, aber, denn) oder leitet Nebensätze ein (weil, dass, obwohl)", "und, oder, aber, denn | weil, dass, obwohl, sodass, wenn"],
          ["Unveränderbar", "10. Partikel / Interjektion", "Verstärkt oder tönt Aussagen ab, kann nicht allein vor dem Verb stehen", "ziemlich, sogar, doch, eben, gar"]
        ]
      },
      styleComparison: {
        weakTitle: "Häufige Verwechslung der Wortart im Aufsatz",
        weakText: "„Trotz er krank war, kam er zur Prüfung.“ / „Weil dem schlechten Wetter fiel das Spiel aus.“",
        strongTitle: "Grammatisch korrekt nach Wortart",
        strongText: "„Obwohl (Subjunktion + Nebensatz) er krank war...“ oder „Trotz (Präposition + Nomen) seiner Krankheit...“ / „Wegen des schlechten Wetters...“"
      }
    },

    /* STUFE 4: Oberstufen- & Abiturniveau (BG) */
    {
      id: "wa-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Wortartenwechsel in der Bildungssprache: Nominalisierung (Substantivierung) & Partizipialattribute",
      rule: "In komplexen Sachtexten und wissenschaftlichen Abhandlungen wechseln Wörter häufig ihre Wortart: Verben und Adjektive werden zu Nomen erhoben (Nominalisierung / Substantivierung), während Partizip I (Infinitiv + -d) und Partizip II als verdichtete Adjektivattribute vor Nomen treten.",
      probe: "Signale für Nominalisierung: Vorangestellter Artikel (das Analysieren), verschmolzene Präposition + Artikel (beim Lesen, zum Verstehen), unbestimmte Mengenangaben (etwas Entscheidendes, nichts Neues) oder Derivationssuffixe (-ung, -heit, -keit, -ität).\nPartizip-Bestimmung: Partizip I wirkt aktivisch und gleichzeitig (die steigende Nachfrage = sie steigt gerade); Partizip II wirkt bei transitiven Verben passivisch und abgeschlossen (die veröffentlichte Studie = sie wurde veröffentlicht).",
      table: {
        headers: ["Phänomen", "Bildung", "Funktion im Sachtext", "Beispiel"],
        rows: [
          ["Substantiviertes Verb (Konversion)", "Infinitiv mit Artikel oder Präposition (das/beim/zum)", "Verdichtet Handlungen zu abstrakten Sachverhalten", "Das kritische Hinterfragen von Quellen; beim Auswerten der Daten"],
          ["Substantiviertes Adjektiv", "Nach Artikel oder Pronomen (etwas, viel, nichts)", "Bezeichnet abstrakte Qualitäten oder Personengruppen", "etwas Grundlegendes; die Befragten; das gesellschaftlich Relevante"],
          ["Partizip I als Attribut", "Infinitiv + -d + Adjektivendung", "Ersetzt einen aktivischen Relativsatz (gleichzeitig)", "ein überzeugendes Argument (= ein Argument, das überzeugt)"],
          ["Partizip II als Attribut", "Partizip Perfekt + Adjektivendung", "Ersetzt einen passivischen Relativsatz (vorzeitig)", "die im Text genannten Fakten (= die Fakten, die genannt wurden)"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "wa-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "token_classify",
      title: "Die 4 Grundwortarten im Satz erkennen",
      prompt: "Welche Wortart hat jedes Wort in diesem Satz? Wähle die passende Antwort aus.",
      sentence: "Die freundliche Schülerin beginnt morgen ein neues Projekt.",
      hint: "der/die/das oder ein/eine = Artikel. Großgeschriebenes Ding oder Person = Nomen. Wie ist jemand/etwas? = Adjektiv. Was tut jemand? = Verb.",
      tokens: [
        { word: "Die", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Artikel (Begleiter)" },
        { word: "freundliche", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Adjektiv (Wiewort)" },
        { word: "Schülerin", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Nomen (Namenwort)" },
        { word: "beginnt", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Verb (Tuwort)" },
        { word: "ein", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Artikel (Begleiter)" },
        { word: "neues", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Adjektiv (Wiewort)" },
        { word: "Projekt", options: ["Artikel (Begleiter)", "Nomen (Namenwort)", "Adjektiv (Wiewort)", "Verb (Tuwort)"], answer: "Nomen (Namenwort)" }
      ],
      explanation: "„Die“ und „ein“ sind Artikel (Begleiter). „Schülerin“ und „Projekt“ sind Nomen (man schreibt sie groß). „freundliche“ und „neues“ sagen, wie die Schülerin und das Projekt sind (Adjektive). „beginnt“ sagt, was die Schülerin tut (Verb)."
    },
    {
      id: "wa-ex-1b",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "cloze_task",
      title: "Groß- oder Kleinschreibung mithilfe der Wortart entscheiden",
      prompt: "Nomen schreibt man groß, Verben und Adjektive im Satz klein. Wähle mit der Artikel- oder Wie-Probe die richtige Schreibweise aus.",
      hint: "Steht ein Artikel (der, die, das, ein, eine) davor -> Nomen (groß). Sagt es, wie etwas ist -> Adjektiv (klein).",
      items: [
        {
          textBefore: "1. Für das Praktikum braucht er eine schriftliche",
          options: ["Anmeldung (Nomen – die Anmeldung)", "anmeldung (Verb)", "anmelden (Adjektiv)"],
          answer: "Anmeldung (Nomen – die Anmeldung)",
          textAfter: "."
        },
        {
          textBefore: "2. In der Pause trinken wir",
          options: ["frisches (Adjektiv – wie ist das Wasser?)", "Frisches (Nomen)", "frischen (Verb)"],
          answer: "frisches (Adjektiv – wie ist das Wasser?)",
          textAfter: "Wasser."
        },
        {
          textBefore: "3. Morgen",
          options: ["schreiben (Verb – wir schreiben)", "Schreiben (Nomen)", "schriftlich (Adjektiv)"],
          answer: "schreiben (Verb – wir schreiben)",
          textAfter: "wir einen kurzen Text."
        }
      ],
      explanation: "1. „eine schriftliche Anmeldung“ -> wegen „eine“ folgt ein Nomen (groß). 2. „frisches Wasser“ -> „frisches“ beschreibt, wie das Nomen „Wasser“ ist (Adjektiv, klein). 3. „wir schreiben“ -> Verb nach „Morgen“ (klein)."
    },
    {
      id: "wa-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "cloze_task",
      title: "Verbgruppen und Präpositionen richtig anwenden",
      prompt: "Wähle in jedem Satz die richtige Form oder Wortart aus.",
      hint: "Nach „mit“ und „nach“ folgt immer der 3. Fall (Wem? -> dem). Bei „in“ fragst du: Wohin? = 4. Fall (den) oder Wo? = 3. Fall (dem).",
      items: [
        {
          textBefore: "1. Vor der Prüfung",
          options: ["muss (Modalverb)", "müssen (Vollverb)", "hat (Hilfsverb)"],
          answer: "muss (Modalverb)",
          textAfter: "der Schüler seinen Ausweis vorzeigen."
        },
        {
          textBefore: "2. Nach",
          options: ["dem Unterricht (3. Fall)", "den Unterricht (4. Fall)"],
          answer: "dem Unterricht (3. Fall)",
          textAfter: "fährt sie mit dem Bus nach Hause."
        },
        {
          textBefore: "3. Der Lehrer geht mit der Klasse in",
          options: ["den Computerraum (Wohin? -> 4. Fall)", "dem Computerraum (Wo? -> 3. Fall)"],
          answer: "den Computerraum (Wohin? -> 4. Fall)",
          textAfter: "."
        },
        {
          textBefore: "4. Im Satz „Sie hat die Aufgabe gelöst“ ist das Wort „hat“ ein",
          options: ["Hilfsverb", "Modalverb", "Pronomen"],
          answer: "Hilfsverb",
          textAfter: "."
        }
      ],
      explanation: "1. „muss“ ist ein Modalverb (zusammen mit „vorzeigen“). 2. Nach „nach“ steht immer der 3. Fall („nach dem Unterricht“). 3. Auf die Frage „Wohin geht er?“ folgt der 4. Fall („in den Computerraum“). 4. „hat“ hilft dabei, die Vergangenheit (Perfekt) zu bilden (Hilfsverb)."
    },
    {
      id: "wa-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "choice_task",
      title: "Präposition (trotz), Subjunktion (obwohl) oder Adverb (trotzdem)?",
      prompt: "In Aufsätzen werden „trotz“, „obwohl“ und „trotzdem“ häufig verwechselt. Welcher Satz ist grammatisch vollständig richtig gebaut?",
      hint: "Trotz = Präposition (+ Nomen im Genitiv). Obwohl = Subjunktion (leitet einen Nebensatz mit Verb am Ende ein). Trotzdem = Adverb (danach folgt im Hauptsatz sofort das Verb).",
      options: [
        "Obwohl der steigenden Preise im Supermarkt kaufen viele Familien regionale Produkte.",
        "Trotz der steigenden Preise im Supermarkt kaufen viele Familien regionale Produkte.",
        "Trotzdem die Preise im Supermarkt steigen, viele Familien kaufen regionale Produkte.",
        "Weil der steigenden Preise im Supermarkt kaufen viele Familien seltener Bio-Produkte."
      ],
      answer: "Trotz der steigenden Preise im Supermarkt kaufen viele Familien regionale Produkte.",
      explanation: "„Trotz“ ist eine Präposition und steht vor einer Nomengruppe im Genitiv („trotz der steigenden Preise“). Mit „obwohl“ müsste ein vollständiger Nebensatz gebildet werden: „Obwohl die Preise im Supermarkt steigen, kaufen viele Familien...“"
    },
    {
      id: "wa-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "token_classify",
      title: "Feinanalyse im Sachtext: Substantivierungen und Partizipien",
      prompt: "Bestimme die genaue grammatische Kategorie der hervorgehobenen Wörter in diesem Sachtext-Satz.",
      sentence: "Das kritische Prüfen einer zunehmenden Informationsflut schützt Jugendliche trotz gezielt eingesetzter Werbestrategien.",
      hint: "Achte auf Artikel vor Infinitiven (Substantivierung), Endungen auf -d (Partizip I) und Partizipien der Vergangenheit (Partizip II).",
      tokens: [
        { word: "Prüfen", options: ["Substantiviertes Verb (Nomen)", "Konjugiertes Vollverb", "Partizip I", "Adverb"], answer: "Substantiviertes Verb (Nomen)" },
        { word: "zunehmenden", options: ["Partizip I (attributiv gebraucht)", "Partizip II", "Substantiviertes Adjektiv", "Präposition"], answer: "Partizip I (attributiv gebraucht)" },
        { word: "Jugendliche", options: ["Substantiviertes Adjektiv", "Adverb", "Partizip II", "Pronomen"], answer: "Substantiviertes Adjektiv" },
        { word: "trotz", options: ["Präposition (mit Genitiv)", "Subjunktion", "Konjunktionaladverb", "Konjunktion"], answer: "Präposition (mit Genitiv)" },
        { word: "eingesetzter", options: ["Partizip II (attributiv gebraucht)", "Partizip I", "Adverb", "Nomen"], answer: "Partizip II (attributiv gebraucht)" }
      ],
      explanation: "„Das ... Prüfen“ ist ein substantiviertes Verb. „zunehmenden“ ist ein Partizip I (zunehmen + -d, gleichzeitig/aktiv). „Jugendliche“ ist ein substantiviertes Adjektiv. „trotz“ ist eine Präposition mit Genitiv. „eingesetzter“ ist ein attributives Partizip II (passivisch/vorzeitig)."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL A2: SATZGLIEDER
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.satzglieder = {
  id: "satzglieder",
  title: "Satzglieder",
  kicker: "Grammatik",
  description: "Ein Satz besteht aus Bausteinen, die oft mehrere Wörter umfassen. Mit einfachen Fragen und der Umstellprobe findest du jedes Satzglied.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "sg-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Was gehört im Satz zusammen? Umstellprobe, Subjekt und Prädikat",
      rule: "Oft gehören mehrere Wörter im Satz fest zusammen und bilden einen Baustein (ein Satzglied). Welche Wörter zusammengehören, findest du durch Umstellen heraus: Alles, was beim Umstellen des Satzes zusammenbleibt, ist ein gemeinsamer Baustein!\nDie zwei wichtigsten Bausteine in jedem Satz sind:\n• Das Subjekt: Es antwortet auf die Frage „Wer oder was?“\n• Das Prädikat: Es besteht aus dem Verb (oder den Verben) und antwortet auf „Was tut jemand / was passiert?“",
      workedExample: {
        sentence: "„Am Morgen trinkt meine Schwester warmen Tee.“",
        steps: [
          "Schritt 1 (Prädikat / Verb suchen): Was tut jemand? -> „trinkt“ (steht auf Platz 2).",
          "Schritt 2 (Subjekt mit Wer-Frage suchen): Wer oder was trinkt? -> „meine Schwester“ (beide Wörter gehören zusammen!).",
          "Schritt 3 (Umstellprobe zur Kontrolle): „[Meine Schwester] trinkt [am Morgen] [warmen Tee].“"
        ]
      },
      probe: "Die Umstellprobe:\n1. [Heute] | [schreibt] | [der Schüler] | [einen Brief].\n2. [Der Schüler] | [schreibt] | [heute] | [einen Brief].\n3. [Einen Brief] | [schreibt] | [der Schüler] | [heute].\nDu siehst: „der Schüler“ und „einen Brief“ wandern immer gemeinsam. Das Verb „schreibt“ bleibt immer auf Platz 2!",
      table: {
        headers: ["Baustein (Satzglied)", "Wie fragst du danach?", "Beispiel"],
        rows: [
          ["Subjekt", "Wer oder was?", "[Die neue Schülerin] lernt heute für den Test."],
          ["Prädikat (Verb-Baustein)", "Was tut die Person? Was passiert?", "Die neue Schülerin [lernt] heute. / Sie [hat] gestern [gelernt]."]
        ]
      },
      examples: [
        { context: "all", text: "[Mein bester Freund] (Wer? -> Subjekt) [hilft] (Was tut er? -> Prädikat) mir heute." }
      ]
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "sg-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Ergänzungen (Objekte mit Wem? / Wen?) und Angaben zu Zeit, Ort, Art und Grund",
      rule: "Neben Subjekt und Prädikat enthält ein Satz meist zwei weitere Arten von Satzgliedern:\n1. Objekte (Ergänzungen): Viele Verben verlangen eine Ergänzung auf die Frage „Wem?“ (Dativobjekt, 3. Fall) oder „Wen oder was?“ (Akkusativobjekt, 4. Fall).\n2. Angaben der Umstände (Adverbiale): Sie beantworten die Fragen Wann? (Zeit), Wo/Wohin? (Ort), Wie? (Art und Weise) und Warum? (Grund).",
      probe: "Die Frageprobe für alle wichtigen Satzglieder:\n• Wer oder was? -> Subjekt\n• Wem? -> Dativobjekt (3. Fall)\n• Wen oder was? -> Akkusativobjekt (4. Fall)\n• Wann / Wie lange? -> Angabe der Zeit\n• Wo / Wohin? -> Angabe des Ortes\n• Wie / Womit? -> Angabe der Art und Weise\n• Warum / Weshalb? -> Angabe des Grundes",
      table: {
        headers: ["Satzglied", "Frage", "Beispiel (Satzglied in Klammern)"],
        rows: [
          ["Dativobjekt (3. Fall)", "Wem?", "Die Lehrerin hilft [dem neuen Schüler]."],
          ["Akkusativobjekt (4. Fall)", "Wen oder was?", "Er sucht [seinen schwarzen Stift]."],
          ["Angabe der Zeit (temporal)", "Wann? Seit wann? Wie lange?", "[Am Montagmorgen] beginnt das Praktikum."],
          ["Angabe des Ortes (lokal)", "Wo? Wohin? Woher?", "Wir treffen uns [in der Sporthalle]."],
          ["Angabe der Art und Weise (modal)", "Wie? Auf welche Weise?", "Sie erklärt die Aufgabe [sehr geduldig]."],
          ["Angabe des Grundes (kausal)", "Warum? Weshalb?", "[Wegen des Staus] kam der Bus zu spät."]
        ]
      }
    },

    /* STUFE 3: 2BFS-Niveau */
    {
      id: "sg-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Präpositionalobjekt vs. Adverbiale Bestimmung & weitere Adverbialarten",
      rule: "Beginnt ein Satzglied mit einer Präposition (z. B. „auf dem Sportplatz“ vs. „auf eine Antwort“), kann es entweder eine adverbiale Bestimmung oder ein Präpositionalobjekt sein. Beim Präpositionalobjekt gehört die Präposition fest zum Verb (warten auf, sich freuen über, achten auf) und hat keine räumliche oder zeitliche Bedeutung mehr.",
      probe: "Der Fragewort-Test:\n• Fragst du mit Wo, Wohin, Wann, Wie oder Warum? -> Adverbiale Bestimmung („Sie wartet auf dem Schulhof“ -> Wo wartet sie?).\n• Musst du die Präposition in das Fragewort einbauen (Worauf / Auf wen? Worüber? Wovon?) -> Präpositionalobjekt („Sie wartet auf den Beginn der Prüfung“ -> Worauf wartet sie?).",
      table: {
        headers: ["Satzglied", "Frageprobe", "Typische Verben / Signalwörter", "Beispiel"],
        rows: [
          ["Präpositionalobjekt", "Worauf? Worüber? Wovon? An wen?", "warten auf, abhängen von, sich beschäftigen mit, achten auf", "Der Erfolg hängt [von einer guten Vorbereitung] ab."],
          ["Genitivobjekt (2. Fall)", "Wessen?", "bedürfen, gedenken, sich annehmen", "Der Vorschlag bedarf [einer genauen Prüfung]."],
          ["Finales Adverbial (Zweck/Ziel)", "Wozu? Zu welchem Zweck?", "zur, zwecks, um ... zu", "[Zur Vermeidung von Fehlern] liest er den Text zweimal."],
          ["Konditionales Adverbial (Bedingung)", "Unter welcher Bedingung?", "bei, im Falle von, falls", "[Bei starkem Regen] findet das Fest in der Halle statt."],
          ["Konzessives Adverbial (Gegengrund)", "Trotz welchen Umstands?", "trotz, ungeachtet", "[Trotz großer Anstrengung] verpasste das Team den Sieg."]
        ]
      }
    },

    /* STUFE 4: BG / Abitur */
    {
      id: "sg-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Attribute (Satzgliedteile) vs. eigenständige Satzglieder & das Prädikativum",
      rule: "Ein Attribut ist kein eigenständiges Satzglied, sondern lediglich ein Satzgliedteil (eine nähere Bestimmung zu einem Nomen innerhalb eines Satzglieds). Es lässt sich bei der Umstellprobe nicht allein vor das gebeugte Verb ins Vorfeld verschieben, sondern wandert immer zusammen mit seinem Bezugsnomen. Eine Sonderstellung nimmt das Prädikativum (Gleichsetzungsglied nach Verben wie sein, werden, bleiben) ein.",
      probe: "Vorfeld-Isolationsprobe für Attribute:\nSatz: „Die Analyse [historischer Quellen] erfordert Sorgfalt.“\nProbe: *„[Historischer Quellen] erfordert die Analyse Sorgfalt.“ -> Ungrammatisch! „historischer Quellen“ ist kein eigenes Satzglied, sondern ein nachgestelltes Genitivattribut zum Subjektkern „Die Analyse“.",
      table: {
        headers: ["Attribut-Art / Sonderform", "Struktur & Stellung", "Beispiel (in eckigen Klammern)", "Bezugswort"],
        rows: [
          ["Adjektiv- / Partizipialattribut", "Links vor dem Nomen", "Die [sorgfältig ausgearbeitete] Argumentation", "Argumentation"],
          ["Genitivattribut", "Meist rechts nach dem Nomen (Wessen?)", "Die Überprüfung [der genannten Fakten]", "Die Überprüfung"],
          ["Präpositionalattribut", "Rechts nach dem Nomen (Präposition + Nomen)", "Die Hoffnung [auf eine baldige Einigung]", "Die Hoffnung"],
          ["Apposition (Beisatz)", "Nachgestelltes Nomen im selben Fall (Kasus)", "Kleist, [ein bedeutender Dramatiker], verfasste das Werk.", "Kleist"],
          ["Attributsatz (Relativsatz)", "Nebensatz, der ein Nomen näher bestimmt", "Argumente, [die durch Fakten gestützt werden], überzeugen.", "Argumente"],
          ["Prädikativum", "Nach Kopulaverben (sein, werden, bleiben)", "Sprache ist [der Schlüssel zum Verständnis] / bleibt [zentral].", "Bezieht sich über das Verb auf das Subjekt"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "sg-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "token_classify",
      title: "Subjekt, Prädikat und einfache Bausteine mit Fragen finden",
      prompt: "Frage nach jedem Baustein im Satz und wähle die richtige Bezeichnung aus.",
      sentence: "Der Lehrer erklärt der Klasse heute die neue Aufgabe.",
      hint: "Wer oder was erklärt? = Subjekt. Was tut er? = Prädikat. Wem erklärt er es? = Wem-Ergänzung (3. Fall). Wann? = Zeit (Wann?). Wen oder was erklärt er? = Wen-Ergänzung (4. Fall).",
      tokens: [
        { word: "Der Lehrer", options: ["Subjekt (Wer oder was?)", "Prädikat (Verb)", "Ergänzung: Wem?", "Ergänzung: Wen oder was?", "Angabe: Wann?"], answer: "Subjekt (Wer oder was?)" },
        { word: "erklärt", options: ["Subjekt (Wer oder was?)", "Prädikat (Verb)", "Ergänzung: Wem?", "Ergänzung: Wen oder was?", "Angabe: Wann?"], answer: "Prädikat (Verb)" },
        { word: "der Klasse", options: ["Subjekt (Wer oder was?)", "Prädikat (Verb)", "Ergänzung: Wem?", "Ergänzung: Wen oder was?", "Angabe: Wann?"], answer: "Ergänzung: Wem?" },
        { word: "heute", options: ["Subjekt (Wer oder was?)", "Prädikat (Verb)", "Ergänzung: Wem?", "Ergänzung: Wen oder was?", "Angabe: Wann?"], answer: "Angabe: Wann?" },
        { word: "die neue Aufgabe", options: ["Subjekt (Wer oder was?)", "Prädikat (Verb)", "Ergänzung: Wem?", "Ergänzung: Wen oder was?", "Angabe: Wann?"], answer: "Ergänzung: Wen oder was?" }
      ],
      explanation: "Wer erklärt? -> „Der Lehrer“ (Subjekt). Was tut er? -> „erklärt“ (Prädikat). Wem? -> „der Klasse“. Wann? -> „heute“. Wen oder was? -> „die neue Aufgabe“."
    },
    {
      id: "sg-ex-1b",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "choice_task",
      title: "Umstellprobe anwenden: Welche Wörter bilden zusammen ein Satzglied?",
      prompt: "Gegeben ist der Satz: „Mein älterer Bruder repariert am Wochenende sein Fahrrad.“\nWelche Umstellung (Umstellprobe) ist richtig und zeigt die Satzglieder korrekt?",
      hint: "Beim Umstellen bleibt das Verb „repariert“ auf Platz 2. Vor dem Verb darf nur EIN gemeinsamer Baustein stehen!",
      options: [
        "[Am Wochenende] | [repariert] | [mein älterer Bruder] | [sein Fahrrad].",
        "[Am] | [Wochenende] | [mein älterer Bruder] | [repariert] | [sein Fahrrad].",
        "[Fahrrad] | [repariert] | [mein älterer] | [Bruder am Wochenende sein].",
        "[Am Wochenende] | [mein älterer Bruder] | [repariert] | [sein Fahrrad]."
      ],
      answer: "[Am Wochenende] | [repariert] | [mein älterer Bruder] | [sein Fahrrad].",
      explanation: "„Am Wochenende“ wandert als gemeinsamer Baustein auf Platz 1, direkt danach folgt das Verb „repariert“ auf Platz 2, gefolgt vom Subjekt „mein älterer Bruder“ und „sein Fahrrad“."
    },
    {
      id: "sg-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "token_classify",
      title: "Objekte und Angaben (Zeit, Ort, Art, Grund) bestimmen",
      prompt: "Bestimme die Satzglieder mithilfe der Frageprobe (Warum? Wer? Wo? Wie? Wen oder was?).",
      sentence: "Wegen des Regens liest der Schüler im Klassenzimmer ruhig ein spannendes Buch.",
      hint: "Warum liest er drinnen? = Grund (kausal). Wo liest er? = Ort (lokal). Wie liest er? = Art und Weise (modal). Wen oder was liest er? = Akkusativobjekt.",
      tokens: [
        { word: "Wegen des Regens", options: ["Angabe des Grundes (Warum?)", "Angabe des Ortes (Wo?)", "Angabe der Art und Weise (Wie?)", "Subjekt", "Akkusativobjekt (Wen oder was?)"], answer: "Angabe des Grundes (Warum?)" },
        { word: "liest", options: ["Prädikat", "Subjekt", "Akkusativobjekt (Wen oder was?)", "Angabe der Art und Weise (Wie?)"], answer: "Prädikat" },
        { word: "der Schüler", options: ["Subjekt", "Dativobjekt (Wem?)", "Akkusativobjekt (Wen oder was?)", "Angabe des Ortes (Wo?)"], answer: "Subjekt" },
        { word: "im Klassenzimmer", options: ["Angabe des Ortes (Wo?)", "Angabe des Grundes (Warum?)", "Angabe der Art und Weise (Wie?)", "Dativobjekt (Wem?)"], answer: "Angabe des Ortes (Wo?)" },
        { word: "ruhig", options: ["Angabe der Art und Weise (Wie?)", "Angabe der Zeit (Wann?)", "Akkusativobjekt (Wen oder was?)", "Prädikat"], answer: "Angabe der Art und Weise (Wie?)" },
        { word: "ein spannendes Buch", options: ["Akkusativobjekt (Wen oder was?)", "Subjekt", "Dativobjekt (Wem?)", "Angabe der Art und Weise (Wie?)"], answer: "Akkusativobjekt (Wen oder was?)" }
      ],
      explanation: "Warum? -> „Wegen des Regens“ (Grund). Wer? -> „der Schüler“ (Subjekt). Wo? -> „im Klassenzimmer“ (Ort). Wie? -> „ruhig“ (Art und Weise). Wen oder was? -> „ein spannendes Buch“ (Akkusativobjekt)."
    },
    {
      id: "sg-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "choice_task",
      title: "Präpositionalobjekt oder adverbiale Bestimmung?",
      prompt: "In welchem der folgenden Sätze ist der eingeklammerte Baustein ein **Präpositionalobjekt** (und keine adverbiale Bestimmung)?",
      hint: "Prüfe das Fragewort: Fragst du mit „Auf wen / Worauf?“ (= Präpositionalobjekt) oder mit „Wo / Wann / Wodurch?“ (= adverbiale Bestimmung)?",
      options: [
        "Die Schülerin wartet vor dem Sekretariat [auf die Rückgabe ihrer Unterlagen].",
        "Die Bücher liegen [in einem abschließbaren Schrank].",
        "[Vor der Abschlussprüfung] wiederholt die Klasse die wichtigsten Textarten.",
        "[Durch regelmäßiges Lesen] vergrößert sich der Wortschatz spürbar."
      ],
      answer: "Die Schülerin wartet vor dem Sekretariat [auf die Rückgabe ihrer Unterlagen].",
      explanation: "Bei „warten auf“ gehört die Präposition „auf“ fest zum Verb (Frage: Worauf wartet sie? -> Präpositionalobjekt). Die anderen drei Beispiele antworten auf Wo? (lokal), Wann? (temporal) und Wodurch/Wie? (modal)."
    },
    {
      id: "sg-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "token_classify",
      title: "Attribut (Satzgliedteil) vs. eigenständiges Satzglied unterscheiden",
      prompt: "Entscheide mithilfe der Umstellprobe: Handelt es sich bei den Bausteinen um ein eigenständiges Satzglied oder um ein nachgestelltes Attribut (Satzgliedteil)?",
      sentence: "Der Mangel an bezahlbarem Wohnraum verursacht in vielen Großstädten soziale Spannungen.",
      hint: "Versuche, „an bezahlbarem Wohnraum“ allein vor das Verb „verursacht“ zu stellen (*„An bezahlbarem Wohnraum verursacht der Mangel...“). Funktioniert das ohne das Bezugswort „Der Mangel“?",
      tokens: [
        { word: "Der Mangel an bezahlbarem Wohnraum", options: ["Gesamtes Subjekt (inklusive Attribut)", "Präpositionalobjekt", "Kausales Adverbial", "Akkusativobjekt"], answer: "Gesamtes Subjekt (inklusive Attribut)" },
        { word: "an bezahlbarem Wohnraum (allein betrachtet)", options: ["Präpositionalattribut zum Nomen „Mangel“ (kein eigenes Satzglied)", "Eigenständiges Präpositionalobjekt", "Lokales Adverbial"], answer: "Präpositionalattribut zum Nomen „Mangel“ (kein eigenes Satzglied)" },
        { word: "verursacht", options: ["Prädikat", "Subjekt", "Attribut"], answer: "Prädikat" },
        { word: "in vielen Großstädten", options: ["Eigenständiges Satzglied (Lokales Adverbial: Wo?)", "Attribut zum Nomen „Mangel“", "Subjekt"], answer: "Eigenständiges Satzglied (Lokales Adverbial: Wo?)" },
        { word: "soziale Spannungen", options: ["Akkusativobjekt (mit Adjektivattribut „soziale“)", "Genitivattribut", "Prädikativum"], answer: "Akkusativobjekt (mit Adjektivattribut „soziale“)" }
      ],
      explanation: "„an bezahlbarem Wohnraum“ bestimmt das Nomen „Der Mangel“ näher (Welcher Mangel?) und kann nur gemeinsam mit ihm verschoben werden -> Präpositionalattribut. „in vielen Großstädten“ lässt sich dagegen allein ins Vorfeld stellen („In vielen Großstädten verursacht der Mangel...“) -> eigenständiges Satzglied."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL A3: FLEXIONEN (FÄLLE, ZEITFORMEN, PASSIV, INDIREKTE REDE)
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.flexionen = {
  id: "flexionen",
  title: "Flexionen",
  kicker: "Grammatik",
  description: "Wie sich Wörter im Satz verändern: Die vier Fälle bei Nomen und Artikeln sowie Zeitformen, Passiv und indirekte Rede bei Verben.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "fl-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Die 4 Fälle (Wer? Wessen? Wem? Wen?): Warum sich der, die, das verändern",
      rule: "Nomen und ihre Begleiter (der, die, das) verändern im Satz ihre Form, je nachdem welche Rolle sie spielen. Es gibt im Deutschen genau 4 Fälle:\n• 1. Fall (Nominativ): Frage „Wer oder was?“ (der Freund, die Schule, das Buch)\n• 2. Fall (Genitiv): Frage „Wessen?“ – zeigt Besitz oder Zugehörigkeit (des Freundes, der Schule, des Buches)\n• 3. Fall (Dativ): Frage „Wem?“ oder „Wo?“ (dem Freund, der Schule, dem Buch)\n• 4. Fall (Akkusativ): Frage „Wen oder was?“ oder „Wohin?“ (den Freund, die Schule, das Buch)",
      workedExample: {
        sentence: "„Ich gebe [dem neuen Mitschüler] [den Stift].“",
        steps: [
          "Schritt 1 (Frage nach Person 1): WEM gebe ich etwas? -> „dem neuen Mitschüler“ (3. Fall / Dativ mit dem).",
          "Schritt 2 (Frage nach Sache 2): WEN oder WAS gebe ich ihm? -> „den Stift“ (4. Fall / Akkusativ mit den)."
        ]
      },
      probe: "Der „der-Mann“-Trick:\nBei männlichen Wörtern mit „der“ (z. B. der Mann, der Tisch, der Bus) hat jeder der 4 Fälle einen eigenen Artikel: 1. der – 2. des – 3. dem – 4. den.\nWenn du unsicher bist, ob es im 3. oder 4. Fall steht, setze im Kopf kurz „der Mann“ ein:\n„Ich helfe [dem Mann]“ -> 3. Fall! Also heißt es auch im 3. Fall: „Ich helfe der Frau / dem Kind“.",
      table: {
        headers: ["Fall", "Frage", "Männlich (der)", "Weiblich (die)", "Sächlich (das)", "Mehrzahl (die)"],
        rows: [
          ["1. Fall (Nominativ)", "Wer oder was?", "der gute Freund", "die neue Lehrerin", "das kleine Kind", "die guten Freunde"],
          ["2. Fall (Genitiv)", "Wessen?", "des guten Freundes", "der neuen Lehrerin", "des kleinen Kindes", "der guten Freunde"],
          ["3. Fall (Dativ)", "Wem? (Wo?)", "dem guten Freund", "der neuen Lehrerin", "dem kleinen Kind", "den guten Freunden"],
          ["4. Fall (Akkusativ)", "Wen oder was? (Wohin?)", "den guten Freund", "die neue Lehrerin", "das kleine Kind", "die guten Freunde"]
        ]
      }
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "fl-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Die Zeitformen des Verbs: Wann nutzt man Präsens, Präteritum und Perfekt?",
      rule: "Verben zeigen durch ihre Form an, wann etwas passiert. Für die Schule brauchst du vor allem diese vier Zeitformen:\n1. Gegenwart (Präsens): Für alles, was jetzt passiert oder immer gilt (und für Inhaltsangaben!).\n2. Erste Vergangenheit (Präteritum): Die schriftliche Vergangenheitsform für sachliche Berichte (Unfallbericht, Praktikumsbericht) und Erzählungen.\n3. Zweite Vergangenheit (Perfekt): Wird mit „haben“ oder „sein“ gebildet (ich habe gelernt, er ist gelaufen). Wir nutzen sie beim Sprechen und in persönlichen Nachrichten.\n4. Vorvergangenheit (Plusquamperfekt): Wird mit „hatte“ oder „war“ gebildet (er hatte vergessen, sie war gestürzt). Man nutzt sie in einem Bericht im Präteritum für etwas, das noch früher passiert war.",
      probe: "Zeitformen-Kompass für Aufsätze:\n• Schreibst du eine Vorgangsbeschreibung oder Inhaltsangabe? -> Immer Gegenwart (Präsens): „er geht, sie erklärt“.\n• Schreibst du einen Unfall- oder Praktikumsbericht? -> Immer 1. Vergangenheit (Präteritum): „er ging, sie erklärte“.\n• Blickst du im Bericht auf etwas zurück, das schon vorher passiert war (nach „nachdem“)? -> Vorvergangenheit (Plusquamperfekt): „Nachdem es geregnet hatte, war die Straße glatt.“",
      table: {
        headers: ["Zeitform", "Wie wird sie gebildet?", "Beispiel (machen / gehen)", "Wann benutzt man sie?"],
        rows: [
          ["Gegenwart (Präsens)", "Grundform-Stamm + Endung", "sie macht / er geht", "Jetzt, allgemeine Fakten, Vorgangsbeschreibung, Inhaltsangabe"],
          ["1. Vergangenheit (Präteritum)", "Vergangenheitsform (1 Wort)", "sie machte / er ging", "Schriftlicher Bericht (Unfall-/Praktikumsbericht), Erzählung"],
          ["2. Vergangenheit (Perfekt)", "hat / ist + 2. Mittelwort (ge-...)", "sie hat gemacht / er ist gegangen", "Mündliche Gespräche, persönliche E-Mails, Rückblick aus dem Präsens"],
          ["Vorvergangenheit (Plusquamperfekt)", "hatte / war + 2. Mittelwort (ge-...)", "sie hatte gemacht / er war gegangen", "Im Bericht für Dinge, die noch vor dem Hauptereignis passiert waren"],
          ["Zukunft (Futur I)", "wird + Grundform", "sie wird machen / er wird gehen", "Pläne, Vorhersagen und Ziele in der Zukunft"]
        ]
      }
    },

    /* STUFE 3: 2BFS-Niveau (Aktiv/Passiv & Einstieg Indirekte Rede) */
    {
      id: "fl-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Aktiv vs. Passiv (Vorgangs- und Zustandspassiv) & Grundlagen der indirekten Rede",
      rule: "Im Aktiv steht die handelnde Person im Mittelpunkt („Der Mechaniker repariert das Auto“). Im Passiv steht die Handlung selbst im Mittelpunkt – unabhängig davon, wer sie ausführt („Das Auto wird repariert“). Man unterscheidet:\n• Vorgangspassiv (werden + Partizip II): Beschreibt einen laufenden Vorgang („Das Fenster wird geöffnet“).\n• Zustandspassiv (sein + Partizip II): Beschreibt das fertige Ergebnis („Das Fenster ist geöffnet“).\nZudem brauchst du für Sachtext-Zusammenfassungen (2BFS Aufgabentyp II) die indirekte Rede im Konjunktiv I (er/sie sei, habe, erkläre, könne), um Aussagen eines Autors neutral wiederzugeben.",
      probe: "Aktiv-zu-Passiv-Umbau:\n1. Das Akkusativobjekt (Wen oder was?) des Aktivsatzes wird zum Subjekt (Wer oder was?) des Passivsatzes.\n2. Das Verb wird zu einer Form von „werden + Partizip II“.\nGrundformen des Konjunktiv I (3. Person Einzahl) für Textzusammenfassungen:\nist -> sei | hat -> habe | kann -> könne | muss -> müsse | will -> wolle | sagt -> sage | führt -> führe.",
      table: {
        headers: ["Form", "Bildung", "Funktion in Sachtext & Prüfung", "Beispiel"],
        rows: [
          ["Aktiv", "Konjugiertes Vollverb", "Betont, WER etwas tut", "Die Schule organisiert einen Informationstag."],
          ["Vorgangspassiv (Präsens / Präteritum)", "wird / wurde + Partizip II", "Betont, WAS geschieht (Vorgang / Bericht)", "Ein Informationstag wird / wurde organisiert."],
          ["Zustandspassiv", "ist / war + Partizip II", "Betont den erreichten Zustand nach Abschluss", "Der Informationstag ist bereits fertig organisiert."],
          ["Indirekte Rede (Konjunktiv I)", "Verbstamm + -e (3. Pers. Sg.: er/sie sei, habe, betone)", "Neutrale Wiedergabe von Autoraussagen in Sachtexten", "Die Autorin betont, das Problem sei dringend und habe viele Ursachen."]
        ]
      }
    },

    /* STUFE 4: BG / Abitur (Vollständiges Konjunktiv-System & Ersatzregeln) */
    {
      id: "fl-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Modus im Abitur: Konjunktiv I, Konjunktiv II und die Ersatzregeln der indirekten Rede",
      rule: "In der Sachtextanalyse und der literarischen Erörterung (BG Abitur) markiert die indirekte Rede im Konjunktiv I die analytische Distanz zwischen dem Prüfling und den referierten Thesen des Textes. Ist eine Form des Konjunktiv I jedoch formgleich mit dem Indikativ (was im Plural bei fast allen Verben außer „sein“ der Fall ist), muss zwingend auf den Konjunktiv II als Ersatzform ausgewichen werden.",
      probe: "Die 3-Stufen-Ersatzregel der indirekten Rede:\n1. Standardform: Konjunktiv I (Präsensstamm + -e/-est/-e/-en/-et/-en; bei „sein“: er sei, sie seien).\n2. Falls Konjunktiv I = Indikativ (z. B. „sie haben“, „sie fordern“): Wechsel in den Konjunktiv II („sie hätten“, „sie forderten“ bzw. „sie würden fordern“, wenn auch der Konjunktiv II mit dem Indikativ Präteritum zusammenfällt).\n3. Zeitstufen in der indirekten Rede: Es gibt kein Präteritum im Konjunktiv! Jede Vergangenheit wird in der indirekten Rede durch „habe / sei (bzw. hätten / wären) + Partizip II“ ausgedrückt!",
      table: {
        headers: ["Verb", "Indikativ", "Konjunktiv I (3. Pers. Sg. – immer eindeutig)", "3. Pers. Plural (mit Ersatzregel)", "Vergangenheit in der indirekten Rede"],
        rows: [
          ["sein", "er ist / sie sind", "er sei", "sie seien (eindeutig Konjunktiv I)", "er sei gewesen / sie seien gewesen"],
          ["haben", "er hat / sie haben", "er habe", "sie hätten (Konj. II, da „sie haben“ = Indikativ)", "er habe gehabt / sie hätten gehabt"],
          ["können", "er kann / sie können", "er könne", "sie könnten (Konj. II als Ersatz)", "er habe gekonnt"],
          ["führen", "es führt / sie führen", "es führe", "sie führten / würden führen (Ersatzform)", "es habe geführt / sie hätten geführt"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "fl-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "cloze_task",
      title: "Den richtigen Fall (Wem? oder Wen?) im Satz einsetzen",
      prompt: "Wähle den passenden Artikel und das Nomen im richtigen Fall aus. Nutze bei Unsicherheit die Frage „Wem?“ (3. Fall) oder „Wen oder was?“ (4. Fall).",
      hint: "Wem hilft sie? -> 3. Fall (dem / der). Wen ruft oder sucht er? -> 4. Fall (den / die / das).",
      items: [
        {
          textBefore: "1. Die Lehrerin hilft",
          options: ["dem neuen Schüler (Wem? -> 3. Fall)", "den neuen Schüler (Wen? -> 4. Fall)", "der neue Schüler (Wer? -> 1. Fall)"],
          answer: "dem neuen Schüler (Wem? -> 3. Fall)",
          textAfter: "bei der Aufgabe."
        },
        {
          textBefore: "2. Am Nachmittag besucht Tariq",
          options: ["seinen besten Freund (Wen? -> 4. Fall)", "seinem besten Freund (Wem? -> 3. Fall)", "sein bester Freund (Wer? -> 1. Fall)"],
          answer: "seinen besten Freund (Wen? -> 4. Fall)",
          textAfter: "."
        },
        {
          textBefore: "3. Auf dem Tisch liegt die Tasche",
          options: ["der neuen Mitschülerin (Wessen? -> 2. Fall)", "die neue Mitschülerin (4. Fall)", "den neuen Mitschülerinnen (3. Fall)"],
          answer: "der neuen Mitschülerin (Wessen? -> 2. Fall)",
          textAfter: "."
        }
      ],
      explanation: "1. „helfen“ antwortet auf die Frage „Wem?“ -> 3. Fall (dem neuen Schüler). 2. „besuchen“ antwortet auf „Wen?“ -> 4. Fall (seinen besten Freund). 3. „die Tasche“ + „Wessen Tasche?“ -> 2. Fall (der neuen Mitschülerin)."
    },
    {
      id: "fl-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "cloze_task",
      title: "Zeitformen im Unfall- und Praktikumsbericht richtig wählen",
      prompt: "Ein sachlicher Bericht wird in der 1. Vergangenheit (Präteritum) geschrieben. Was zeitlich noch davor passiert war, steht in der Vorvergangenheit (Plusquamperfekt). Wähle die richtigen Formen aus.",
      hint: "1. Vergangenheit = geschah, verbrannte, kühlte. Vorvergangenheit (nach „Nachdem“) = hatte/war + ge-...",
      items: [
        {
          textBefore: "1. Am 14. November",
          options: ["passierte (1. Vergangenheit / Präteritum)", "ist passiert (2. Vergangenheit / Perfekt)", "passiert (Gegenwart / Präsens)"],
          answer: "passierte (1. Vergangenheit / Präteritum)",
          textAfter: "in der Schulküche ein kleiner Unfall."
        },
        {
          textBefore: "2. Nachdem der Schüler das heiße Backblech ohne Handschuhe",
          options: ["angefasst hatte (Vorvergangenheit / Plusquamperfekt)", "anfasste (1. Vergangenheit)", "angefasst hat (2. Vergangenheit)"],
          answer: "angefasst hatte (Vorvergangenheit / Plusquamperfekt)",
          textAfter: ", verbrannte er sich die Finger."
        },
        {
          textBefore: "3. Die Lehrerin kühlte die Hand sofort mit Wasser und",
          options: ["informierte (1. Vergangenheit / Präteritum)", "informiert (Gegenwart / Präsens)", "wird informieren (Zukunft / Futur)"],
          answer: "informierte (1. Vergangenheit / Präteritum)",
          textAfter: "das Sekretariat."
        }
      ],
      explanation: "Berichte stehen im Präteritum („passierte“, „verbrannte“, „informierte“). Weil das Anfassen des Blechs schon vor der Verbrennung geschah („Nachdem...“), steht dort das Plusquamperfekt („angefasst hatte“)."
    },
    {
      id: "fl-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "cloze_task",
      title: "Aktiv, Vorgangs- und Zustandspassiv sicher anwenden",
      prompt: "Wandle den Satz in das Passiv um bzw. bestimme die vorliegende Passivform.",
      hint: "Vorgangspassiv = Form von „werden“ + Partizip II. Zustandspassiv = Form von „sein“ + Partizip II.",
      items: [
        {
          textBefore: "1. Aktiv: „Die Kommission prüft die Anträge.“ -> Vorgangspassiv Präsens: „Die Anträge",
          options: ["werden (von der Kommission) geprüft", "sind (von der Kommission) geprüft", "wurden (von der Kommission) geprüft"],
          answer: "werden (von der Kommission) geprüft",
          textAfter: ".“"
        },
        {
          textBefore: "2. „Alle Plätze im Saal sind bereits besetzt.“ – Hierbei handelt es sich um das",
          options: ["Zustandspassiv (sein + Partizip II)", "Vorgangspassiv (werden + Partizip II)", "Aktiv Perfekt"],
          answer: "Zustandspassiv (sein + Partizip II)",
          textAfter: "."
        },
        {
          textBefore: "3. Indirekte Rede für die Sachtext-Zusammenfassung (2BFS Typ II): Die Autorin legt dar, ein generelles Verbot",
          options: ["erschwere (Konjunktiv I)", "erschwert (Indikativ)", "erschwerte (Präteritum)"],
          answer: "erschwere (Konjunktiv I)",
          textAfter: "die Lösung des Problems."
        }
      ],
      explanation: "1. Vorgangspassiv Präsens im Plural = „werden geprüft“. 2. „sind besetzt“ beschreibt den fertigen Zustand mit „sein + Partizip II“ (Zustandspassiv). 3. In der indirekten Rede lautet der Konjunktiv I in der 3. Person Singular „erschwere“."
    },
    {
      id: "fl-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "cloze_task",
      title: "Indirekte Rede im Abitur: Konjunktiv I und Konjunktiv-II-Ersatzregel",
      prompt: "Gib die Thesen einer Studie in korrekter indirekter Rede wieder. Beachte die Ersatzregel im Plural und die Vergangenheitsbildung!",
      hint: "In der 3. Person Singular ist der Konjunktiv I immer eindeutig (sei, habe, führe). Im Plural ist „seien“ eindeutig; bei „haben/können“ muss im Plural auf den Konjunktiv II („hätten/könnten“) ausgewichen werden.",
      items: [
        {
          textBefore: "1. Die Verfasserin betont, Medienkompetenz",
          options: ["sei (Konjunktiv I)", "wäre (Konjunktiv II)", "ist (Indikativ)"],
          answer: "sei (Konjunktiv I)",
          textAfter: "für eine demokratische Öffentlichkeit unverzichtbar."
        },
        {
          textBefore: "2. Zudem erklärt sie, soziale Netzwerke",
          options: ["hätten (Konjunktiv II als Ersatz im Plural)", "haben (mit Indikativ identisch)", "habe (Singular)"],
          answer: "hätten (Konjunktiv II als Ersatz im Plural)",
          textAfter: "das Informationsverhalten junger Menschen grundlegend verändert."
        },
        {
          textBefore: "3. Rückblick (Vergangenheit in der indirekten Rede): Die Erhebung habe gezeigt, dass die tägliche Nutzungsdauer in den letzten fünf Jahren stark",
          options: ["angestiegen sei", "anstieg", "angestiegen wäre"],
          answer: "angestiegen sei",
          textAfter: "."
        }
      ],
      explanation: "1. „sei“ ist der eindeutige Konjunktiv I (3. Pers. Sg.). 2. Da „Netzwerke haben“ im Konjunktiv I Plural nicht vom Indikativ unterscheidbar ist, tritt der Konjunktiv II („hätten“) ein. 3. Vergangenheit in der indirekten Rede wird mit „habe/sei + Partizip II“ gebildet („angestiegen sei“)."
    }
  ]
};
