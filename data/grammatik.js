/* ==========================================================================
   SprachKompass BW – Grammatik-Säulen 1–3:
   1. Wortarten & Proben
   2. Satzglieder & Satzproben
   3. Flexionen (Deklination, Konjugation, Konjunktiv, Passiv)
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

/* --------------------------------------------------------------------------
   MODUL 1: WORTARTEN & PROBEN
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.wortarten = {
  id: "wortarten",
  title: "Wortarten & Bestimmungsproben",
  kicker: "Grammatik-Säule 1 • Wortebene",
  description: "Wörter sind die Bausteine jedes Satzes. Hier lernst du auf 4 Niveaustufen, wie man die 10 Wortarten mit sicheren Proben erkennt – vom Grundwortschatz bis zur Nominalisierung und zu Partizipialattributen in Fachtexten.",

  theory: [
    {
      id: "wa-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Grundlagen: Die 4 wichtigsten Wortarten erkennen (Nomen, Verb, Adjektiv, Artikel)",
      rule: "Mit drei einfachen Proben (Artikelprobe, Personalform-Probe, Wie-Probe/Steigerungsprobe) kannst du über 70 % aller Wörter in einem Text sofort bestimmen.",
      probe: "1. Artikelprobe (Nomen): Kannst du der/die/das davor setzen? (die Pflege, der Vertrag, das Rezept)\n2. Konjugationsprobe (Verb): Kannst du ich/du/er davor setzen und verändert sich die Endung? (ich messe – er misst)\n3. Treppen-/Wie-Probe (Adjektiv): Passt das Wort zwischen Artikel und Nomen und lässt es sich steigern? (ein sauberer Verband – sauberer – am saubersten)",
      table: {
        headers: ["Wortart", "Fachbegriff", "Erkennungs-Probe", "Beispiel (Alltag)", "Beispiel (Gesundheit / Ernährung)"],
        rows: [
          ["Namenwort", "Nomen (Substantiv)", "Artikelprobe (der/die/das), Großschreibung", "der Betrieb, die Bewerbung", "die Hygiene, der Blutdruck, das Eiweiß"],
          ["Begleiter", "Artikel", "Steht vor dem Nomen (bestimmt / unbestimmt)", "der, die, das / ein, eine", "die Station, eine Tablette"],
          ["Tuwort / Zeitwort", "Verb", "Ich-/Er-Probe (Personalform & Zeitform)", "arbeiten, schreiben, planen", "pflegen, desinfizieren, kochen"],
          ["Wiewort", "Adjektiv", "Wie ist etwas? Steht zwischen Artikel & Nomen", "pünktlich, freundlich, neu", "steril, vitaminreich, fiebrig"]
        ]
      },
      examples: [
        { context: "alltag", text: "Die neue Praktikantin (Nomen) schreibt (Verb) heute einen kurzen Bericht (Nomen)." },
        { context: "pflege", text: "Der erfahrene Pfleger (Nomen) kontrolliert (Verb) den niedrigen Puls (Nomen)." }
      ]
    },
    {
      id: "wa-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Pronomen, Präpositionen mit Kasus-Signal & Verbgruppen (Voll-, Hilfs-, Modalverb)",
      rule: "Verben treten oft als Team auf: Vollverben tragen die Bedeutung, Hilfsverben (sein, haben, werden) bilden Zeiten und Passiv, Modalverben (müssen, können, dürfen, sollen, wollen, mögen) drücken Notwendigkeit oder Möglichkeit aus. Präpositionen verlangen immer einen bestimmten Fall (Kasus)!",
      probe: "Ersatzprobe für Pronomen (Fürwörter): Ein Pronomen steht FÜR ein Nomen (Die Bewohnerin schläft → Sie schläft) oder begleitet es (ihr Zimmer, dieser Verband).\nKasus-Test für Präpositionen: Setze nach der Präposition „der Mann“ ein → wird daraus „dem Mann“ (Dativ), „den Mann“ (Akkusativ) oder „des Mannes“ (Genitiv)?",
      table: {
        headers: ["Kategorie", "Unterarten", "Funktion im Satz", "Typische Vertreter & Merkhilfe"],
        rows: [
          ["Verbgruppen", "Vollverb / Hilfsverb / Modalverb", "Bedeutung vs. Grammatik (Perfekt/Passiv) vs. Modalität", "Hilfsverben: haben, sein, werden | Modalverben: müssen, dürfen, können, sollen"],
          ["Pronomen", "Personal-, Possessiv-, Demonstrativ-, Relativpronomen", "Vermeiden Wortwiederholungen, stellen Bezüge im Text her", "ich, ihm, sie | mein, ihr, unser | dieser, jene | der, die, welches"],
          ["Präpositionen mit Dativ", "Verhältniswörter (Wo? Mit wem?)", "Zwingen das folgende Nomen in den 3. Fall (Dativ)", "aus, bei, mit, nach, seit, von, zu, gegenüber (Merkwort: mit dem...)"],
          ["Präpositionen mit Akkusativ", "Verhältniswörter (Wohin? Für wen?)", "Zwingen das folgende Nomen in den 4. Fall (Akkusativ)", "durch, für, gegen, ohne, um (Merkwort: DOGFU)"],
          ["Wechselpräpositionen", "Dativ (Wo?) oder Akkusativ (Wohin?)", "Ort/Stillstand = Dativ | Richtung/Bewegung = Akkusativ", "in, an, auf, über, unter, vor, hinter, neben, zwischen"]
        ]
      },
      examples: [
        { context: "alltag", text: "Nach dem Gespräch (Dativ) muss (Modalverb) er (Personalpronomen) den Vertrag für die Ausbildung (Akkusativ) unterschreiben (Vollverb)." },
        { context: "pflege", text: "Die Fachkraft legt die Kompresse auf die Wunde (Wohin? → Akkusativ). Danach liegt die Kompresse auf der Wunde (Wo? → Dativ)." }
      ]
    },
    {
      id: "wa-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Die 10 Wortarten im System: Flektierbar vs. Unflektierbar & Konjunktion vs. Adverb",
      rule: "Die deutsche Grammatik teilt alle 10 Wortarten in zwei Hauptgruppen: 1. Flektierbare (veränderbare) Wortarten (lassen sich deklinieren, konjugieren oder steigern) und 2. Unflektierbare Wortarten (bleiben immer exakt gleich). Besonders wichtig für Aufsätze ist der Unterschied zwischen Adverb, Konjunktion (nebenordnend) und Subjunktion (unterordnend).",
      probe: "Veränderungsprobe: Kann das Wort seine Endung je nach Fall, Zahl oder Person ändern? Ja → flektierbar. Nein → unflektierbar.\nUnterschied Präposition vs. Subjunktion: Nach einer Präposition folgt ein Nomen/Pronomen (Trotz der Erkältung...). Nach einer Subjunktion folgt ein ganzer Nebensatz mit dem Verb am Ende (Obwohl er erkältet ist...).",
      table: {
        headers: ["Hauptgruppe", "Wortart", "Veränderbarkeit (Flexion)", "Beispiele (Alltag & Fachtext)"],
        rows: [
          ["Flektierbar (5)", "1. Nomen | 2. Artikel | 3. Pronomen | 4. Numerale (Zahlwort) | 5. Adjektiv", "Deklinierbar (Kasus, Numerus, Genus); Adjektive auch komparierbar (steigerbar)", "die erste Messung, gesündere Mahlzeiten, jeglicher Kontakt"],
          ["Flektierbar", "6. Verb", "Konjugierbar (Person, Numerus, Tempus, Modus, Genus Verbi)", "dokumentierte, sei verabreicht worden, erwärmen"],
          ["Unflektierbar (4)", "7. Adverb (Umstandswort)", "Nicht veränderbar – kann allein im Vorfeld stehen!", "heute, dort, deshalb, trotzdem, sehr, folglich"],
          ["Unflektierbar", "8. Präposition (Verhältniswort)", "Nicht veränderbar – regiert einen Kasus beim Bezugsnomen", "während (des Dienstes), infolge (eines Mangels), laut (Bericht)"],
          ["Unflektierbar", "9. Konjunktion / Subjunktion", "Verbindet Hauptsätze (und, denn, aber) oder leitet Nebensätze ein (weil, sodass, obwohl)", "denn, sondern | obwohl, während (er schläft), sofern"],
          ["Unflektierbar", "10. Partikel / Interjektion", "Grad-, Fokus- oder Abtönungspartikeln ohne Satzgliedwert", "ziemlich, sogar, doch, eben, leider"]
        ]
      },
      styleComparison: {
        weakTitle: "Typische Verwechslung im Aufsatz",
        weakText: "„Trotz er hohes Fieber hatte, kam er zum Dienst.“ / „Weil der starken Schmerzen blieb sie liegen.“",
        strongTitle: "Grammatisch präzise nach Wortart",
        strongText: "„Obwohl (Subjunktion + Nebensatz) er hohes Fieber hatte...“ ODER „Trotz (Präposition + Genitiv) des hohen Fiebers...“ / „Wegen (Präposition) der starken Schmerzen...“"
      }
    },
    {
      id: "wa-th-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      title: "Wortartenwechsel in der Wissenschafts- & Fachsprache: Substantivierung & Partizipien",
      rule: "In Fachtexten der Gesundheits-, Ernährungs- und Sozialwissenschaften wechseln Wörter häufig ihre Wortart (Konversion / Derivation): Verben und Adjektive werden zu Nomen (Nominalisierung), während Partizip I (Präsenspartizip: Infinitiv + -d) und Partizip II (Perfektpartizip) als präzise Adjektiv-Attribute eingesetzt werden.",
      probe: "Nominalisierungs-Signale: Artikel (das Überwachen), Präposition + Artikel (beim Erhitzen, zum Desinfizieren), Pronomen/Mengenwort (etwas Neues, viel Wichtiges) oder typische Suffixe (-ung, -heit, -keit, -ität, -ismus).\nPartizip-Analyse: Partizip I drückt Gleichzeitigkeit & Aktiv aus (die pflegende Angehörige = sie pflegt gerade). Partizip II drückt Vorzeitigkeit & meist Passiv aus (die versorgte Wunde = sie wurde versorgt).",
      table: {
        headers: ["Phänomen", "Bildung", "Funktion im Fachtext", "Beispiel aus Gesundheit / Ernährung / Pädagogik"],
        rows: [
          ["Substantiviertes Verb", "Infinitiv + Artikel/Präposition (das/beim/zum)", "Verdichtet Prozesse zu abstrakten Begriffen", "Das frühzeitige Erkennen einer Dehydration; beim Kochen wasserlöslicher Vitamine"],
          ["Substantiviertes Adjektiv", "Nach Artikel oder unbestimmtem Zahlwort (etwas, nichts, viel)", "Bezeichnet abstrakte Eigenschaften oder Personengruppen", "Die Pflegebedürftigen; etwas Entscheidendes; das psychische Wohlbefinden"],
          ["Partizip I als Attribut", "Infinitiv + -d + Adjektivendung", "Gleichzeitig & aktiv (ersetzt einen Relativsatz)", "ein fiebersenkendes Medikament (= das Medikament, das Fieber senkt)"],
          ["Partizip II als Attribut", "ge-...-t / ge-...-en + Adjektivendung", "Abgeschlossen / passivisch (Zustand nach Handlung)", "die dokumentierte Vitalzeichenkontrolle; stark verarbeitete Lebensmittel"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "wa-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      type: "token_classify",
      title: "Grundwortarten im Bewerbungskontext bestimmen",
      prompt: "Bestimme für die markierten Wörter im Satz jeweils die passende Wortart. Nutze bei Unsicherheit die Artikel-, Ich/Er- oder Wie-Probe!",
      sentence: "Die pünktliche Schülerin beginnt morgen ein spannendes Praktikum.",
      hint: "Artikelprobe: der/die/das passt vor Nomen. Wie-Probe: Wie ist die Schülerin / das Praktikum? → Adjektiv. Ich/Er-Probe: ich beginne, sie beginnt → Verb.",
      tokens: [
        { word: "Die", options: ["Bestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Bestimmter Artikel" },
        { word: "pünktliche", options: ["Bestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Adjektiv" },
        { word: "Schülerin", options: ["Bestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Nomen" },
        { word: "beginnt", options: ["Unbestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Verb" },
        { word: "ein", options: ["Unbestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Unbestimmter Artikel" },
        { word: "spannendes", options: ["Unbestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Adjektiv" },
        { word: "Praktikum", options: ["Unbestimmter Artikel", "Nomen", "Adjektiv", "Verb"], answer: "Nomen" }
      ],
      explanation: "„Die“ (bestimmter Artikel) und „ein“ (unbestimmter Artikel) begleiten die Nomen „Schülerin“ und „Praktikum“. „pünktliche“ und „spannendes“ beschreiben näher, wie jemand oder etwas ist (Adjektive). „beginnt“ ist das konjugierte Verb."
    },
    {
      id: "wa-ex-2",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "pflege",
      type: "token_classify",
      title: "Wortarten im Pflege- und Ernährungsalltag",
      prompt: "Ordne jedem Wort aus dem Hygiene- und Küchenalltag die richtige Wortart zu.",
      sentence: "Frisches Gemüse enthält viele wichtige Vitamine.",
      hint: "Frage: Wie ist das Gemüse / wie sind die Vitamine? (Adjektiv). Was kann man mit der/die/das begleiten? (das Gemüse, die Vitamine → Nomen).",
      tokens: [
        { word: "Frisches", options: ["Nomen", "Adjektiv", "Verb"], answer: "Adjektiv" },
        { word: "Gemüse", options: ["Nomen", "Adjektiv", "Verb"], answer: "Nomen" },
        { word: "enthält", options: ["Nomen", "Adjektiv", "Verb"], answer: "Verb" },
        { word: "wichtige", options: ["Nomen", "Adjektiv", "Verb"], answer: "Adjektiv" },
        { word: "Vitamine", options: ["Nomen", "Adjektiv", "Verb"], answer: "Nomen" }
      ],
      explanation: "„Gemüse“ (das Gemüse) und „Vitamine“ (die Vitamine) sind Nomen. „Frisches“ und „wichtige“ sind Adjektive. „enthält“ (von enthalten: ich enthalte, es enthält) ist das Verb."
    },
    {
      id: "wa-ex-3",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "cloze_task",
      title: "Präpositionen und Verbgruppen im Stationsalltag",
      prompt: "Wähle die korrekte Wortart bzw. die richtige Form nach der Präposition aus.",
      hint: "Merke: „mit“, „nach“, „bei“, „von“, „zu“ verlangen immer den Dativ! Bei Wechselpräpositionen („in“, „auf“) gilt: Wohin? = Akkusativ, Wo? = Dativ.",
      items: [
        {
          textBefore: "1. Vor der Blutentnahme",
          options: ["muss (Modalverb)", "müssen (Vollverb)", "hat (Hilfsverb)"],
          answer: "muss (Modalverb)",
          textAfter: "die Pflegekraft die Hände gründlich desinfizieren."
        },
        {
          textBefore: "2. Nach",
          options: ["dem Essen (Dativ)", "den Essen (Akkusativ)", "des Essens (Genitiv)"],
          answer: "dem Essen (Dativ)",
          textAfter: "wird der Blutzucker gemessen."
        },
        {
          textBefore: "3. Der Pfleger bringt den Bewohner in",
          options: ["den Speisesaal (Wohin? → Akkusativ)", "dem Speisesaal (Wo? → Dativ)"],
          answer: "den Speisesaal (Wohin? → Akkusativ)",
          textAfter: "."
        },
        {
          textBefore: "4. Im Satz „Sie hat den Verband gewechselt“ ist das Wort „hat“ ein",
          options: ["Hilfsverb zur Bildung des Perfekts", "Modalverb", "Vollverb", "Adverb"],
          answer: "Hilfsverb zur Bildung des Perfekts",
          textAfter: "."
        }
      ],
      explanation: "„muss“ drückt eine Notwendigkeit zusammen mit dem Infinitiv „desinfizieren“ aus (Modalverb). „Nach“ verlangt stets den Dativ (nach dem Essen). „in den Speisesaal“ antwortet auf die Frage „Wohin?“ (Richtung → Akkusativ). „hat ... gewechselt“ bildet das Perfekt mithilfe des Hilfsverbs „haben“."
    },
    {
      id: "wa-ex-4",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "alltag",
      type: "choice_task",
      title: "Präposition, Subjunktion oder Konjunktionaladverb?",
      prompt: "In Prüfungsaufsätzen werden „trotz“, „obwohl“ und „trotzdem“ oft verwechselt. Welcher Satz verwendet Wortart und Satzbau grammatisch und stilistisch korrekt?",
      hint: "„Trotz“ ist eine Präposition (+ Nomen im Genitiv). „Obwohl“ ist eine Subjunktion (leitet Nebensatz mit Verb am Ende ein). „Trotzdem“ ist ein Konjunktionaladverb (steht vor dem gebeugten Verb an Position 2).",
      options: [
        "Obwohl der steigenden Preise im Supermarkt kaufen viele Familien regionale Produkte.",
        "Trotz der steigenden Preise im Supermarkt kaufen viele Familien regionale Produkte.",
        "Trotzdem die Preise im Supermarkt steigen, viele Familien kaufen regionale Produkte.",
        "Weil der steigenden Preise im Supermarkt kaufen viele Familien seltener Bio-Produkte."
      ],
      answer: "Trotz der steigenden Preise im Supermarkt kaufen viele Familien regionale Produkte.",
      explanation: "„Trotz“ ist eine Präposition und verlangt eine Nomengruppe im Genitiv („trotz der steigenden Preise“). Würde man „obwohl“ nutzen, müsste ein vollständiger Nebensatz folgen („Obwohl die Preise im Supermarkt steigen, kaufen...“)."
    },
    {
      id: "wa-ex-5",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "token_classify",
      title: "Feinanalyse im wissenschaftlichen Fachtext (Partizipien & Nominalisierungen)",
      prompt: "Bestimme die genaue grammatische Kategorie der hervorgehobenen Wörter in diesem Auszug aus einer ernährungs- und gesundheitswissenschaftlichen Analyse.",
      sentence: "Das frühzeitige Erkennen einer schleichenden Dehydration schützt pflegebedürftige Ältere trotz altersbedingten Durstverlusts.",
      hint: "Achte auf Endungen wie -d (Partizip I), Artikel vor Verben (Substantivierung) und Präpositionen mit Genitiv.",
      tokens: [
        { word: "Erkennen", options: ["Substantiviertes Verb (Nomen)", "Konjugiertes Vollverb", "Partizip I", "Adverb"], answer: "Substantiviertes Verb (Nomen)" },
        { word: "schleichenden", options: ["Partizip I (attributiv gebraucht)", "Partizip II", "Substantiviertes Adjektiv", "Präposition"], answer: "Partizip I (attributiv gebraucht)" },
        { word: "Ältere", options: ["Substantiviertes Adjektiv", "Komparativ-Adverb", "Partizip II", "Pronomen"], answer: "Substantiviertes Adjektiv" },
        { word: "trotz", options: ["Präposition (mit Genitiv)", "Subjunktion", "Konjunktionaladverb", "Konjunktion"], answer: "Präposition (mit Genitiv)" },
        { word: "altersbedingten", options: ["Zusammengesetztes Partizip II / Adjektiv", "Partizip I", "Adverb", "Nomen"], answer: "Zusammengesetztes Partizip II / Adjektiv" }
      ],
      explanation: "„Das ... Erkennen“ ist ein substantiviertes Verb. „schleichenden“ stammt von „schleichen“ + -d (Partizip I, aktivisch/gleichzeitig). „Ältere“ ist ein substantiviertes Adjektiv im Akkusativ Plural. „trotz“ ist eine Präposition mit Genitiv („altersbedingten Durstverlusts“)."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL 2: SATZGLIEDER & SATZPROBEN
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.satzglieder = {
  id: "satzglieder",
  title: "Satzglieder & die 4 Satzproben",
  kicker: "Grammatik-Säule 2 • Satzebene",
  description: "Während Wortarten einzelne Wörter betrachten, zeigen Satzglieder, welche Aufgabe ein Baustein im Satz übernimmt. Mit der Umstell-, Frage-, Ersatz- und Weglassprobe zerlegst du jeden Satz fehlerfrei.",

  theory: [
    {
      id: "sg-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Die 4 großen Satzproben & das Kernduo: Subjekt und Prädikat",
      rule: "Ein Satzglied besteht oft aus mehreren Wörtern, die fest zusammengehören. Welche Wörter ein gemeinsames Satzglied bilden, beweist die Umstellprobe (Verschiebeprobe): Alles, was nur gemeinsam vor das gebeugte Verb (an Position 1 / ins Vorfeld) verschoben werden kann, ist EIN Satzglied!",
      probe: "1. Umstellprobe (Verschiebeprobe): Verschiebe Wortgruppen im Satz. Was zusammenbleibt, ist ein Satzglied.\n2. Frageprobe: Wer oder was? → Subjekt. Was tut / was geschieht? → Prädikat.\n3. Weglassprobe (Abstrichprobe): Welche Satzglieder können weggelassen werden, ohne dass der Satz ungrammatisch wird? (Das zeigt das Satzminimum).\n4. Ersatzprobe: Ersetze eine ganze Wortgruppe durch ein einziges Pronomen oder Adverb (Die neue Schülerin aus Ulm → Sie).",
      table: {
        headers: ["Satzglied", "Frageprobe", "Merkmale & Tipps", "Beispiel"],
        rows: [
          ["Prädikat (Satzkern)", "Was tut das Subjekt? Was geschieht?", "Besteht immer aus dem Verb / den Verben des Satzes (einteilig oder mehrteilig als Satzklammer!)", "Die Schülerin [schreibt] heute einen Text. / Sie [hat] den Text [geschrieben]."],
          ["Subjekt (Satzgegenstand)", "Wer oder was?", "Steht immer im 1. Fall (Nominativ) und bestimmt die Endung des gebeugten Verbs", "[Die freundliche Ärztin] untersucht den Patienten."]
        ]
      },
      examples: [
        { context: "alltag", text: "Umstellprobe: [Morgen] | [besucht] | [unsere Klasse] | [die Berufsmesse]. → [Unsere Klasse] | [besucht] | [morgen] | [die Berufsmesse]." },
        { context: "pflege", text: "Mehrteiliges Prädikat: [Die Pflegefachkraft] (Subjekt) | [misst] (Prädikat Teil 1) | [vor dem Frühstück] | [den Blutdruck] | [nach] (Prädikat Teil 2)." }
      ]
    },
    {
      id: "sg-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Die Objekte (Akkusativ-, Dativ-, Genitiv- & Präpositionalobjekt) und die 4 Haupt-Adverbiale",
      rule: "Verben verlangen oft Ergänzungen (Objekte): Wen oder was? → Akkusativobjekt. Wem? → Dativobjekt. Außerdem geben Adverbiale Bestimmungen die Umstände an (Zeit, Ort, Art & Weise, Grund).",
      probe: "Objekt-Check: Wird der Fall (Kasus) vom Verb bestimmt? → Objekt.\nAdverbial-Check: Antwortet das Satzglied auf Wann? (temporal), Wo/Wohin? (lokal), Wie/Womit? (modal) oder Warum/Weshalb? (kausal)? → Adverbiale Bestimmung!",
      table: {
        headers: ["Satzglied", "Erfragung (Frageprobe)", "Beispiel (Alltag)", "Beispiel (Gesundheit / Ernährung / Soziales)"],
        rows: [
          ["Akkusativobjekt (4. Fall)", "Wen oder was?", "Er schreibt [eine Bewerbung].", "Die Köchin schneidet [das frische Gemüse]."],
          ["Dativobjekt (3. Fall)", "Wem?", "Sie hilft [dem neuen Kollegen].", "Der Pfleger reicht [der Bewohnerin] das Wasser."],
          ["Genitivobjekt (2. Fall)", "Wessen?", "Wir gedenken [der Opfer].", "Der Patient bedarf [einer intensiven Betreuung]."],
          ["Präpositionalobjekt", "Präposition + wen/was/wem? (z. B. Worauf? Womit?)", "Sie wartet [auf den Bus].", "Die Erzieherin achtet [auf eine ruhige Atmosphäre]."],
          ["Adverbiale der Zeit (temporal)", "Wann? Seit wann? Wie lange?", "[Am Montag] beginnt der Kurs.", "[Vor der Medikamentengabe] prüft sie die Dosis."],
          ["Adverbiale des Ortes (lokal)", "Wo? Wohin? Woher?", "Er arbeitet [in der Werkstatt].", "Die Vitamine werden [im Dünndarm] aufgenommen."],
          ["Adverbiale der Art & Weise (modal)", "Wie? Auf welche Weise? Womit?", "Sie liest den Text [sorgfältig].", "Er desinfiziert die Fläche [mit einem Tuch]."],
          ["Adverbiale des Grundes (kausal)", "Warum? Weshalb? Wodurch?", "[Wegen des Staus] kam er spät.", "[Aufgrund von Eisenmangel] fühlt sie sich müde."]
        ]
      }
    },
    {
      id: "sg-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Präpositionalobjekt vs. Adverbiale Bestimmung & weitere Adverbialtypen (final, konditional, konzessiv)",
      rule: "Viele Satzglieder beginnen mit einer Präposition (z. B. „auf dem Tisch“ vs. „auf die Laborwerte“). Wie unterscheidet man ein Präpositionalobjekt von einer adverbialen Bestimmung? Beim Präpositionalobjekt ist die Präposition fest an das Verb gebunden (warten auf, achten auf, sich interessieren für) und verliert ihre räumliche Eigenbedeutung!",
      probe: "Fragewort-Test:\n• Fragst du mit Wo / Wohin / Wann / Warum / Wie? → Adverbiale Bestimmung (Sie steht auf dem Flur → Wo?).\n• Musst du die Präposition in die Frage einbauen (Worauf / Auf wen wartet sie? Wovon hängt die Heilung ab?) → Präpositionalobjekt!",
      table: {
        headers: ["Satzglied / Unterart", "Frageprobe", "Typische Signalwörter", "Beispiel aus Fachtexten"],
        rows: [
          ["Präpositionalobjekt", "Worauf? Wovon? Womit? Für wen?", "abhängen von, leiden an, achten auf, warnen vor", "Der Behandlungserfolg hängt [von der Mitarbeit des Patienten] ab."],
          ["Adverbiale des Zwecks (final)", "Wozu? Zu welchem Zweck?", "zur, zwecks, um ... zu, für", "[Zur Vorbeugung von Infektionen] trägt das Team Handschuhe."],
          ["Adverbiale der Bedingung (konditional)", "Unter welcher Bedingung? Wann?", "bei, im Falle von, falls", "[Bei anhaltendem Fieber] muss ein Arzt konsultiert werden."],
          ["Adverbiale des Gegengrundes (konzessiv)", "Trotz welchen Umstands?", "trotz, ungeachtet, obwohl", "[Trotz ausgewogener Kost] trat ein Vitamin-D-Mangel auf."],
          ["Adverbiale der Folge (konsekutiv)", "Mit welcher Folge?", "sodass, infolgedessen, zur Freude", "Das Protein denaturiert [unter Verlust seiner Funktion]."]
        ]
      }
    },
    {
      id: "sg-th-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      title: "Attribute (Satzgliedteile) vs. eigenständige Satzglieder & Prädikativum",
      rule: "Ein Attribut ist KEIN eigenes Satzglied, sondern nur ein Satzgliedteil (eine Beifügung zu einem Nomen). Es lässt sich bei der Umstellprobe NICHT allein ins Vorfeld vor das Verb verschieben, sondern wandert immer zusammen mit seinem Bezugsnomen! Eine Sonderrolle spielt außerdem das Prädikativum (Gleichsetzungsnominativ/Prädikatsadjektiv nach Verben wie sein, werden, bleiben, heißen).",
      probe: "Allein-ins-Vorfeld-Probe für Attribute:\nSatz: „Die Versorgung [chronischer Wunden] erfordert Fachwissen.“\nVersuch: *„[Chronischer Wunden] erfordert die Versorgung Fachwissen.“ → Ungrammatisch! „chronischer Wunden“ ist kein eigenes Satzglied, sondern ein Genitivattribut zum Subjektkern „Die Versorgung“.",
      table: {
        headers: ["Attribut-Art / Sonderform", "Position & Bauweise", "Beispiel (Attribut in eckigen Klammern)", "Bezugswort (Kern)"],
        rows: [
          ["Adjektiv-/Partizipialattribut", "Links vom Nomen (vorangestellt)", "Die [fachgerecht dokumentierte] Pflegeplanung", "Pflegeplanung"],
          ["Genitivattribut", "Meist rechts vom Nomen (Wessen?)", "Die Resorption [wasserlöslicher Vitamine]", "Die Resorption"],
          ["Präpositionalattribut", "Rechts vom Nomen (Präposition + Nomen)", "Der Bedarf [an essenziellen Aminosäuren]", "Der Bedarf"],
          ["Apposition (Beisatz)", "Nomen im selben Kasus wie das Bezugswort", "Ascorbinsäure, [ein wichtiges Antioxidans], schützt Zellen.", "Ascorbinsäure"],
          ["Attributsatz (Relativsatz)", "Nebensatz, der ein Nomen näher bestimmt", "Kinder, [die früh gefördert werden], entwickeln sich sicher.", "Kinder"],
          ["Prädikativum (Gleichsetzungsglied)", "Nach Kopulaverben (sein, werden, bleiben)", "Empathie ist [eine zentrale Kompetenz] / bleibt [wichtig].", "Bezieht sich über das Verb aufs Subjekt"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "sg-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      type: "token_classify",
      title: "Subjekt, Prädikat und Objekte mit der Frageprobe bestimmen",
      prompt: "Bestimme die Satzglieder des folgenden Satzes mithilfe der Frageprobe (Wer oder was? Was tut? Wem? Wen oder was?).",
      sentence: "Der Ausbilder erklärt den neuen Azubis heute die Sicherheitsregeln.",
      hint: "Wer oder was erklärt? → Subjekt. Was tut er? → Prädikat. Wem erklärt er es? → Dativobjekt. Wann? → Adverbiale der Zeit. Wen oder was erklärt er? → Akkusativobjekt.",
      tokens: [
        { word: "Der Ausbilder", options: ["Subjekt", "Prädikat", "Dativobjekt", "Akkusativobjekt", "Temporales Adverbial"], answer: "Subjekt" },
        { word: "erklärt", options: ["Subjekt", "Prädikat", "Dativobjekt", "Akkusativobjekt", "Temporales Adverbial"], answer: "Prädikat" },
        { word: "den neuen Azubis", options: ["Subjekt", "Prädikat", "Dativobjekt", "Akkusativobjekt", "Temporales Adverbial"], answer: "Dativobjekt" },
        { word: "heute", options: ["Subjekt", "Prädikat", "Dativobjekt", "Akkusativobjekt", "Temporales Adverbial"], answer: "Temporales Adverbial" },
        { word: "die Sicherheitsregeln", options: ["Subjekt", "Prädikat", "Dativobjekt", "Akkusativobjekt", "Temporales Adverbial"], answer: "Akkusativobjekt" }
      ],
      explanation: "„Der Ausbilder“ (Wer oder was? → Subjekt) „erklärt“ (Prädikat) „den neuen Azubis“ (Wem? → Dativobjekt) „heute“ (Wann? → Temporales Adverbial) „die Sicherheitsregeln“ (Wen oder was? → Akkusativobjekt)."
    },
    {
      id: "sg-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "token_classify",
      title: "Satzglieder und Adverbiale im Pflegebericht",
      prompt: "Welche Funktion haben die Satzglieder in diesem Satz aus einer Pflegedokumentation?",
      sentence: "Wegen starker Halsschmerzen trinkt der Bewohner im Speisesaal langsam warmen Kamillentee.",
      hint: "Warum trinkt er? → Kausal. Wo trinkt er? → Lokal. Wie trinkt er? → Modal. Wen oder was trinkt er? → Akkusativobjekt.",
      tokens: [
        { word: "Wegen starker Halsschmerzen", options: ["Kausales Adverbial (Grund)", "Lokales Adverbial (Ort)", "Modales Adverbial (Art & Weise)", "Subjekt", "Akkusativobjekt"], answer: "Kausales Adverbial (Grund)" },
        { word: "trinkt", options: ["Prädikat", "Subjekt", "Akkusativobjekt", "Modales Adverbial (Art & Weise)"], answer: "Prädikat" },
        { word: "der Bewohner", options: ["Subjekt", "Dativobjekt", "Akkusativobjekt", "Lokales Adverbial (Ort)"], answer: "Subjekt" },
        { word: "im Speisesaal", options: ["Lokales Adverbial (Ort)", "Kausales Adverbial (Grund)", "Modales Adverbial (Art & Weise)", "Dativobjekt"], answer: "Lokales Adverbial (Ort)" },
        { word: "langsam", options: ["Modales Adverbial (Art & Weise)", "Temporales Adverbial (Zeit)", "Akkusativobjekt", "Prädikat"], answer: "Modales Adverbial (Art & Weise)" },
        { word: "warmen Kamillentee", options: ["Akkusativobjekt", "Subjekt", "Dativobjekt", "Modales Adverbial (Art & Weise)"], answer: "Akkusativobjekt" }
      ],
      explanation: "Warum? → „Wegen starker Halsschmerzen“ (kausal). Wer? → „der Bewohner“ (Subjekt). Wo? → „im Speisesaal“ (lokal). Wie? → „langsam“ (modal). Wen oder was? → „warmen Kamillentee“ (Akkusativobjekt)."
    },
    {
      id: "sg-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "choice_task",
      title: "Präpositionalobjekt oder Adverbiale Bestimmung?",
      prompt: "In welchem der folgenden Sätze ist die unterstrichene Präpositionalgruppe ein **Präpositionalobjekt** (und KEINE adverbiale Bestimmung)?",
      hint: "Prüfe, ob das Verb die Präposition fest regiert (Frage: Worauf? Woran? Wovon?) oder ob nach Ort (Wo?), Zeit (Wann?) oder Grund (Warum?) gefragt wird.",
      options: [
        "Die Erzieherin wartet im Gruppenraum [auf die Rückkehr der Eltern].",
        "Die Medikamente lagern [in einem abschließbaren Schrank].",
        "[Vor der Operation] darf der Patient keine feste Nahrung zu sich nehmen.",
        "[Durch regelmäßige Bewegung] lässt sich das Herz-Kreislauf-System stärken."
      ],
      answer: "Die Erzieherin wartet im Gruppenraum [auf die Rückkehr der Eltern].",
      explanation: "Bei „warten auf“ gehört die Präposition „auf“ fest zum Verb (Frage: Worauf / Auf wen wartet sie? → Präpositionalobjekt). Die anderen drei Beispiele sind Adverbiale: „in einem Schrank“ (Wo? → lokal), „Vor der Operation“ (Wann? → temporal), „Durch regelmäßige Bewegung“ (Wodurch/Wie? → modal/instrumental)."
    },
    {
      id: "sg-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "token_classify",
      title: "Attribut (Satzgliedteil) vs. eigenständiges Satzglied unterscheiden",
      prompt: "Entscheide mithilfe der Umstellprobe für die Bausteine des Satzes: Handelt es sich um ein eigenständiges Satzglied oder um ein nachgestelltes Attribut (Satzgliedteil)?",
      sentence: "Der Mangel an Vitamin B12 verursacht bei älteren Menschen neurologische Symptome.",
      hint: "Versuche, „an Vitamin B12“ allein vor das Verb „verursacht“ zu stellen (*„An Vitamin B12 verursacht der Mangel...“). Geht das ohne das Bezugswort „Der Mangel“?",
      tokens: [
        { word: "Der Mangel an Vitamin B12", options: ["Gesamtes Subjekt (inkl. Attribut)", "Präpositionalobjekt", "Kausales Adverbial", "Akkusativobjekt"], answer: "Gesamtes Subjekt (inkl. Attribut)" },
        { word: "an Vitamin B12 (allein betrachtet)", options: ["Präpositionalattribut zum Nomen „Mangel“ (kein eigenes Satzglied)", "Eigenständiges Präpositionalobjekt", "Lokales Adverbial"], answer: "Präpositionalattribut zum Nomen „Mangel“ (kein eigenes Satzglied)" },
        { word: "verursacht", options: ["Prädikat", "Subjekt", "Attribut"], answer: "Prädikat" },
        { word: "bei älteren Menschen", options: ["Eigenständiges Satzglied (Adverbial / Präpositionalgruppe)", "Attribut zu „Mangel“", "Subjekt"], answer: "Eigenständiges Satzglied (Adverbial / Präpositionalgruppe)" },
        { word: "neurologische Symptome", options: ["Akkusativobjekt (mit Adjektivattribut „neurologische“)", "Genitivattribut", "Prädikativum"], answer: "Akkusativobjekt (mit Adjektivattribut „neurologische“)" }
      ],
      explanation: "„an Vitamin B12“ hängt vom Nomen „Der Mangel“ ab (Welcher Mangel?) und kann nur gemeinsam mit ihm ins Vorfeld verschoben werden → Präpositionalattribut. „bei älteren Menschen“ hingegen lässt sich problemlos allein ins Vorfeld stellen („Bei älteren Menschen verursacht der Mangel an Vitamin B12 neurologische Symptome“) → eigenständiges Satzglied."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL 3: FLEXIONEN (KASUS, TEMPUS, MODUS, AKTIV/PASSIV)
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.flexionen = {
  id: "flexionen",
  title: "Flexionen: Kasus, Tempus, Konjunktiv & Passiv",
  kicker: "Grammatik-Säule 3 • Wortformen & Beugung",
  description: "Flexion bedeutet Wortbeugung: Nomen, Artikel, Pronomen und Adjektive werden dekliniert (4 Fälle); Verben werden konjugiert (Zeiten, Indikativ/Konjunktiv für indirekte Rede sowie Aktiv und Passiv für Fachtexte).",

  theory: [
    {
      id: "fl-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Deklination: Die 4 Fälle (Kasus) sicher beherrschen",
      rule: "Im Deutschen zeigen Artikel, Pronomen, Adjektive und Nomen durch ihre Endung an, in welchem der 4 Fälle (Kasus) sie stehen. Der Fall verrät die Rolle im Satz!",
      probe: "Ersatzprobe mit „der gute Mann“ (Maskulinum Singular): Weil nur im Maskulinum Singular alle 4 Artikelformen unterschiedlich lauten (der – des – dem – den), kannst du im Zweifel jedes Nomen im Kopf kurz durch „der Mann“ ersetzen!",
      table: {
        headers: ["Fall (Kasus)", "Frage", "Maskulinum (der)", "Femininum (die)", "Neutrum (das)", "Plural (die)"],
        rows: [
          ["1. Fall: Nominativ", "Wer oder was?", "der kranke Patient", "die neue Schülerin", "das frische Brot", "die stabilen Werte"],
          ["2. Fall: Genitiv", "Wessen?", "des kranken Patienten", "der neuen Schülerin", "des frischen Brotes", "der stabilen Werte"],
          ["3. Fall: Dativ", "Wem? (Wo?)", "dem kranken Patienten", "der neuen Schülerin", "dem frischen Brot", "den stabilen Werten"],
          ["4. Fall: Akkusativ", "Wen oder was? (Wohin?)", "den kranken Patienten", "die neue Schülerin", "das frische Brot", "die stabilen Werte"]
        ]
      },
      examples: [
        { context: "pflege", text: "Achtung N-Deklination: Maskuline Nomen wie „der Patient“, „der Bewohner“, „der Klient“, „der Kollege“ bekommen im Genitiv, Dativ und Akkusativ die Endung -(e)n: Ich helfe dem Patienten / Ich rufe den Patienten." },
        { context: "alltag", text: "Männlicher Ersatztest: „Ich helfe [die Frau oder der Frau?]“ → Test mit „der Mann“: „Ich helfe dem Mann“ (Dativ) → Also auch Dativ bei Femininum: „Ich helfe der Frau“." }
      ]
    },
    {
      id: "fl-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Konjugation: Die 6 Zeitformen (Tempora) und ihr Einsatz in Schule & Beruf",
      rule: "Jede Textart verlangt eine feste Hauptzeitform! Ein Unfall- oder Pflegebericht steht im Präteritum; eine Inhaltsangabe oder Sachtextanalyse steht im Präsens; mündliche Erzählungen nutzen das Perfekt.",
      probe: "Vorzeitigkeits-Regel:\n• Schreibst du im Präsens und blickst auf etwas Abgeschlossenes zurück → Wechsel ins Perfekt.\n• Schreibst du im Präteritum (Bericht) und blickst auf etwas noch Früheres zurück → Wechsel ins Plusquamperfekt (hatte / war + Partizip II).",
      table: {
        headers: ["Tempus (Zeitform)", "Bildung", "Typische Verwendung in Prüfungen", "Beispiel (3. Person Singular)"],
        rows: [
          ["Präsens (Gegenwart)", "Verbstamm + Personalendung", "Sachtextanalyse, Inhaltsangabe, Vorgangsbeschreibung, Fachgespräch", "sie misst / sie dokumentiert"],
          ["Präteritum (1. Vergangenheit)", "Präteritumstamm + Endung", "Sachbericht, Unfallbericht, Pflegebericht, Erzählung", "sie maß / sie dokumentierte"],
          ["Perfekt (2. Vergangenheit)", "haben/sein (Präsens) + Partizip II", "Mündliche Kommunikation, Rückblick aus dem Präsens", "sie hat gemessen / ist gekommen"],
          ["Plusquamperfekt (Vorvergangenheit)", "hatte/war (Präteritum) + Partizip II", "Vorzeitigkeit in Berichten im Präteritum (Nachdem er gestürzt war...)", "sie hatte gemessen / war gestürzt"],
          ["Futur I (Zukunft)", "werden (Präsens) + Infinitiv", "Prognose, Pflegeziel, Absichtserklärung", "sie wird messen"],
          ["Futur II (vollendete Zukunft)", "werden + Partizip II + haben/sein", "Vermutung über Abgeschlossenes / Abschluss in der Zukunft", "sie wird gemessen haben"]
        ]
      }
    },
    {
      id: "fl-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Aktiv vs. Vorgangspassiv & Zustandspassiv (für Sachtexte, Berichte & Vorgangsbeschreibungen)",
      rule: "Im Aktiv steht der Handelnde (Agens) im Mittelpunkt. Im Passiv steht die Handlung oder das Ergebnis im Mittelpunkt – deshalb ist das Passiv das wichtigste Stilmittel in Fach-, Pflege-, Labor- und Sachtexten! Man unterscheidet Vorgangspassiv (werden + Partizip II) und Zustandspassiv (sein + Partizip II).",
      probe: "Umwandlungs-Probe (Aktiv → Passiv):\n1. Das Akkusativobjekt des Aktivsatzes wird zum Subjekt (Nominativ!) des Passivsatzes.\n2. Das Verb wird zu „werden + Partizip II“ (Vorgangspassiv).\n3. Das ehemalige Subjekt (der Täter) fällt weg oder wird mit „von / durch“ ergänzt.",
      table: {
        headers: ["Form (Genus Verbi)", "Bauform", "Fokus / Bedeutung", "Beispiel aus Pflege & Ernährung"],
        rows: [
          ["Aktiv (Tatform)", "Konjugiertes Vollverb", "Wer tut etwas? (Handelnde Person steht im Fokus)", "Die Pflegekraft versorgt die Wunde steril."],
          ["Vorgangspassiv (Leideform)", "werden + Partizip II", "Was geschieht gerade? (Prozess / Vorgang steht im Fokus)", "Die Wunde wird (von der Pflegekraft) steril versorgt."],
          ["Vorgangspassiv Präteritum", "wurde + Partizip II", "Was geschah? (Standard im sachlichen Unfall-/Pflegebericht)", "Die Wunde wurde sofort steril versorgt."],
          ["Zustandspassiv (Sein-Passiv)", "sein + Partizip II", "Welcher Zustand ist erreicht? (Ergebnis nach Abschluss)", "Die Wunde ist nun steril versorgt."]
        ]
      },
      styleComparison: {
        weakTitle: "Zu persönlich / umgangssprachlich im Fachbericht",
        weakText: "„Man tut das Gemüse erst waschen und dann schneidet man es klein und kocht es schonend.“",
        strongTitle: "Sachliches Vorgangs- und Zustandspassiv",
        strongText: "„Zunächst wird das Gemüse gründlich gewaschen, anschließend zerkleinert und schonend gegart (Vorgangspassiv), bis es bissfest gegart ist (Zustandspassiv).“"
      }
    },
    {
      id: "fl-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Modus: Konjunktiv I (Indirekte Rede in Sachtextanalysen) & Konjunktiv II (Ersatzform & Irrealis)",
      rule: "Wenn du in einer Sachtextanalyse, Erörterung oder im Pflegebericht wiedergibst, was ein Autor, Arzt oder Patient gesagt hat, musst du die indirekte Rede im Konjunktiv I verwenden (Distanzierung / Neutralität!). Nur wenn der Konjunktiv I exakt gleich aussieht wie der Indikativ (oft bei „sie/Plural“), weicht man auf den Konjunktiv II aus.",
      probe: "3-Stufen-Regel für die indirekte Rede im Abitur & in der Mittleren Reife:\n1. Erste Wahl: Konjunktiv I (Verbstamm + -e / -est / -e / -en / -et / -en; von „sein“: er sei, sie seien).\n2. Ist Konjunktiv I = Indikativ? (z. B. „sie haben“, „sie gehen“) → Zweite Wahl: Konjunktiv II („sie hätten“, „sie gingen“).\n3. Klingt der Konjunktiv II veraltet (z. B. „sie schwömmen“)? → Dritte Wahl: „würde + Infinitiv“.",
      table: {
        headers: ["Verb", "Indikativ (Direkte Rede)", "Konjunktiv I (1. Wahl: 3. Pers. Sg.)", "Plural (3. Pers. Pl.) mit Ersatzregel", "Vergangenheit der indirekten Rede"],
        rows: [
          ["sein", "er ist / sie sind", "er sei", "sie seien (eindeutig Konj. I!)", "er sei gewesen / sie seien gewesen"],
          ["haben", "er hat / sie haben", "er habe", "sie hätten (Konj. II, da „sie haben“ = Indikativ)", "er habe gehabt / sie hätten gehabt"],
          ["können", "er kann / sie können", "er könne", "sie könnten (Konj. II als Ersatz)", "er habe gekonnt"],
          ["führen", "es führt / sie führen", "es führe", "sie führten (oder: würden führen)", "es habe geführt"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "fl-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "pflege",
      type: "cloze_task",
      title: "Kasus-Training & N-Deklination im Stationsalltag",
      prompt: "Setze die Nomen und Artikel im richtigen Fall (Kasus) ein. Achte auch auf die N-Deklination bei „der Patient“ und „der Bewohner“!",
      hint: "Frage nach dem Satzglied: Wem hilft sie? → Dativ. Wen untersucht der Arzt? → Akkusativ. Wessen Akte? → Genitiv.",
      items: [
        {
          textBefore: "1. Die Pflegefachkraft hilft",
          options: ["dem älteren Patienten (Dativ)", "den älteren Patienten (Akkusativ)", "der ältere Patient (Nominativ)"],
          answer: "dem älteren Patienten (Dativ)",
          textAfter: "beim Aufstehen."
        },
        {
          textBefore: "2. Die Ärztin untersucht",
          options: ["den neuen Bewohner (Akkusativ)", "dem neuen Bewohner (Dativ)", "der neue Bewohner (Nominativ)"],
          answer: "den neuen Bewohner (Akkusativ)",
          textAfter: "im Behandlungszimmer."
        },
        {
          textBefore: "3. Auf dem Tisch liegt die Akte",
          options: ["der kranken Frau (Genitiv)", "die kranke Frau (Akkusativ)", "den kranken Frauen (Dativ)"],
          answer: "der kranken Frau (Genitiv)",
          textAfter: "."
        }
      ],
      explanation: "1. „helfen“ verlangt den Dativ (Wem? → dem älteren Patienten). 2. „untersuchen“ verlangt den Akkusativ (Wen oder was? → den neuen Bewohner). 3. „die Akte“ + Wessen? → Genitiv Femininum („der kranken Frau“)."
    },
    {
      id: "fl-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "alltag",
      type: "cloze_task",
      title: "Zeitformen (Tempora) im Unfall- und Praktikumsbericht",
      prompt: "Ein sachlicher Bericht wird im Präteritum verfasst. Was zeitlich noch davor passiert ist (Vorzeitigkeit), muss im Plusquamperfekt stehen. Wähle die richtigen Verbformen!",
      hint: "Präteritum = 1. Vergangenheit (geschah, informierte). Plusquamperfekt = hatte/war + Partizip II (nach „nachdem“!).",
      items: [
        {
          textBefore: "1. Am 14. November",
          options: ["ereignete sich (Präteritum)", "hat sich ereignet (Perfekt)", "ereignet sich (Präsens)"],
          answer: "ereignete sich (Präteritum)",
          textAfter: "in der Lehrküche ein Arbeitsunfall."
        },
        {
          textBefore: "2. Nachdem der Schüler das heiße Blech ohne Handschuhe",
          options: ["angefasst hatte (Plusquamperfekt)", "anfasste (Präteritum)", "angefasst hat (Perfekt)"],
          answer: "angefasst hatte (Plusquamperfekt)",
          textAfter: ", verbrannte er sich die Finger."
        },
        {
          textBefore: "3. Die Lehrkraft kühlte die Hand sofort und",
          options: ["verständigte (Präteritum)", "verständigt (Präsens)", "wird verständigen (Futur I)"],
          answer: "verständigte (Präteritum)",
          textAfter: "das Sekretariat."
        }
      ],
      explanation: "Berichte stehen im Präteritum („ereignete sich“, „verbrannte“, „verständigte“). Da das Anfassen des heißen Blechs zeitlich VOR der Verbrennung lag („Nachdem...“), muss hier das Plusquamperfekt („angefasst hatte“) stehen."
    },
    {
      id: "fl-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "cloze_task",
      title: "Aktiv, Vorgangspassiv und Zustandspassiv gezielt einsetzen",
      prompt: "Bestimme die vorliegende Form bzw. wandle den Satz in das geforderte Passiv um.",
      hint: "Vorgangspassiv = Form von „werden“ + Partizip II. Zustandspassiv = Form von „sein“ + Partizip II.",
      items: [
        {
          textBefore: "1. Aktiv: „Das Labor analysiert die Blutprobe.“ → Vorgangspassiv Präsens: „Die Blutprobe",
          options: ["wird (vom Labor) analysiert", "ist (vom Labor) analysiert", "wurde (vom Labor) analysiert"],
          answer: "wird (vom Labor) analysiert",
          textAfter: ".“"
        },
        {
          textBefore: "2. „Alle Instrumente sind bereits steril verpackt.“ – Hierbei handelt es sich um das",
          options: ["Zustandspassiv (Präsens)", "Vorgangspassiv (Präsens)", "Aktiv (Perfekt)"],
          answer: "Zustandspassiv (Präsens)",
          textAfter: "."
        },
        {
          textBefore: "3. Vorgangspassiv Präteritum für den Pflegebericht: „Die Vitalwerte",
          options: ["wurden stündlich kontrolliert", "werden stündlich kontrolliert", "waren stündlich kontrolliert"],
          answer: "wurden stündlich kontrolliert",
          textAfter: ".“"
        }
      ],
      explanation: "1. Vorgangspassiv Präsens = „wird analysiert“. 2. „sind ... verpackt“ beschreibt das abgeschlossene Resultat mit „sein + Partizip II“ → Zustandspassiv. 3. Im Bericht (Präteritum) lautet das Vorgangspassiv „wurden kontrolliert“."
    },
    {
      id: "fl-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "cloze_task",
      title: "Indirekte Rede (Konjunktiv I & II) für die Sachtextanalyse",
      prompt: "Gib die Aussagen einer Ernährungsstudie in korrekter indirekter Rede wieder. Beachte die Ersatzregel (Konjunktiv II nur dann, wenn Konjunktiv I mit dem Indikativ identisch ist!).",
      hint: "Bei der 3. Person Singular (er/sie/es) ist der Konjunktiv I immer eindeutig (sei, habe, führe, könne). Bei der 3. Person Plural (sie) ist nur „seien“ eindeutig; bei „haben/können“ weicht man im Plural auf „hätten/könnten“ aus!",
      items: [
        {
          textBefore: "1. Die Autorin betont, eine ausgewogene Mikrobiota",
          options: ["sei (Konjunktiv I)", "wäre (Konjunktiv II)", "ist (Indikativ)"],
          answer: "sei (Konjunktiv I)",
          textAfter: "für das Immunsystem unverzichtbar."
        },
        {
          textBefore: "2. Zudem erklärt sie, stark zuckerhaltige Getränke",
          options: ["hätten (Konj. II als Ersatz im Plural)", "haben (Indikativ/Konj. I identisch)", "habe (Singular)"],
          answer: "hätten (Konj. II als Ersatz im Plural)",
          textAfter: "einen negativen Einfluss auf den Stoffwechsel."
        },
        {
          textBefore: "3. Rückblick (Vergangenheit in der indirekten Rede): Die Studie habe gezeigt, dass der Zuckerkonsum in den letzten zehn Jahren stark",
          options: ["angestiegen sei", "anstieg", "angestiegen wäre"],
          answer: "angestiegen sei",
          textAfter: "."
        }
      ],
      explanation: "1. „sei“ ist der eindeutige Konjunktiv I (3. Pers. Sg.). 2. Da „Getränke haben“ im Konjunktiv I Plural nicht vom Indikativ unterscheidbar ist, greift die Ersatzform Konjunktiv II („hätten“). 3. Vergangenheit in der indirekten Rede wird mit „habe/sei + Partizip II“ gebildet („angestiegen sei“)."
    }
  ]
};
