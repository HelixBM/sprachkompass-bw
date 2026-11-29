/* ==========================================================================
   SprachKompass BW – Grammatik-Säulen 4–5:
   4. Topologisches Feldermodell (Vorfeld, LSK, Mittelfeld, RSK, Nachfeld)
   5. Satzbau, Satzgefüge & Kommasetzung
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

/* --------------------------------------------------------------------------
   MODUL 4: TOPOLOGISCHES FELDERMODELL
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.feldermodell = {
  id: "feldermodell",
  title: "Topologisches Feldermodell",
  kicker: "Grammatik-Säule 4 • Satzarchitektur",
  description: "Das topologische Feldermodell macht den Bauplan jedes deutschen Satzes sichtbar: Die zweiteilige Satzklammer (Linke & Rechte Satzklammer) unterteilt den Satz in Vorfeld, Mittelfeld und Nachfeld.",

  theory: [
    {
      id: "fm-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Das 5-Felder-Modell & die Satzklammer im Aussagesatz (Verbzweitstellung / V2)",
      rule: "Im deutschen Aussagesatz steht das gebeugte (finite) Verb IMMER an 2. Satzglied-Position: in der Linken Satzklammer (LSK). Vor der linken Satzklammer liegt das Vorfeld (VF) – dort hat immer nur EIN einziges Satzglied Platz! Alle weiteren Satzglieder stehen im Mittelfeld (MF). Der zweite Teil des Prädikats (Infinitiv, Partizip II oder abgetrennte Vorsilbe) bildet am Ende die Rechte Satzklammer (RSK).",
      probe: "Vorfeld-Regel (Maximal 1 Satzglied!): Egal ob im Vorfeld ein einziges Wort („Heute“) oder eine lange Wortgruppe („Die neue Schülerin aus der Pflegeklasse“) steht – direkt danach MUSS im Aussagesatz die Linke Satzklammer mit dem gebeugten Verb folgen!",
      felderDemos: [
        {
          label: "Aussagesatz mit Modalverb (Alltag)",
          vf: "Die Schülerin",
          lsk: "muss",
          mf: "heute den Praktikumsbericht",
          rsk: "abgeben.",
          nf: "—"
        },
        {
          label: "Aussagesatz nach Umstellprobe (Zeit im Vorfeld)",
          vf: "Heute",
          lsk: "muss",
          mf: "die Schülerin den Praktikumsbericht",
          rsk: "abgeben.",
          nf: "—"
        },
        {
          label: "Trennbare Verben (ab-nehmen) im Pflegealltag",
          vf: "Der Arzt",
          lsk: "nimmt",
          mf: "dem Patienten morgens nüchtern Blut",
          rsk: "ab.",
          nf: "—"
        }
      ]
    },
    {
      id: "fm-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Die 3 Satztypen im Feldermodell: Verbzweit (V2), Verberst (V1) und Verbletzt (VL)",
      rule: "Je nachdem, welche Felder besetzt sind, unterscheidet man im Deutschen genau drei Stellungstypen:\n1. Verbzweitstellung (V2): Vorfeld besetzt + gebeugtes Verb in der LSK (Aussagesatz, W-Frage).\n2. Verberststellung (V1): Vorfeld bleibt LEER + gebeugtes Verb in der LSK (Ja/Nein-Entscheidungsfrage, Imperativ/Aufforderung).\n3. Verbletztstellung (VL): Vorfeld bleibt LEER + Einleitungswort (Subjunktor wie weil, dass, obwohl) steht in der LSK + ALLE Verben (auch das gebeugte!) rücken ans Ende in die RSK (Nebensatz)!",
      probe: "Warum wandert das Verb im Nebensatz ans Ende? Weil die Linke Satzklammer (LSK) im Nebensatz bereits durch das Einleitungswort (weil, dass, wenn, obwohl) blockiert ist! Deshalb muss das gebeugte Verb in die Rechte Satzklammer (RSK) ausweichen.",
      felderDemos: [
        {
          label: "1. Verbzweit (V2) – Aussagesatz",
          vf: "Die Wunde",
          lsk: "wurde",
          mf: "sofort steril",
          rsk: "verbunden.",
          nf: "—"
        },
        {
          label: "2. Verberst (V1) – Entscheidungsfrage / Aufforderung (Vorfeld leer!)",
          vf: "— (leer)",
          lsk: "Wurde",
          mf: "die Wunde schon steril",
          rsk: "verbunden?",
          nf: "—"
        },
        {
          label: "3. Verbletzt (VL) – Eingeleiteter Nebensatz (LSK = Subjunktor!)",
          vf: "— (leer)",
          lsk: "..., weil",
          mf: "die Wunde sofort steril",
          rsk: "verbunden wurde.",
          nf: "—"
        }
      ]
    },
    {
      id: "fm-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Das Nachfeld (NF) & die Ordnung im Mittelfeld (TeKaMoLo & Pronomen-Reihenfolge)",
      rule: "Normalerweise schließt die Rechte Satzklammer (RSK) den Kernsatz ab. Um das Mittelfeld zu entlasten, werden jedoch Nebensätze, Infinitivgruppen (um ... zu) und Vergleiche (als/wie) hinter die RSK in das Nachfeld (NF) ausgelagert! Innerhalb des Mittelfelds gilt für Adverbiale die Faustregel TeKaMoLo (Temporal → Kausal → Modal → Lokal).",
      probe: "Mittelfeld-Check:\n• Kurze Personalpronomen (es, ihm, sie) stehen im Mittelfeld ganz links, direkt hinter der LSK.\n• Adverbiale folgen meist der Ordnung: Wann? (Temporal) → Warum? (Kausal) → Wie? (Modal) → Wo/Wohin? (Lokal).\n• Nebensätze gehören ins Vorfeld oder ins Nachfeld – vermeide zu lange Schachtelsätze mitten im Mittelfeld!",
      felderDemos: [
        {
          label: "TeKaMoLo im Mittelfeld + Nebensatz im Nachfeld",
          vf: "Die Pflegekraft",
          lsk: "hat",
          mf: "heute (T) wegen des Fiebers (Ka) sorgfältig (Mo) auf Station (Lo) die Werte",
          rsk: "geprüft,",
          nf: "damit der Arzt die Therapie anpassen kann."
        },
        {
          label: "Vergleichskonstruktion im Nachfeld",
          vf: "Vollkornprodukte",
          lsk: "enthalten",
          mf: "deutlich mehr Ballaststoffe und Mineralstoffe",
          rsk: "—",
          nf: "als stark verarbeitete Weißmehlprodukte."
        }
      ]
    },
    {
      id: "fm-th-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      title: "Komplexe Satzgefüge im Feldermodell: Vorfeld-Nebensatz, Koordinationsfeld (Position 0) & mehrteilige RSK",
      rule: "Auf Abiturniveau hilft das Feldermodell, komplexe Satzarchitekturen und Kommafehler sofort zu durchschauen:\n1. Steht ein ganzer Nebensatz vor dem Hauptsatz, besetzt dieser gesamte Nebensatz das Vorfeld (VF) des Hauptsatzes! Deshalb muss direkt nach dem Komma das finite Verb des Hauptsatzes in der LSK folgen.\n2. Nebenordnende Konjunktionen (und, oder, aber, denn, sondern) stehen im Vor-Vorfeld (Koordinationsfeld / Position 0) und zählen NICHT zum Vorfeld.",
      probe: "Position-0-Test (denn vs. deshalb):\n• „denn“ steht auf Position 0 (vor dem Vorfeld): [Pos 0: Denn] | [VF: die Proteine] | [LSK: denaturieren] | [MF: bei Hitze].\n• „deshalb“ ist ein Adverb und besetzt das Vorfeld: [VF: Deshalb] | [LSK: denaturieren] | [MF: die Proteine bei Hitze].",
      felderDemos: [
        {
          label: "Nebensatz besetzt das gesamte Vorfeld des Hauptsatzes",
          vf: "Obwohl die Bewohnerin ausreichend Flüssigkeit zu sich nahm,",
          lsk: "zeigten",
          mf: "die Laborwerte am Folgetag eine Elektrolytstörung",
          rsk: "an,",
          nf: "weshalb eine Infusionstherapie eingeleitet wurde."
        },
        {
          label: "Dreiteilige Rechte Satzklammer (Modalverb + Passiv Infinitiv)",
          vf: "Hygienestandards",
          lsk: "müssen",
          mf: "auch unter hohem Zeitdruck ausnahmslos",
          rsk: "eingehalten werden können.",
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
      context: "alltag",
      type: "feldermodell_task",
      title: "Satzklammer im Aussagesatz (V2) richtig einordnen",
      prompt: "Ordne die Bausteine des Satzes den 5 Feldern des topologischen Feldermodells zu und bestimme den Satztyp.",
      sentence: "Die Praktikantin hat gestern in der Küche das Obst gewaschen.",
      hint: "Was steht vor dem gebeugten Verb? → Vorfeld. Wo steht das gebeugte Hilfsverb „hat“? → Linke Satzklammer. Wo steht das Partizip II „gewaschen“? → Rechte Satzklammer.",
      fields: {
        vf: { options: ["Die Praktikantin", "hat", "gestern in der Küche das Obst", "— (leer)"], answer: "Die Praktikantin" },
        lsk: { options: ["hat", "Die Praktikantin", "gewaschen", "in der Küche"], answer: "hat" },
        mf: { options: ["gestern in der Küche das Obst", "Die Praktikantin hat", "gewaschen", "— (leer)"], answer: "gestern in der Küche das Obst" },
        rsk: { options: ["gewaschen.", "hat", "das Obst gewaschen", "— (leer)"], answer: "gewaschen." },
        nf: { options: ["— (leer)", "gestern", "das Obst", "gewaschen"], answer: "— (leer)" }
      },
      sentenceTypeOptions: ["Verbzweitstellung (V2 – Aussagesatz)", "Verberststellung (V1 – Fragesatz)", "Verbletztstellung (VL – Nebensatz)"],
      sentenceTypeAnswer: "Verbzweitstellung (V2 – Aussagesatz)",
      explanation: "„Die Praktikantin“ besetzt das Vorfeld. „hat“ (finites Hilfsverb) bildet die Linke Satzklammer (LSK), „gewaschen“ (Partizip II) die Rechte Satzklammer (RSK). Dazwischen liegt das Mittelfeld („gestern in der Küche das Obst“)."
    },
    {
      id: "fm-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "feldermodell_task",
      title: "Trennbares Verb im Fragesatz (Verberststellung / V1)",
      prompt: "Zerlege die Entscheidungsfrage aus der Pflegeübergabe in die 5 Felder des Feldermodells.",
      sentence: "Nimmt die Ärztin dem Patienten heute noch Blut ab?",
      hint: "Bei einer Ja/Nein-Entscheidungsfrage bleibt das Vorfeld leer! Das Verb „abnehmen“ wird getrennt in „Nimmt ... ab“.",
      fields: {
        vf: { options: ["— (leer)", "Nimmt", "die Ärztin", "heute noch"], answer: "— (leer)" },
        lsk: { options: ["Nimmt", "die Ärztin", "ab?", "Blut"], answer: "Nimmt" },
        mf: { options: ["die Ärztin dem Patienten heute noch Blut", "dem Patienten heute noch", "die Ärztin", "Blut ab"], answer: "die Ärztin dem Patienten heute noch Blut" },
        rsk: { options: ["ab?", "Blut ab?", "Nimmt", "— (leer)"], answer: "ab?" },
        nf: { options: ["— (leer)", "ab?", "heute noch", "Blut"], answer: "— (leer)" }
      },
      sentenceTypeOptions: ["Verberststellung (V1 – Entscheidungsfrage)", "Verbzweitstellung (V2 – Aussagesatz)", "Verbletztstellung (VL – Nebensatz)"],
      sentenceTypeAnswer: "Verberststellung (V1 – Entscheidungsfrage)",
      explanation: "In der Entscheidungsfrage bleibt das Vorfeld leer (Verberststellung / V1). Der gebeugte Teil „Nimmt“ steht in der LSK, die abgetrennte Vorsilbe „ab“ in der RSK. Das Subjekt „die Ärztin“ steht hier am linken Rand des Mittelfelds."
    },
    {
      id: "fm-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "feldermodell_task",
      title: "Nebensatz (Verbletztstellung) vs. Hauptsatz mit Nachfeld",
      prompt: "Ordne den eingeleiteten Nebensatz in das topologische Feldermodell ein. Warum stehen hier beide Verbformen am Ende?",
      sentence: "..., weil die Vitalwerte nach der Operation stündlich kontrolliert wurden.",
      hint: "Im eingeleiteten Nebensatz bleibt das Vorfeld leer. Was besetzt die Linke Satzklammer (LSK) und verdrängt das Verb ans Satzende?",
      fields: {
        vf: { options: ["— (leer)", "weil", "die Vitalwerte", "nach der Operation"], answer: "— (leer)" },
        lsk: { options: ["weil (Subjunktor)", "wurden", "kontrolliert", "die Vitalwerte"], answer: "weil (Subjunktor)" },
        mf: { options: ["die Vitalwerte nach der Operation stündlich", "nach der Operation stündlich", "weil die Vitalwerte", "kontrolliert wurden"], answer: "die Vitalwerte nach der Operation stündlich" },
        rsk: { options: ["kontrolliert wurden.", "wurden.", "stündlich kontrolliert", "— (leer)"], answer: "kontrolliert wurden." },
        nf: { options: ["— (leer)", "wurden.", "nach der Operation"], answer: "— (leer)" }
      },
      sentenceTypeOptions: ["Verbletztstellung (VL – eingeleiteter Nebensatz)", "Verbzweitstellung (V2 – Aussagesatz)", "Verberststellung (V1 – Aufforderung)"],
      sentenceTypeAnswer: "Verbletztstellung (VL – eingeleiteter Nebensatz)",
      explanation: "Da der Subjunktor „weil“ die Linke Satzklammer (LSK) besetzt, ist dort kein Platz mehr für das gebeugte Verb „wurden“. Deshalb rückt das gesamte Prädikat („kontrolliert wurden“) in die Rechte Satzklammer (RSK)."
    },
    {
      id: "fm-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "feldermodell_task",
      title: "Komplexes Satzgefüge mit Vorfeld-Nebensatz und Infinitivgruppe im Nachfeld",
      prompt: "Analysiere den übergeordneten Hauptsatz dieses komplexen Satzgefüges im Feldermodell.",
      sentence: "Obwohl Ballaststoffe keine Kalorien liefern, fördern sie die Darmgesundheit nachhaltig, um Stoffwechselerkrankungen vorzubeugen.",
      hint: "Welcher Baustein steht vor dem gebeugten Hauptsatz-Verb „fördern“? Und wohin wurde die Infinitivgruppe „um ... vorzubeugen“ ausgelagert?",
      fields: {
        vf: { options: ["Obwohl Ballaststoffe keine Kalorien liefern, (Nebensatz im Vorfeld)", "Obwohl", "sie", "— (leer)"], answer: "Obwohl Ballaststoffe keine Kalorien liefern, (Nebensatz im Vorfeld)" },
        lsk: { options: ["fördern", "liefern", "sie", "vorzubeugen"], answer: "fördern" },
        mf: { options: ["sie die Darmgesundheit nachhaltig,", "die Darmgesundheit", "sie", "Ballaststoffe"], answer: "sie die Darmgesundheit nachhaltig," },
        rsk: { options: ["— (einteiliges Verb steht in LSK)", "nachhaltig", "vorzubeugen", "fördern"], answer: "— (einteiliges Verb steht in LSK)" },
        nf: { options: ["um Stoffwechselerkrankungen vorzubeugen. (Infinitivsatz im Nachfeld)", "nachhaltig", "— (leer)"], answer: "um Stoffwechselerkrankungen vorzubeugen. (Infinitivsatz im Nachfeld)" }
      },
      sentenceTypeOptions: ["Verbzweit-Hauptsatz (V2) mit Nebensatz im Vorfeld & Infinitivsatz im Nachfeld", "Verberststellung (V1)", "Verbletztstellung (VL)"],
      sentenceTypeAnswer: "Verbzweit-Hauptsatz (V2) mit Nebensatz im Vorfeld & Infinitivsatz im Nachfeld",
      explanation: "Der gesamte Konzessivsatz („Obwohl...“) besetzt das Vorfeld des Hauptsatzes. Daher folgt unmittelbar nach dem Komma das finite Hauptsatzverb „fördern“ in der LSK. Die finale Infinitivgruppe („um ... vorzubeugen“) steht hinter dem Kernsatz im Nachfeld."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL 5: SATZBAU, SATZGEFÜGE & KOMMASETZUNG
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.satzbau = {
  id: "satzbau",
  title: "Satzbau, Satzgefüge & Kommasetzung",
  kicker: "Grammatik-Säule 5 • Syntax & Interpunktion",
  description: "Guter Stil entsteht durch abwechslungsreichen Satzbau: Verbinde Hauptsätze (Satzreihe / Parataxe) und Nebensätze (Satzgefüge / Hypotaxe) sicher und setze jedes Komma logisch über die Satzstruktur.",

  theory: [
    {
      id: "sb-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Hauptsatz vs. Nebensatz erkennen & das Grundgesetz der Kommasetzung",
      rule: "Einen Hauptsatz (HS) erkennst du daran, dass das gebeugte Verb an Position 2 (in der linken Satzklammer) steht und der Satz allein stehen kann. Einen Nebensatz (NS) erkennst du daran, dass er mit einem Signalwort (weil, dass, wenn, obwohl, der/die/das) beginnt und das gebeugte Verb ganz am ENDE steht. Zwischen Hauptsatz und Nebensatz steht IMMER ein Komma!",
      probe: "Verb-Positions-Check für das Komma:\nTriffst du auf zwei gebeugte Verben in einem Satz, gibt es zwei Teilsätze! Prüfe, wo der Nebensatz beginnt (am Einleitungswort) und wo er endet (hinter dem gebeugten Verb am Ende) → genau dort stehen die Kommas!",
      table: {
        headers: ["Bauform", "Reihenfolge & Verbposition", "Kommaregel", "Beispiel"],
        rows: [
          ["Einzelner Hauptsatz (HS)", "Vorfeld + Verb (Pos. 2) + Mittelfeld (+ RSK)", "Kein Komma nötig", "Die Schülerin [schreibt] heute eine Bewerbung."],
          ["Satzgefüge: HS , NS", "HS (Verb Pos. 2) , Einleitungswort ... Verb am Ende.", "Komma VOR dem Einleitungswort", "Sie [bleibt] zu Hause, weil sie starkes Fieber [hat]."],
          ["Satzgefüge: NS , HS", "Einleitungswort ... Verb (Ende) , Verb (HS) + Subjekt...", "Komma ZWISCHEN den beiden Verben (Verb-Verb-Kontakt!)", "Weil sie starkes Fieber [hat], [bleibt] sie heute zu Hause."]
        ]
      }
    },
    {
      id: "sb-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Satzreihe (Parataxe) vs. Satzgefüge (Hypotaxe) & die wichtigsten Nebensatzarten",
      rule: "Verbindet man zwei gleichrangige Hauptsätze (mit und, oder, aber, denn, sondern), entsteht eine Satzreihe. Verbindet man einen Hauptsatz mit einem untergeordneten Nebensatz, entsteht ein Satzgefüge. Besonders wichtig sind Subjunktorsätze (dass, weil, wenn, obwohl) und Relativsätze (die ein Nomen näher erklären).",
      probe: "das vs. dass – Die sicherste Probe:\n• Kannst du das Wort durch „dieses / jenes / welches“ ersetzen? → „das“ mit einem s (Artikel oder Relativpronomen).\n• Kannst du es NICHT ersetzen? → „dass“ mit Doppel-s (Subjunktion, leitet einen Inhaltssatz ein).",
      table: {
        headers: ["Nebensatz-Typ", "Einleitung & Funktion", "Komma-Besonderheit", "Beispiel aus Schule & Beruf"],
        rows: [
          ["Inhaltssatz (dass / ob)", "Subjunktion „dass“ oder „ob“ (oft Objekt-/Subjektsatz)", "Komma vor „dass“ / „ob“", "Die Ärztin betont, dass der Patient viel trinken muss."],
          ["Kausal-, Konditional-, Konzessivsatz", "weil/da (Grund), wenn/falls (Bedingung), obwohl (Gegengrund)", "Immer durch Komma vom HS getrennt", "Wenn die Temperatur über 38,5 °C steigt, informieren wir den Arzt."],
          ["Relativsatz (Attributsatz)", "Relativpronomen (der, die, das, dessen, denen, wo)", "Wird oft eingeschoben → Paariges Komma davor UND danach!", "Das Medikament, das gestern verordnet wurde, wirkt bereits."]
        ]
      }
    },
    {
      id: "sb-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Infinitivgruppen (um/ohne/anstatt ... zu) & die 4 zentralen Kommaregeln für Prüfungen",
      rule: "Neben Nebensätzen mit gebeugtem Verb gibt es verkürzte Nebensätze ohne Subjekt: die Infinitivgruppen (Grundform des Verbs mit „zu“ am Ende). In 95 % aller Prüfungsfälle trennt ein Komma die Infinitivgruppe sauber vom Hauptsatz ab!",
      probe: "Wann MUSS bei „zu + Infinitiv“ ein Komma stehen? (Merkregel: USO-Kette + Verweiswort)\n1. Bei **u**m ... zu, **o**hne ... zu, (**a**n)**s**tatt ... zu (USO) → IMMER Komma!\n2. Wenn die Infinitivgruppe von einem Nomen abhängt (die Pflicht, Handschuhe zu tragen) → IMMER Komma!\n3. Bei einem Verweiswort wie daran, darauf, darüber, es (Er denkt daran, den Puls zu messen) → IMMER Komma!",
      table: {
        headers: ["Kommaregel", "Struktur", "Beispiel mit korrekter Zeichensetzung"],
        rows: [
          ["1. Aufzählung", "Gleichrangige Wörter/Satzglieder ohne und/oder", "Für eine gesunde Ernährung sind Vitamine, Mineralstoffe, Ballaststoffe und Wasser essenziell."],
          ["2. Nebensatz (vor-, nach- oder zwischengestellt)", "Bei Einschub: Komma am Anfang UND am Ende des Nebensatzes!", "Bewohner, die unter Schluckstörungen leiden, benötigen angedickte Getränke."],
          ["3. Infinitivgruppe mit zu", "Insb. bei um/ohne/statt...zu, nach Nomen oder Verweiswort", "Die Fachkraft desinfiziert die Hände, um eine Keimübertragung zu verhindern."],
          ["4. Apposition / Einschub", "Nachgestellter Beisatz im selben Kasus (paariges Komma)", "Frau Berger, die leitende Stationsärztin, bespricht den Therapieplan."]
        ]
      }
    },
    {
      id: "sb-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Syntaktische Stilistik im Abitur: Parataxe vs. Hypotaxe analysieren & gezielt einsetzen",
      rule: "In der Textanalyse (BG / Abitur) untersuchst du den Satzbau als bewusstes Gestaltungsmittel eines Autors. Im eigenen Schreiben nutzt du ein ausgewogenes Satzgefüge (Hypotaxe), um logische Hierarchien (Grund – Folge, These – Einschränkung) präzise abzubilden, ohne unübersichtliche Schachtelsätze zu bauen.",
      probe: "Nebensatz-Bestimmung auf zwei Ebenen (Abitur-Standard):\n1. Nach der **Form** (Wie ist er eingeleitet?): Subjunktorsatz, Relativsatz, indirekter Fragesatz, uneingeleiteter Nebensatz, Infinitiv- oder Partizipialsatz.\n2. Nach der **Funktion / dem Satzgliedwert** (Welches Satzglied ersetzt er im Hauptsatz?): Subjektsatz, Objektsatz, Adverbialsatz (kausal, final, konzessiv...), Attributsatz.",
      table: {
        headers: ["Stilbegriff", "Grammatisches Merkmal", "Wirkung in Literatur & Sachtext", "Eigenes Schreiben (Erörterung / Analyse)"],
        rows: [
          ["Parataxe (Satzreihe)", "Kurze, aneinandergereihte Hauptsätze", "Drastisch, dynamisch, nüchtern-sachlich, eindringlich oder hektisch", "Für pointierte Thesen am Absatzbeginn oder klare Fazits nutzen"],
          ["Hypotaxe (Satzgefüge)", "Über- und Unterordnung von Haupt- und Nebensätzen", "Reflektiert, argumentativ differenziert, komplex, abwägend", "Optimal für Begründungen (da, weil), Einräumungen (obgleich) und Folgen (sodass)"],
          ["Parenthese (Einschub)", "Gedankenstriche oder Klammern unterbrechen den Satzfluss", "Betonung eines Zusatzgedankens oder kritischer Kommentar", "Sparsam zur präzisen Erläuterung von Fachbegriffen einsetzen"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "sb-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      type: "choice_task",
      title: "Hauptsatz und Nebensatz richtig verbinden",
      prompt: "In welchem Satz stimmen Verbstellung (Verb am Ende des Nebensatzes!) und Kommasetzung?",
      hint: "Nach „weil“ beginnt ein Nebensatz: Vor „weil“ steht ein Komma, und das gebeugte Verb wandert ganz ans Satzende!",
      options: [
        "Er kommt heute zehn Minuten später, weil der Bus hatte Verspätung.",
        "Er kommt heute zehn Minuten später, weil der Bus Verspätung hatte.",
        "Weil der Bus Verspätung hatte, er kommt heute zehn Minuten später.",
        "Er kommt heute zehn Minuten später weil, der Bus Verspätung hatte."
      ],
      answer: "Er kommt heute zehn Minuten später, weil der Bus Verspätung hatte.",
      explanation: "Im Nebensatz mit „weil“ muss das gebeugte Verb „hatte“ ganz am Ende stehen. Steht der Nebensatz vorn, müsste es heißen: „Weil der Bus Verspätung hatte, kommt er heute zehn Minuten später.“"
    },
    {
      id: "sb-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "cloze_task",
      title: "„das“ oder „dass“ & Kommasetzung im Fachkontext",
      prompt: "Wähle an jeder Stelle die richtige Schreibweise („das“ oder „dass“) und die korrekte Kommasetzung!",
      hint: "Ersatzprobe: Kannst du „welches“ oder „dieses“ einsetzen → „das“ (Relativpronomen/Artikel). Leitet es einen Inhaltssatz nach Verben des Sagens/Denkens/Wissens ein → „, dass“.",
      items: [
        {
          textBefore: "1. Die Ernährungsberaterin erklärt",
          options: [", dass", ", das", " dass (ohne Komma)"],
          answer: ", dass",
          textAfter: "der Körper täglich ausreichend Flüssigkeit benötigt."
        },
        {
          textBefore: "2. Das Vollkornbrot",
          options: [", das", ", dass", " das (ohne Komma)"],
          answer: ", das",
          textAfter: "viele Ballaststoffe enthält, sättigt besonders lange."
        },
        {
          textBefore: "3. Nach dem eingeschobenen Relativsatz „, das viele Ballaststoffe enthält,“ steht ein schließendes Komma, weil",
          options: ["der Hauptsatz („Das Vollkornbrot ... sättigt besonders lange“) danach weitergeht", "vor jedem Verb ein Komma steht", "nach Nomen immer ein Komma steht"],
          answer: "der Hauptsatz („Das Vollkornbrot ... sättigt besonders lange“) danach weitergeht",
          textAfter: "."
        }
      ],
      explanation: "1. „, dass“ ist eine Subjunktion (Inhaltssatz/Objektsatz). 2. „, das“ ist ein Relativpronomen, das sich auf „Das Vollkornbrot“ bezieht (Probe: „welches viele Ballaststoffe enthält“). 3. Eingeschobene Nebensätze werden immer paarig durch zwei Kommas eingeschlossen."
    },
    {
      id: "sb-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "choice_task",
      title: "Kommasetzung bei Infinitivgruppen und eingeschobenen Nebensätzen",
      prompt: "Welcher der vier Sätze aus einer Sachtextanalyse zur Gesundheitsförderung ist bei der Kommasetzung **vollständig fehlerfrei**?",
      hint: "Achte auf 1. den eingeschobenen Relativsatz (Komma am Anfang UND am Ende!) und 2. die Infinitivgruppe mit „um ... zu“.",
      options: [
        "Jugendliche, die regelmäßig Sport treiben stärken ihr Herz-Kreislauf-System, um langfristig gesund zu bleiben.",
        "Jugendliche, die regelmäßig Sport treiben, stärken ihr Herz-Kreislauf-System, um langfristig gesund zu bleiben.",
        "Jugendliche die regelmäßig Sport treiben, stärken ihr Herz-Kreislauf-System um langfristig gesund, zu bleiben.",
        "Jugendliche, die regelmäßig Sport treiben, stärken ihr Herz-Kreislauf-System um, langfristig gesund zu bleiben."
      ],
      answer: "Jugendliche, die regelmäßig Sport treiben, stärken ihr Herz-Kreislauf-System, um langfristig gesund zu bleiben.",
      explanation: "Der eingeschobene Relativsatz „, die regelmäßig Sport treiben,“ muss durch zwei Kommas (vor „die“ und nach „treiben“) vom Hauptsatz abgetrennt werden. Zudem wird die finale Infinitivgruppe vor „um ... zu bleiben“ mit einem Komma abgetrennt."
    },
    {
      id: "sb-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "token_classify",
      title: "Nebensätze nach Form und Satzgliedfunktion bestimmen",
      prompt: "Bestimme für die drei Nebensätze/Infinitivkonstruktionen jeweils ihre genaue syntaktische Funktion (Satzgliedwert) im Satzgefüge.",
      sentence: "(1) Dass frühkindliche Bindung die emotionale Entwicklung prägt, belegen zahlreiche Studien, (2) die in der Entwicklungspsychologie durchgeführt wurden, (3) indem man Eltern-Kind-Interaktionen über Jahre beobachtete.",
      hint: "(1) Wer oder was wird durch Studien belegt (bzw. Wen oder was belegen Studien)? (2) Welches Wort wird durch „die ... durchgeführt wurden“ näher beschrieben? (3) Wie / Auf welche Weise wurden sie durchgeführt?",
      tokens: [
        { word: "(1) Dass frühkindliche Bindung ... prägt", options: ["Objektsatz (Inhaltssatz im Vorfeld: Wen oder was belegen Studien?)", "Kausalsatz (Adverbialsatz des Grundes)", "Attributsatz (Relativsatz)", "Lokalsatz"], answer: "Objektsatz (Inhaltssatz im Vorfeld: Wen oder was belegen Studien?)" },
        { word: "(2) die in der Entwicklungspsychologie durchgeführt wurden", options: ["Attributsatz (Relativsatz zum Bezugsnomen „Studien“)", "Subjektsatz", "Konzessivsatz", "Finalsatz"], answer: "Attributsatz (Relativsatz zum Bezugsnomen „Studien“)" },
        { word: "(3) indem man Eltern-Kind-Interaktionen ... beobachtete", options: ["Modalsatz / Instrumentalsatz (Adverbialsatz der Art & Weise: Wie/Wodurch?)", "Konzessivsatz (Gegengrund)", "Attributsatz", "Subjektsatz"], answer: "Modalsatz / Instrumentalsatz (Adverbialsatz der Art & Weise: Wie/Wodurch?)" }
      ],
      explanation: "(1) Der vorangestellte dass-Satz vertritt das Akkusativobjekt zu „belegen“ (Wen oder was belegen zahlreiche Studien?). (2) Der Relativsatz „die ... durchgeführt wurden“ ist ein Attributsatz zum Nomen „Studien“. (3) Der mit „indem“ eingeleitete Nebensatz gibt die Methode / Art und Weise an (Modal-/Instrumentalsatz)."
    }
  ]
};
