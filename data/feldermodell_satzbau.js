/* ==========================================================================
   SprachKompass – Mathilde-Weber-Schule
   Grammatik-Module A4–A5: Topologisches Feldermodell & Satzbau / Komma
   (Sprachlich gestuft von einfacher Sprache auf Stufe 1 bis Abitur auf Stufe 4)
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

/* --------------------------------------------------------------------------
   MODUL A4: TOPOLOGISCHES FELDERMODELL
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.feldermodell = {
  id: "feldermodell",
  title: "Topologisches Feldermodell",
  kicker: "Satzarchitektur",
  description: "Das Feldermodell zeigt den Bauplan des deutschen Satzes: Wo stehen die Verben und wo haben die anderen Satzteile Platz?",

  theory: [
    /* STUFE 1: Einfache, klare Sprache */
    {
      id: "fm-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Die Satzklammer im Aussagesatz: Warum das Verb den Satz einrahmt",
      rule: "Im deutschen Aussagesatz gibt es eine feste Regel für das Verb:\n• Das erste Verb (das sich an die Person anpasst: ich gehe, sie hat, er muss) steht immer auf Platz 2. Das ist die Linke Satzklammer.\n• Vor diesem Verb ist das Vorfeld (Platz 1). Dort darf immer nur EIN einziger Baustein stehen!\n• Wenn das Verb aus zwei Teilen besteht (z. B. „hat ... gekocht“, „muss ... lernen“, „nimmt ... mit“), wandert der zweite Verbteil ganz ans Ende in die Rechte Satzklammer. Die beiden Verbteile rahmen die Satzmitte (das Mittelfeld) wie eine Klammer ein.",
      workedExample: {
        sentence: "„Morgen schreiben wir im Unterricht einen kurzen Test.“",
        steps: [
          "Schritt 1 (Verb für die Linke Klammer suchen): Was ist das gebeugte Verb? -> „schreiben“ (Linke Satzklammer, Platz 2).",
          "Schritt 2 (Vorfeld prüfen): Was steht allein vor dem Verb? -> „Morgen“ (Vorfeld, Platz 1).",
          "Schritt 3 (Mittelfeld & Rechte Klammer): Alles nach „schreiben“ („wir im Unterricht einen kurzen Test“) steht im Mittelfeld; die Rechte Klammer bleibt hier leer, weil es nur ein Verb gibt."
        ]
      },
      probe: "Die Platz-1-Regel (Vorfeld):\nEgal ob am Satzanfang nur ein kurzes Wort („Heute“) oder eine längere Gruppe („Die neue Schülerin aus meiner Klasse“) steht – direkt danach muss immer das Verb in der Linken Satzklammer folgen!",
      felderDemos: [
        {
          label: "Satz mit zwei Verben (muss ... abgeben)",
          vf: "Die Schülerin",
          lsk: "muss",
          mf: "heute den Bericht",
          rsk: "abgeben.",
          nf: "—"
        },
        {
          label: "Umgestellt: Zeit auf Platz 1 (Vorfeld)",
          vf: "Heute",
          lsk: "muss",
          mf: "die Schülerin den Bericht",
          rsk: "abgeben.",
          nf: "—"
        },
        {
          label: "Trennbares Verb (mit-nehmen)",
          vf: "Der Schüler",
          lsk: "nimmt",
          mf: "morgen sein Wörterbuch in die Schule",
          rsk: "mit.",
          nf: "—"
        }
      ]
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "fm-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Aussagesatz, Fragesatz und Nebensatz im Feldermodell vergleichen",
      rule: "Mit den 5 Feldern erkennst du sofort den Unterschied zwischen drei Satzarten:\n1. Aussagesatz: Im Vorfeld steht ein Baustein, in der Linken Satzklammer steht das Verb („Sie lernt heute für den Test“).\n2. Ja/Nein-Fragesatz & Aufforderung: Das Vorfeld bleibt leer! Der Satz startet direkt mit dem Verb in der Linken Satzklammer („Lernt sie heute für den Test?“).\n3. Nebensatz (mit weil, dass, wenn, obwohl): Im Nebensatz steht das Bindewort (z. B. „weil“) in der Linken Satzklammer. Weil dieser Platz nun besetzt ist, müssen alle Verben ans Ende in die Rechte Satzklammer wandern!",
      probe: "Warum steht das Verb im Nebensatz ganz hinten?\nMerke dir: Die Linke Satzklammer hat nur einen einzigen Stuhl. Setzt sich dort ein Bindewort wie „weil“, „dass“, „obwohl“ oder „wenn“ hin, muss das Verb nach hinten in die Rechte Satzklammer gehen.",
      felderDemos: [
        {
          label: "1. Aussagesatz (Vorfeld ist besetzt)",
          vf: "Das Team",
          lsk: "hat",
          mf: "die Aufgabe rechtzeitig",
          rsk: "gelöst.",
          nf: "—"
        },
        {
          label: "2. Ja/Nein-Frage (Vorfeld bleibt leer)",
          vf: "— (leer)",
          lsk: "Hat",
          mf: "das Team die Aufgabe rechtzeitig",
          rsk: "gelöst?",
          nf: "—"
        },
        {
          label: "3. Nebensatz (Bindewort in der linken Klammer!)",
          vf: "— (leer)",
          lsk: "..., weil",
          mf: "das Team die Aufgabe rechtzeitig",
          rsk: "gelöst hat.",
          nf: "—"
        }
      ]
    },

    /* STUFE 3: 2BFS-Niveau */
    {
      id: "fm-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Ordnung im Mittelfeld (TeKaMoLo) und Auslagerung in das Nachfeld",
      rule: "Hinter der Rechten Satzklammer liegt das 5. Feld: das Nachfeld (NF). Im Deutschen nutzt man das Nachfeld vor allem für angehängte Nebensätze, Infinitivgruppen (um ... zu) und Vergleiche (als / wie), damit das Mittelfeld nicht zu lang und unübersichtlich wird.\nInnerhalb des Mittelfelds ordnet man Angaben meist nach der Reihenfolge TeKaMoLo: Temporal (Wann?) -> Kausal (Warum?) -> Modal (Wie?) -> Lokal (Wo/Wohin?).",
      probe: "Ordnungs-Tipps für flüssigen Satzbau:\n• Kurze Pronomen (es, ihm, sie) stehen im Mittelfeld ganz links, direkt nach der Linken Satzklammer.\n• Angaben folgen der Faustregel TeKaMoLo (Zeit – Grund – Art – Ort).\n• Lagere Nebensätze und „um ... zu“-Gruppen hinter die Rechte Satzklammer in das Nachfeld aus!",
      felderDemos: [
        {
          label: "TeKaMoLo im Mittelfeld + Nebensatz im Nachfeld",
          vf: "Die Klasse",
          lsk: "hat",
          mf: "gestern (Te) wegen der Prüfung (Ka) konzentriert (Mo) im Saal (Lo) die Aufgaben",
          rsk: "bearbeitet,",
          nf: "damit alle gut vorbereitet sind."
        },
        {
          label: "Vergleich mit „als“ im Nachfeld",
          vf: "Mehrwegbecher",
          lsk: "verursachen",
          mf: "im Alltag deutlich weniger Verpackungsmüll",
          rsk: "—",
          nf: "als herkömmliche Einwegbecher."
        }
      ]
    },

    /* STUFE 4: BG / Abitur */
    {
      id: "fm-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Komplexe Satzarchitektur: Vorfeld-Nebensatz, Koordinationsfeld (Position 0) & mehrteilige RSK",
      rule: "In der Oberstufen-Syntax unterscheidet man anhand der Felderbesetzung die drei topologischen Satztypen Verbzweit (V2), Verberst (V1) und Verbletzt (VL). Besondere Beachtung verdienen zwei Strukturen:\n1. Steht ein Nebensatz vor dem Hauptsatz, besetzt dieser gesamte Nebensatz das Vorfeld (VF) des übergeordneten Hauptsatzes – unmittelbar nach dem Komma muss daher das finite Verb des Hauptsatzes in der Linken Satzklammer folgen.\n2. Nebenordnende Konjunktionen (und, oder, aber, denn, sondern) stehen im Koordinationsfeld (Vor-Vorfeld / Position 0) und besetzen das Vorfeld nicht.",
      probe: "Topologischer Kontrast (denn vs. deshalb):\n• „denn“ steht auf Position 0 vor dem Vorfeld: [Pos 0: Denn] | [VF: die Ergebnisse] | [LSK: bestätigen] | [MF: die These].\n• „deshalb“ ist ein Konjunktionaladverb und besetzt das Vorfeld selbst: [VF: Deshalb] | [LSK: bestätigen] | [MF: die Ergebnisse die These].",
      felderDemos: [
        {
          label: "Vorangestellter Nebensatz besetzt das gesamte Vorfeld des Hauptsatzes",
          vf: "Obwohl die Studie zahlreiche Faktoren berücksichtigt,",
          lsk: "lässt",
          mf: "sie langfristige gesellschaftliche Folgen",
          rsk: "außer Acht,",
          nf: "weshalb weitere Untersuchungen erforderlich sind."
        },
        {
          label: "Dreiteilige Rechte Satzklammer (Passiv Infinitiv + Modalverb)",
          vf: "Quellenangaben",
          lsk: "müssen",
          mf: "in einer wissenschaftlichen Arbeit jederzeit eindeutig",
          rsk: "nachgewiesen werden können.",
          nf: "—"
        }
      ]
    }
  ],

  exercises: [
    {
      id: "fm-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "feldermodell_task",
      title: "Den Aussagesatz in die 5 Felder einteilen",
      prompt: "Ordne die Teile des Satzes den richtigen Feldern zu.",
      sentence: "Die Schülerin hat gestern in der Küche eine Suppe gekocht.",
      hint: "Was steht auf Platz 1 vor dem Verb? = Vorfeld. Wo steht das erste Verb „hat“? = Linke Klammer. Wo steht das zweite Verb „gekocht“? = Rechte Klammer.",
      fields: {
        vf: { options: ["Die Schülerin", "hat", "gestern in der Küche eine Suppe", "— (leer)"], answer: "Die Schülerin" },
        lsk: { options: ["hat", "Die Schülerin", "gekocht.", "in der Küche"], answer: "hat" },
        mf: { options: ["gestern in der Küche eine Suppe", "Die Schülerin hat", "gekocht.", "— (leer)"], answer: "gestern in der Küche eine Suppe" },
        rsk: { options: ["gekocht.", "hat", "eine Suppe gekocht", "— (leer)"], answer: "gekocht." },
        nf: { options: ["— (leer)", "gestern", "eine Suppe", "gekocht."], answer: "— (leer)" }
      },
      sentenceTypeOptions: ["Aussagesatz (Verb auf Platz 2)", "Ja/Nein-Fragesatz (Verb auf Platz 1)", "Nebensatz (Verb am Ende)"],
      sentenceTypeAnswer: "Aussagesatz (Verb auf Platz 2)",
      explanation: "„Die Schülerin“ steht auf Platz 1 im Vorfeld. „hat“ steht in der Linken Klammer und „gekocht.“ am Ende in der Rechten Klammer. Dazwischen liegt das Mittelfeld."
    },
    {
      id: "fm-ex-1b",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "choice_task",
      title: "Die Platz-1-Regel (Vorfeld) beim Satzbau anwenden",
      prompt: "Du stellst den Satz „Der Schüler fährt heute mit dem Bus zur Schule“ so um, dass „Heute“ am Anfang (im Vorfeld) steht. Welcher Satz ist richtig gebaut?",
      hint: "Im Vorfeld hat nur EIN Baustein („Heute“) Platz! Direkt danach muss in der Linken Klammer sofort das Verb „fährt“ kommen.",
      options: [
        "Heute fährt der Schüler mit dem Bus zur Schule.",
        "Heute der Schüler fährt mit dem Bus zur Schule.",
        "Heute mit dem Bus fährt der Schüler zur Schule.",
        "Heute fährt mit dem Bus zur Schule der."
      ],
      answer: "Heute fährt der Schüler mit dem Bus zur Schule.",
      explanation: "Weil „Heute“ bereits das Vorfeld (Platz 1) besetzt, muss direkt danach das Verb „fährt“ in der Linken Satzklammer folgen. Das Subjekt „der Schüler“ rückt in das Mittelfeld."
    },
    {
      id: "fm-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "feldermodell_task",
      title: "Ja/Nein-Fragesatz mit trennbarem Verb im Feldermodell",
      prompt: "Teile diese Frage in die 5 Felder ein. Achte auf das Vorfeld und das getrennte Verb („mit-bringen“)!",
      sentence: "Bringt der Lehrer den Schülern heute die Hefte mit?",
      hint: "Bei einer Ja/Nein-Frage bleibt das Vorfeld leer! Das Verb „mitbringen“ teilt sich in „Bringt ... mit?“.",
      fields: {
        vf: { options: ["— (leer)", "Bringt", "der Lehrer", "heute"], answer: "— (leer)" },
        lsk: { options: ["Bringt", "der Lehrer", "mit?", "die Hefte"], answer: "Bringt" },
        mf: { options: ["der Lehrer den Schülern heute die Hefte", "den Schülern heute", "der Lehrer", "die Hefte mit"], answer: "der Lehrer den Schülern heute die Hefte" },
        rsk: { options: ["mit?", "die Hefte mit?", "Bringt", "— (leer)"], answer: "mit?" },
        nf: { options: ["— (leer)", "mit?", "heute", "die Hefte"], answer: "— (leer)" }
      },
      sentenceTypeOptions: ["Ja/Nein-Fragesatz (Vorfeld leer, Verb auf Platz 1)", "Aussagesatz (Verb auf Platz 2)", "Nebensatz (Verb am Ende)"],
      sentenceTypeAnswer: "Ja/Nein-Fragesatz (Vorfeld leer, Verb auf Platz 1)",
      explanation: "Bei der Ja/Nein-Frage bleibt das Vorfeld leer. „Bringt“ steht in der Linken Klammer, die abgetrennte Vorsilbe „mit?“ ganz hinten in der Rechten Klammer."
    },
    {
      id: "fm-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "feldermodell_task",
      title: "Nebensatz mit „weil“ im Feldermodell analysieren",
      prompt: "Ordne den Nebensatz in das Feldermodell ein. Warum stehen hier beide Verben am Satzende?",
      sentence: "..., weil die Ergebnisse nach dem Versuch genau geprüft wurden.",
      hint: "Wo steht das Einleitungswort „weil“? Und wohin müssen deshalb die Verben „geprüft wurden“ ausweichen?",
      fields: {
        vf: { options: ["— (leer)", "weil", "die Ergebnisse", "nach dem Versuch"], answer: "— (leer)" },
        lsk: { options: ["weil (Einleitungswort / Subjunktor)", "wurden", "geprüft", "die Ergebnisse"], answer: "weil (Einleitungswort / Subjunktor)" },
        mf: { options: ["die Ergebnisse nach dem Versuch genau", "nach dem Versuch genau", "weil die Ergebnisse", "geprüft wurden"], answer: "die Ergebnisse nach dem Versuch genau" },
        rsk: { options: ["geprüft wurden.", "wurden.", "genau geprüft", "— (leer)"], answer: "geprüft wurden." },
        nf: { options: ["— (leer)", "wurden.", "nach dem Versuch"], answer: "— (leer)" }
      },
      sentenceTypeOptions: ["Eingeleiteter Nebensatz (Verbletztstellung)", "Aussagesatz (Verbzweitstellung)", "Fragesatz (Verberststellung)"],
      sentenceTypeAnswer: "Eingeleiteter Nebensatz (Verbletztstellung)",
      explanation: "Weil das Einleitungswort „weil“ die Linke Satzklammer besetzt, müssen alle Verben („geprüft wurden“) ans Satzende in die Rechte Satzklammer rücken."
    },
    {
      id: "fm-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "feldermodell_task",
      title: "Satzgefüge mit Vorfeld-Nebensatz und Infinitivgruppe im Nachfeld",
      prompt: "Analysiere den übergeordneten Hauptsatz dieses Satzgefüges im topologischen Feldermodell.",
      sentence: "Obwohl digitale Medien den Informationszugang erleichtern, erfordern sie eine kritische Quellenprüfung, um Manipulationen vorzubeugen.",
      hint: "Welcher Baustein steht vor dem finiten Hauptsatz-Verb „erfordern“? Und in welchem Feld steht die Infinitivgruppe „um ... vorzubeugen“?",
      fields: {
        vf: { options: ["Obwohl digitale Medien den Informationszugang erleichtern, (Nebensatz im Vorfeld)", "Obwohl", "sie", "— (leer)"], answer: "Obwohl digitale Medien den Informationszugang erleichtern, (Nebensatz im Vorfeld)" },
        lsk: { options: ["erfordern", "erleichtern", "sie", "vorzubeugen"], answer: "erfordern" },
        mf: { options: ["sie eine kritische Quellenprüfung,", "eine kritische Quellenprüfung", "sie", "digitale Medien"], answer: "sie eine kritische Quellenprüfung," },
        rsk: { options: ["— (einteiliges Verb steht in LSK)", "Quellenprüfung", "vorzubeugen", "erfordern"], answer: "— (einteiliges Verb steht in LSK)" },
        nf: { options: ["um Manipulationen vorzubeugen. (Infinitivsatz im Nachfeld)", "Quellenprüfung", "— (leer)"], answer: "um Manipulationen vorzubeugen. (Infinitivsatz im Nachfeld)" }
      },
      sentenceTypeOptions: ["Verbzweit-Hauptsatz (V2) mit Nebensatz im Vorfeld & Infinitivsatz im Nachfeld", "Verberststellung (V1)", "Verbletztstellung (VL)"],
      sentenceTypeAnswer: "Verbzweit-Hauptsatz (V2) mit Nebensatz im Vorfeld & Infinitivsatz im Nachfeld",
      explanation: "Der gesamte Konzessivsatz („Obwohl...“) besetzt das Vorfeld des Hauptsatzes. Daher folgt direkt nach dem Komma das finite Hauptsatzverb „erfordern“ in der Linken Satzklammer. Die finale Infinitivgruppe steht im Nachfeld."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL A5: SATZBAU & KOMMA
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.satzbau = {
  id: "satzbau",
  title: "Satzbau & Komma",
  kicker: "Syntax",
  description: "Hauptsätze und Nebensätze richtig bauen und wissen, wo ein Komma stehen muss.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "sb-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Hauptsatz und Nebensatz: Wo steht das Verb und wo kommt das Komma hin?",
      rule: "Im Deutschen gibt es zwei Arten von Teilsätzen:\n1. Hauptsatz: Er kann ganz allein stehen. Das Verb steht auf Platz 2 („Ich bleibe heute zu Hause.“).\n2. Nebensatz: Er kann nicht allein stehen und beginnt meist mit einem Signalwort wie weil, dass, wenn, obwohl. Im Nebensatz steht das Verb immer ganz am ENDE („..., weil ich krank bin.“).\nMerke: Zwischen Hauptsatz und Nebensatz steht IMMER ein Komma!",
      probe: "Der Komma- und Verb-Check:\n• Steht der Hauptsatz vorn? -> Komma vor dem Signalwort (weil, dass, wenn) und Verb ans Ende!\n  „Ich lerne heute, weil wir morgen einen Test schreiben.“\n• Steht der Nebensatz vorn? -> Nach dem Nebensatz-Verb folgt das Komma, und direkt nach dem Komma steht sofort das Verb des Hauptsatzes!\n  „Weil wir morgen einen Test schreiben, lerne ich heute.“",
      table: {
        headers: ["Reihenfolge", "Bauplan", "Beispiel"],
        rows: [
          ["Nur ein Hauptsatz", "Subjekt + Verb (Platz 2) + Rest", "Tariq [fährt] heute mit dem Bus."],
          ["Hauptsatz , Nebensatz", "Hauptsatz , weil / dass / wenn ... + Verb am Ende.", "Tariq [fährt] mit dem Bus, weil es stark [regnet]."],
          ["Nebensatz , Hauptsatz", "Weil / Wenn ... + Verb , Verb + Subjekt ...", "Weil es stark [regnet], [fährt] Tariq mit dem Bus."]
        ]
      }
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "sb-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "„das“ oder „dass“ unterscheiden & Relativsätze zur näheren Erklärung",
      rule: "Nach einem Komma stehen oft die Wörter „das“ oder „dass“. Obwohl sie gleich klingen, haben sie völlig verschiedene Aufgaben:\n• „, dass“ (mit Doppel-s) ist ein Bindewort nach Verben wie sagen, wissen, hoffen, denken („Ich hoffe, dass du kommst“). Man kann es durch kein anderes Wort ersetzen.\n• „, das“ (mit einem s) bezieht sich auf ein sächliches Nomen davor (z. B. das Buch, das Handy, das Kind) und erklärt es genauer. Man nennt diesen Nebensatz Relativsatz.",
      probe: "Die „welches“-Ersatzprobe für das / dass:\nSetze für das Wort probeweise „welches“ oder „dieses“ ein:\n• „Das Buch, [welches] auf dem Tisch liegt, gehört mir.“ -> Es klappt! Also schreibt man „, das“ mit einem s.\n• „Ich weiß, [*welches] du heute kommst.“ -> Das ergibt keinen Sinn! Also schreibt man „, dass“ mit Doppel-s.",
      table: {
        headers: ["Schreibweise", "Ersatzprobe", "Aufgabe im Satz", "Beispiel"],
        rows: [
          [", dass (mit ss)", "Nicht durch „welches“ ersetzbar", "Bindewort (leitet einen Inhaltssatz ein)", "Die Lehrerin sagt, dass der Test am Montag stattfindet."],
          [", das (mit einem s)", "Ersetzbar durch „welches“", "Relativpronomen (bezieht sich auf ein „das-Nomen“)", "Das Handy, das (welches) ich gekauft habe, ist sehr schnell."],
          ["das (ohne Komma)", "Ersetzbar durch „dieses“", "Artikel vor einem Nomen", "Sie liest das (dieses) spannende Buch."]
        ]
      }
    },

    /* STUFE 3: 2BFS-Niveau (Kommaregeln + Direkte Rede für Typ IV) */
    {
      id: "sb-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Die 4 wichtigsten Kommaregeln für die Prüfung & Zeichensetzung der direkten Rede",
      rule: "Für die Abschlussprüfung (z. B. in der 2BFS) brauchst du vor allem Sicherheit bei vier Kommaregeln: 1. Aufzählungen, 2. Nebensätze (auch eingeschobene Nebensätze mit zwei Kommas!), 3. Infinitivgruppen mit „um ... zu / ohne ... zu / statt ... zu“ und 4. Erklärende Einschübe.\nZudem wird beim Szenischen Schreiben (2BFS Aufgabentyp IV) die korrekte Zeichensetzung der direkten Rede bewertet.",
      probe: "Komma-Check bei eingeschobenen Nebensätzen und „zu + Infinitiv“:\n• Wird ein Relativsatz mitten in den Hauptsatz eingeschoben, steht davor UND danach ein Komma: „Der Schüler, der sich gut vorbereitet hat, besteht die Prüfung.“\n• Bei um ... zu, ohne ... zu und (an)statt ... zu steht immer ein Komma!",
      table: {
        headers: ["Regelbereich", "Bauplan", "Korrektes Beispiel"],
        rows: [
          ["1. Eingeschobener Nebensatz", "Hauptsatz-Anfang , Nebensatz , Hauptsatz-Ende.", "Das Projekt, das wir gestern vorgestellt haben, war ein großer Erfolg."],
          ["2. Infinitivgruppe (um/ohne/statt ... zu)", "Hauptsatz , um / ohne / statt ... zu + Grundform.", "Sie liest den Aufsatz noch einmal durch, um Rechtschreibfehler zu finden."],
          ["3. Direkte Rede mit vorangestelltem Begleitsatz", "Begleitsatz: „Direkte Rede (. / ! / ?)“", "Die Mutter sagt leise: „Ich möchte noch einmal mit dir reden.“"],
          ["4. Direkte Rede mit nachgestelltem Begleitsatz", "„Aussagesatz ohne Punkt“, sagt sie. | „Frage?“, fragt er.", "„Was sollen wir da noch reden?“, antwortet Silvia. / „Hör mir bitte zu!“, ruft die Mutter."]
        ]
      }
    },

    /* STUFE 4: BG / Abitur */
    {
      id: "sb-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Syntaktische Stilistik im Abitur: Parataxe, Hypotaxe, Ellipse, Inversion & Satzgliedwert von Nebensätzen",
      rule: "In der literarischen Interpretation und der Sachtextanalyse (2BFS & BG Abitur) wird der Satzbau als zentrales Gestaltungsmittel untersucht. Zudem lassen sich Nebensätze auf zwei Ebenen klassifizieren: nach ihrer Einleitungsform (Subjunktorsatz, Relativsatz, indirekter Fragesatz, Infinitivsatz) und nach ihrer syntaktischen Funktion als Satzglied (Subjektsatz, Objektsatz, Adverbialsatz, Attributsatz).",
      probe: "Wirkungsanalyse syntaktischer Figuren in Prüfungen:\n• Parataxe (Satzreihe aus kurzen Hauptsätzen) -> wirkt sachlich-nüchtern, dynamisch, gehetzt oder eindringlich.\n• Hypotaxe (komplexes Satzgefüge aus Haupt- und Nebensätzen) -> wirkt abwägend, gedanklich komplex, argumentativ differenziert.\n• Ellipse (unvollständiger Satz ohne Verb) -> betont Schlagworte, drückt unmittelbare Emotionalität oder innere Unruhe aus.\n• Inversion (Abweichung von der gewohnten Wortstellung) -> hebt das umgestellte Satzglied besonders hervor.",
      table: {
        headers: ["Syntaktischer Begriff", "Bauform & Merkmal", "Wirkung in Literatur & Sachtext"],
        rows: [
          ["Parataxe (Satzreihe)", "Aneinanderreihung gleichrangiger Hauptsätze", "Unmittelbarkeit, hohes Erzähltempo, Schlaglichter oder innere Anspannung"],
          ["Hypotaxe (Satzgefüge)", "Über- und Unterordnung von Haupt- und Nebensätzen", "Logische Verknüpfung (Ursache-Folge, Einräumung), Reflexionstiefe"],
          ["Ellipse", "Auslassung von Satzteilen (meist des finiten Verbs)", "Verdichtung, Atemlosigkeit, umgangssprachliche Authentizität („Tot. Ohne das kleinste Unkraut.“)"],
          ["Inversion", "Herausstellung eines Satzglieds entgegen der Normalwortstellung", "Rhythmische und inhaltliche Betonung (häufig in der Lyrik: „Warum versuchen zu ergründen die Welt?“)"],
          ["Subjekt- / Objektsatz vs. Attributsatz", "Nebensatz vertritt das Subjekt/Objekt (Wer/Wen?) oder bestimmt ein Nomen näher (Welcher?)", "Subjekt-/Objektsatz („Dass er fehlt, fällt auf“) vs. Attributsatz („Die Frage, die uns bewegt,...“)"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "sb-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "choice_task",
      title: "Hauptsatz und Nebensatz mit „weil“ richtig verbinden",
      prompt: "In welchem Satz stehen das Komma und das Verb an der richtigen Stelle?",
      hint: "Vor „weil“ steht ein Komma. Im Nebensatz mit „weil“ wandert das Verb ganz ans Ende!",
      options: [
        "Er kommt heute zehn Minuten später, weil der Bus hatte Verspätung.",
        "Er kommt heute zehn Minuten später, weil der Bus Verspätung hatte.",
        "Weil der Bus Verspätung hatte, er kommt heute zehn Minuten später.",
        "Er kommt heute zehn Minuten später weil, der Bus Verspätung hatte."
      ],
      answer: "Er kommt heute zehn Minuten später, weil der Bus Verspätung hatte.",
      explanation: "Vor „weil“ steht das Komma, und das Verb „hatte“ steht im Nebensatz ganz am Ende."
    },
    {
      id: "sb-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "cloze_task",
      title: "„, das“ oder „, dass“ mit der Ersatzprobe entscheiden",
      prompt: "Wähle an jeder Stelle die richtige Form aus. Nutze den Test: Kannst du „welches“ einsetzen -> „, das“ (mit einem s). Geht das nicht -> „, dass“ (mit Doppel-s).",
      hint: "Bezieht sich das Wort auf ein Nomen davor (z. B. das Praktikum, das Buch) -> „, das“ (welches).",
      items: [
        {
          textBefore: "1. Der Schüler hofft",
          options: [", dass", ", das", " dass (ohne Komma)"],
          answer: ", dass",
          textAfter: "er für seinen Aufsatz eine gute Note bekommt."
        },
        {
          textBefore: "2. Das Praktikum",
          options: [", das", ", dass", " das (ohne Komma)"],
          answer: ", das",
          textAfter: "zwei Wochen dauerte, hat mir sehr gut gefallen."
        },
        {
          textBefore: "3. Nach dem eingeschobenen Satz „, das zwei Wochen dauerte,“ steht ein zweites Komma, weil",
          options: ["der Hauptsatz („Das Praktikum ... hat mir sehr gut gefallen“) danach weitergeht", "vor jedem Verb ein Komma steht", "nach jedem Nomen ein Komma steht"],
          answer: "der Hauptsatz („Das Praktikum ... hat mir sehr gut gefallen“) danach weitergeht",
          textAfter: "."
        }
      ],
      explanation: "1. Nach „hofft“ folgt das Bindewort „, dass“. 2. „, das“ bezieht sich auf „Das Praktikum“ (Probe: „Das Praktikum, welches zwei Wochen dauerte,...“). 3. Ein eingeschobener Nebensatz wird immer vorne und hinten mit einem Komma abgetrennt."
    },
    {
      id: "sb-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "cloze_task",
      title: "Kommasetzung und direkte Rede für die 2BFS-Prüfung",
      prompt: "Wähle die Sätze mit der richtigen Kommasetzung und den korrekten Zeichen der direkten Rede (für das Szenische Schreiben in Aufgabentyp IV).",
      hint: "Denke an das schließende Komma nach eingeschobenen Relativsätzen, das Komma vor „um ... zu“ und die Anführungszeichen bei der direkten Rede.",
      items: [
        {
          textBefore: "1. Eingeschobener Relativsatz + Infinitivgruppe: „Schülerinnen und Schüler, die ihren Aufsatz am Ende gründlich durchlesen",
          options: [", finden Flüchtigkeitsfehler rechtzeitig, um Punkteabzüge zu vermeiden.“", " finden Flüchtigkeitsfehler rechtzeitig, um Punkteabzüge zu vermeiden.“", ", finden Flüchtigkeitsfehler rechtzeitig um Punkteabzüge, zu vermeiden.“"],
          answer: ", finden Flüchtigkeitsfehler rechtzeitig, um Punkteabzüge zu vermeiden.“",
          textAfter: ""
        },
        {
          textBefore: "2. Direkte Rede mit vorangestelltem Begleitsatz und Regieanweisung: Welche Zeichensetzung ist richtig?",
          options: ["Silvia (leise): „Mama, schau doch in den Garten.“", "Silvia (leise) „Mama, schau doch in den Garten“.", "Silvia (leise): Mama, schau doch in den Garten."],
          answer: "Silvia (leise): „Mama, schau doch in den Garten.“",
          textAfter: ""
        },
        {
          textBefore: "3. Direkte Rede (Aussagesatz) mit nachgestelltem Begleitsatz: Welche Zeichensetzung ist richtig?",
          options: ["„Jetzt ist damit endgültig Schluss“, sagte die Mutter.", "„Jetzt ist damit endgültig Schluss.“ sagte die Mutter.", "„Jetzt ist damit endgültig Schluss,“ sagte die Mutter."],
          answer: "„Jetzt ist damit endgültig Schluss“, sagte die Mutter.",
          textAfter: ""
        }
      ],
      explanation: "1. Nach „durchlesen“ schließt das zweite Komma den Relativsatz ab; vor „um ... zu vermeiden“ steht das Komma für die Infinitivgruppe. 2. Nach dem Begleitsatz folgt ein Doppelpunkt, dann „Satz.“ 3. Folgt der Begleitsatz nach einem Aussagesatz, entfällt der Punkt in der Rede und das Komma steht NACH den schließenden Anführungszeichen."
    },
    {
      id: "sb-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "token_classify",
      title: "Syntaktische Gestaltungsmittel und Nebensatzfunktionen bestimmen",
      prompt: "Bestimme die syntaktische Funktion bzw. das vorliegende Satzbau-Stilmittel in den folgenden Beispielen aus Prüfungs- und Literaturtexten.",
      sentence: "(1) „Zwei Wochen später war alles verdorrt. Tot. Ohne das kleinste Unkraut.“ | (2) „Warum versuchen zu ergründen die Welt?“ | (3) „Dass Sprache das Denken prägt, betonen zahlreiche Studien, die den Sprachwandel untersuchen.“",
      hint: "(1) Unvollständige Sätze ohne Verb? (2) Umstellung der gewohnten Wortfolge im Gedicht? (3) Welche Rolle spielt der dass-Satz zu „betonen“?",
      tokens: [
        { word: "(1) „Tot. Ohne das kleinste Unkraut.“", options: ["Ellipse (Auslassung des Verbs zur eindringlichen Betonung)", "Hypotaxe (verschachteltes Satzgefüge)", "Inversion", "Relativsatz"], answer: "Ellipse (Auslassung des Verbs zur eindringlichen Betonung)" },
        { word: "(2) „Warum versuchen zu ergründen die Welt?“", options: ["Inversion (Abweichung von der Normalwortstellung zur Hervorhebung)", "Parataxe", "Objektsatz", "Apposition"], answer: "Inversion (Abweichung von der Normalwortstellung zur Hervorhebung)" },
        { word: "(3) „Dass Sprache das Denken prägt,...“", options: ["Objektsatz (Inhaltssatz im Vorfeld: Wen oder was betonen Studien?)", "Attributsatz (Relativsatz)", "Kausalsatz (Adverbialsatz des Grundes)", "Ellipse"], answer: "Objektsatz (Inhaltssatz im Vorfeld: Wen oder was betonen Studien?)" }
      ],
      explanation: "(1) „Tot.“ und „Ohne das kleinste Unkraut.“ sind Ellipsen (Sätze ohne finites Verb), die das Entsetzen über die Zerstörung schlaglichtartig betonen. (2) In „zu ergründen die Welt“ liegt eine Inversion vor (das Akkusativobjekt „die Welt“ steht hinter dem Infinitiv). (3) Der vorangestellte dass-Satz vertritt das Akkusativobjekt zum Verb „betonen“."
    }
  ]
};
