/* ==========================================================================
   SprachKompass BW – Säule 2: Durchgängige Sprachbildung & Fachsprache
   6. Prä- & Suffixe / Wortbildung (Fachbegriffe entschlüsseln)
   7. Alltags- vs. Bildungssprache (Nominalstil, Passiversatz, Register)
   8. Konnektoren & Textkohärenz
   9. Operatoren-Kompass (AFB I–III) & Lesestrategien
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

/* --------------------------------------------------------------------------
   MODUL 6: PRÄ- & SUFFIXE / WORTBILDUNG (FACHBEGRIFFE ENTSCHLÜSSELN)
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.wortbildung = {
  id: "wortbildung",
  title: "Prä- & Suffixe: Fachbegriffe und Bildungssprache entschlüsseln",
  kicker: "Durchgängige Sprachbildung • Morphologie & Fachwortschatz",
  description: "Komplexe Fachbegriffe aus Gesundheit, Pflege, Ernährung, Pädagogik und Bildungssprache bestehen fast immer aus wiederkehrenden Bausteinen: Präfix (Vorsilbe) + Wortstamm + Suffix (Nachsilbe). Wer diese Bausteine kennt, kann unbekannte Fachwörter selbstständig knacken.",

  theory: [
    {
      id: "wb-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Deutsche Präfixe (Vorsilben) & Suffixe (Nachsilben): Wie Bausteine Wortart und Bedeutung ändern",
      rule: "Ein Präfix (Vorsilbe) steht VOR dem Wortstamm und verändert die Bedeutung (z. B. schließen → auf-schließen, ver-schließen, ent-schließen). Ein Suffix (Nachsilbe) steht HINTER dem Wortstamm und legt meist die Wortart und das grammatische Geschlecht (Artikel!) fest!",
      probe: "Suffix-Kompass für Wortart & Artikel:\n• Endung auf -ung, -heit, -keit, -schaft, -tät, -ion → IMMER ein Nomen mit dem Artikel „die“ (feminin)!\n• Endung auf -bar, -sam, -lich, -isch, -ig, -los → IMMER ein Adjektiv (Wiewort)!",
      table: {
        headers: ["Baustein-Typ", "Vor-/Nachsilbe", "Bedeutung / Wirkung", "Beispiele (Alltag & Beruf)"],
        rows: [
          ["Präfix (Vorsilbe)", "ent- / de-", "wegnehmen, rückgängig machen, entfernen", "ent-fernen, ent-lasten, ent-giften, ent-kalken"],
          ["Präfix (Vorsilbe)", "ver-", "Veränderung, oft auch Fehler oder Verstärkung", "ver-bessern, ver-binden, sich ver-schreiben, ver-arbeiten"],
          ["Präfix (Vorsilbe)", "un- / miss-", "Gegenteil / Verneinung / etwas läuft falsch", "un-gesund, un-steril, Miss-verständnis, miss-achten"],
          ["Nomen-Suffix", "-ung / -heit / -keit", "Macht aus Verben oder Adjektiven ein Nomen (immer: die!)", "erwärmen → die Erwärmung | gesund → die Gesundheit | sauber → die Sauberkeit"],
          ["Adjektiv-Suffix", "-bar / -los / -reich", "-bar = kann gemacht werden | -los = ohne | -reich = viel", "heil-bar, wasch-bar | schmerz-los, zucker-frei | vitamin-reich, ballaststoff-reich"]
        ]
      }
    },
    {
      id: "wb-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      title: "Zusammengesetzte Fachbegriffe (Komposita) & erste Fremd-Präfixe im Berufsfeld",
      rule: "Im Deutschen werden Fachbegriffe oft aus zwei oder drei Wörtern zusammengesetzt (Kompositum): Das LETZTE Wort ist das Grundwort (es bestimmt den Artikel und die Grundkategorie). Das ERSTE Wort ist das Bestimmungswort (es erklärt das Grundwort genauer). Zusätzlich begegnen dir im Berufsfeld häufig lateinische Vorsilben wie re-, de-/des-, anti- und prä-.",
      probe: "Komposita-Zerlegung von rechts nach links:\n„die Händedesinfektionsmittel-Spender-Wandhalterung“ → Was ist es im Kern? Eine Halterung (die Halterung) → für einen Spender → für Desinfektionsmittel → für die Hände.",
      table: {
        headers: ["Präfix / Suffix", "Herkunft & Kernbedeutung", "Fachbegriff (Pflege / Ernährung / Soziales)", "Erklärung in klarer Sprache"],
        rows: [
          ["prä- (prae-)", "vor, vorher, im Voraus", "die Prävention / pränatal", "Vorbeugung (bevor eine Krankheit entsteht) / vor der Geburt"],
          ["re-", "wieder, zurück", "die Rehabilitation / die Resorption", "Wiederherstellung / (Wieder-)Aufnahme von Stoffen im Darm"],
          ["de- / des-", "weg, herab, rückgängig", "die Desinfektion / die Dehydration", "Keime unschädlich machen / Entzug bzw. Mangel an Körperwasser"],
          ["anti- / kontra-", "gegen, entgegen", "das Antibiotikum / die Kontraindikation", "Mittel gegen Bakterien / Gegenanzeige (Grund gegen eine Behandlung)"],
          ["-ion / -ation", "Nomen-Suffix (Vorgang/Ergebnis)", "die Dokumentation, die Integration, die Infektion", "Immer feminin (die): das Dokumentieren, das Integrieren"]
        ]
      }
    },
    {
      id: "wb-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      title: "Griechisch-lateinische Präfixe & Suffixe der Gesundheits-, Ernährungs- und Sozialwissenschaften",
      rule: "In Prüfungsfachtexten (2BFS & BG) lassen sich medizinische, ernährungswissenschaftliche und pädagogisch-psychologische Fachbegriffe wie ein Baukasten übersetzen, wenn man die Gegensatzpaare der Präfixe und die Fach-Suffixe beherrscht.",
      probe: "Gegensatzpaare merken:\n• hyper- (über / zu viel) ↔ hypo- (unter / zu wenig)\n• prä- (vor) ↔ post- (nach)\n• inter- (zwischen mehreren) ↔ intra- (innerhalb von einem)\n• eu- (gut / normal) ↔ dys- / mal- (gestört / schlecht / Fehl-)",
      table: {
        headers: ["Baustein", "Bedeutung", "Wichtige Fachbegriffe im Unterricht", "Aufschlüsselung"],
        rows: [
          ["hyper- ↔ hypo-", "über (zu hoch) ↔ unter (zu niedrig)", "Hypertonie ↔ Hypotonie | Hyperglykämie ↔ Hypoglykämie", "Bluthochdruck ↔ niedriger Blutdruck | Überzuckerung ↔ Unterzuckerung"],
          ["inter- ↔ intra-", "zwischen ↔ innerhalb", "interkulturell, Interaktion ↔ intravenös, intrazellulär", "zwischen Kulturen/Personen ↔ innerhalb einer Vene / einer Zelle"],
          ["dys- / mal-", "Fehlfunktion / schlecht", "Dysphagie, Dyspnoe | Malnutrition", "Schluckstörung, Atemnot | Fehl- oder Mangelernährung"],
          ["-itis ↔ -ose", "akute Entzündung ↔ chronischer Prozess / Zustand (oder Zucker!)", "Gastritis, Dermatitis, Arthritis ↔ Arthrose, Osteoporose (Chemie: Glukose, Fruktose)", "-itis = entzündlich (Magenschleimhautentzündung) | -ose = degenerativ (Gelenkverschleiß) bzw. Kohlenhydrat"],
          ["-logie / -pathie / -gen", "Lehre/Wissenschaft / Leiden / erzeugend bzw. verursacht durch", "Psychologie, Ökotrophologie | Empathie, Neuropathie | pathogen, kanzerogen", "patho-gen = krankheitserregend; kanzero-gen = krebserregend"]
        ]
      }
    },
    {
      id: "wb-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Wissenschaftssprachliche Wortbildung (Derivation) in Abiturtexten: Abstrakta & präzise Terminologie",
      rule: "In wissenschaftspropädeutischen Texten (BG: EG, BTG, SG) werden komplexe gesellschaftliche, naturwissenschaftliche und psychologische Prozesse durch abgeleitete Abstrakta auf -isierung, -ität, -ismus, -genese und -kompetenz ausgedrückt.",
      probe: "Dreischritt-Dekodierung im Abitur-Sachtext:\n1. Präfix abtrennen (Richtung/Verhältnis: ko-, sub-, trans-, auto-, hetero-)\n2. Wortstamm identifizieren (Kernbedeutung)\n3. Suffix bestimmen (-isierung = Prozess/Entwicklung; -ität = Eigenschaft/Zustand; -genese = Entstehung).",
      table: {
        headers: ["Wortbildungsmuster", "Bedeutungsfunktion", "Beispiele aus Pädagogik, Soziologie & Gesundheit", "Definition für Klausur & Abitur"],
        rows: [
          ["-isierung (Verb → Nomen)", "Bezeichnet einen gesellschaftlichen oder biologischen Prozess", "Sozialisation / Individualisierung / Stigmatisierung / Pasteurisierung", "Prozess, bei dem etwas zu X gemacht wird oder sich zu X entwickelt"],
          ["-genese", "Entstehung / Entwicklung eines Zustands", "Pathogenese ↔ Salutogenese", "Krankheitsentstehung ↔ Gesundheitsentstehung und -erhaltung (Antonovsky)"],
          ["auto- ↔ hetero-", "selbst / eigen ↔ fremd / anders", "Autonomie ↔ Heteronomie | autotroph ↔ heterotroph", "Selbstbestimmung ↔ Fremdbestimmung | sich selbst ernährend ↔ auf organische Nahrung angewiesen"],
          ["-phil ↔ -phob", "liebend / anziehend ↔ meidend / abstoßend", "hydrophil ↔ hydrophob (lipophil)", "wasserliebend (wasserlöslich) ↔ wasserabweisend (fettlöslich)"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "wb-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      type: "morphology_task",
      title: "Suffix-Baukasten: Verben und Adjektive zu Nomen und Adjektiven umbauen",
      prompt: "Bilde mithilfe der passenden Vor- oder Nachsilbe das gesuchte Wort und bestimme Wortart und Artikel!",
      hint: "Denke an den Suffix-Kompass: -ung, -heit, -keit machen aus Verben/Adjektiven immer ein Nomen mit dem Artikel „die“!",
      items: [
        {
          stem: "pünktlich (Adjektiv)",
          task: "Bilde das Nomen mit Artikel:",
          options: ["die Pünktlichkeit", "der Pünktlichung", "das Pünktlichheit"],
          answer: "die Pünktlichkeit"
        },
        {
          stem: "heilen (Verb)",
          task: "Bilde ein Adjektiv mit der Bedeutung „kann geheilt werden“:",
          options: ["heilbar", "heillos", "heilung"],
          answer: "heilbar"
        },
        {
          stem: "Schmerz (Nomen)",
          task: "Bilde ein Adjektiv mit der Bedeutung „ohne Schmerzen“:",
          options: ["schmerzlos (oder schmerzfrei)", "schmerzreich", "schmerzlich"],
          answer: "schmerzlos (oder schmerzfrei)"
        }
      ],
      explanation: "Aus „pünktlich“ wird mit -keit das feminine Nomen „die Pünktlichkeit“. Das Suffix -bar drückt aus, dass etwas getan werden kann („heilbar“). Das Suffix -los (bzw. -frei) bedeutet „ohne“ („schmerzlos“)."
    },
    {
      id: "wb-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "morphology_task",
      title: "Fachbegriffe im Stations- und Ernährungsalltag knacken",
      prompt: "Entschlüssle die Bedeutung der folgenden Fachbegriffe anhand ihrer Vorsilben (prä-, re-, de-/des-, anti-).",
      hint: "prä- = vor/vorher | de-/des- = weg/Mangel | re- = wieder/zurück | kontra- = gegen.",
      items: [
        {
          stem: "die Dehydration (de + hydr/Wasser + ation)",
          task: "Was bedeutet dieser Begriff in der Pflege und Ernährungslehre?",
          options: ["Wassermangel / Austrocknung des Körpers", "Übermäßige Wasseraufnahme", "Wasserreinigung im Labor"],
          answer: "Wassermangel / Austrocknung des Körpers"
        },
        {
          stem: "die Prävention (prä + vent/kommen + ion)",
          task: "Was bedeutet „Prävention“ im Gesundheitswesen?",
          options: ["Vorbeugung (Maßnahmen, bevor eine Krankheit entsteht)", "Nachsorge nach einer Operation", "Akute Notfallbehandlung"],
          answer: "Vorbeugung (Maßnahmen, bevor eine Krankheit entsteht)"
        },
        {
          stem: "die Kontraindikation (kontra + indikation)",
          task: "Was ist eine Kontraindikation bei einem Medikament?",
          options: ["Eine Gegenanzeige (ein Grund, warum das Mittel NICHT gegeben werden darf)", "Eine Empfehlung für eine höhere Dosis", "Ein Rezept vom Hausarzt"],
          answer: "Eine Gegenanzeige (ein Grund, warum das Mittel NICHT gegeben werden darf)"
        }
      ],
      explanation: "„de-“ steht für Entzug/Mangel (Dehydration = Flüssigkeitsmangel). „prä-“ steht für vorher/im Voraus (Prävention = Vorbeugung). „kontra-“ bedeutet gegen (Kontraindikation = Gegenanzeige)."
    },
    {
      id: "wb-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "morphology_task",
      title: "Griechisch-lateinische Präfixe und Suffixe (hyper-/hypo-, -itis/-ose, -gen)",
      prompt: "Ordne den medizinischen und ernährungswissenschaftlichen Fachbegriffen ihre exakte morphologische Bedeutung zu.",
      hint: "hyper- = über/zu hoch | hypo- = unter/zu niedrig | -itis = Entzündung | patho-gen = Krankheit erzeugend.",
      items: [
        {
          stem: "die Hypoglykämie (hypo + glyk/Zucker + ämie/Blut)",
          task: "Welcher Zustand liegt bei einer Hypoglykämie vor?",
          options: ["Unterzuckerung (zu niedriger Blutzuckerspiegel)", "Überzuckerung (zu hoher Blutzuckerspiegel)", "Bluthochdruck"],
          answer: "Unterzuckerung (zu niedriger Blutzuckerspiegel)"
        },
        {
          stem: "die Gastritis vs. die Arthrose",
          task: "Worin liegt der Unterschied zwischen den Suffixen -itis und -ose?",
          options: ["-itis bezeichnet eine Entzündung (Magenschleimhautentzündung), -ose einen chronisch-degenerativen Zustand (Gelenkverschleiß)", "-itis bezeichnet einen Verschleiß, -ose eine akute bakterielle Entzündung", "Beide Nachsilben bedeuten exakt dasselbe"],
          answer: "-itis bezeichnet eine Entzündung (Magenschleimhautentzündung), -ose einen chronisch-degenerativen Zustand (Gelenkverschleiß)"
        },
        {
          stem: "pathogene Keime (patho + gen)",
          task: "Was sind pathogene Mikroorganismen?",
          options: ["Krankheitserregende Keime (die Krankheiten verursachen)", "Nützliche Darmbakterien", "Abgetötete Viren"],
          answer: "Krankheitserregende Keime (die Krankheiten verursachen)"
        }
      ],
      explanation: "„hypo-“ = unter (Hypoglykämie = Unterzuckerung, Gegenteil: Hyperglykämie). „-itis“ steht in der Medizin immer für eine Entzündung, „-ose“ für einen nicht-entzündlichen/degenerativen Zustand (oder in der Chemie für Zucker wie Glukose). „-gen“ bedeutet erzeugend/verursachend."
    },
    {
      id: "wb-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "choice_task",
      title: "Wissenschaftliche Fachtermini im Abiturkontext präzise anwenden",
      prompt: "In einem Sachtext zur Gesundheits- und Ernährungswissenschaft werden das Konzept von Aaron Antonovsky sowie die Eigenschaft fettlöslicher Vitamine (E, D, K, A) beschrieben. Welche Formulierung verwendet die Fachpräfixe und -suffixe vollkommen korrekt?",
      hint: "Saluto-genese = Gesundheitsentstehung (vs. Patho-genese). Fettlöslich = lipophil / hydrophob (wasserabweisend).",
      options: [
        "Während die Salutogenese nach den Faktoren der Gesundheitsentstehung und -erhaltung fragt, sind die Vitamine E, D, K und A lipophil (bzw. hydrophob) und benötigen Nahrungsfette zur Resorption im Darm.",
        "Während die Pathogenese nach der Entstehung von Gesundheit fragt, sind die Vitamine E, D, K und A hydrophil und werden ohne Fette resorbiert.",
        "Während die Salutogenese die Entstehung von Krankheiten beschreibt, sind fettlösliche Vitamine lipophob und wasserliebend.",
        "Während die Autonomie eine Fremdbestimmung beschreibt, bezeichnet Malnutrition eine optimale Nährstoffversorgung."
      ],
      answer: "Während die Salutogenese nach den Faktoren der Gesundheitsentstehung und -erhaltung fragt, sind die Vitamine E, D, K und A lipophil (bzw. hydrophob) und benötigen Nahrungsfette zur Resorption im Darm.",
      explanation: "„Salutogenese“ (salus = Gesundheit + genese = Entstehung) untersucht, was Menschen gesund erhält. „lipophil“ (Fett liebend) bzw. „hydrophob“ (Wasser meidend) bezeichnet fettlösliche Stoffe; „Resorption“ die Aufnahme über die Darmschleimhaut."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL 7: ALLTAGS- VS. BILDUNGSSPRACHE (REGISTERWECHSEL & FACHSTIL)
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.bildungssprache = {
  id: "bildungssprache",
  title: "Alltags- vs. Bildungssprache: Registerwechsel & Fachstil",
  kicker: "Durchgängige Sprachbildung • Stilistik & Register",
  description: "Im Gespräch auf dem Pausenhof sprechen wir anders als in einem Pflegebericht, einer Bewerbung oder einer Abiturklausur. Hier trainierst du den gezielten Wechsel von der Alltagssprache in die schriftliche Bildungs- und Fachsprache.",

  theory: [
    {
      id: "bs-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Vom mündlichen Alltag zum schriftlichen Schultext: 4 typische Stolpersteine vermeiden",
      rule: "Mündliche Sprache ist oft ungenau, nutzt Füllwörter („halt, eben, irgendwie, voll“) und Allerweltsverben („machen, tun, sagen, sein“). In schriftlichen Texten (Bericht, Bewerbung, Klassenarbeit) ersetzen wir diese durch genaue Verben und streichen das Hilfsverb „tun“!",
      probe: "Der „Tun- & Machen-Detektor“:\n• Niemals „tun + Infinitiv“ schreiben (*„Er tut den Tisch abwischen“ → „Er wischt den Tisch ab“).\n• Ersetze „machen“ durch ein präzises Verb: einen Verband machen → anlegen; Essen machen → zubereiten; ein Praktikum machen → absolvieren.",
      styleComparison: {
        weakTitle: "Mündliche Alltagssprache (nicht für Prüfungen)",
        weakText: "„In meinem Praktikum im Kindergarten habe ich voll oft mit den Kindern was gemacht und halt beim Essen geholfen.“",
        strongTitle: "Schriftliche Standardsprache (Bewerbung / Bericht)",
        strongText: "„Während meines Praktikums in der Kindertagesstätte habe ich kreative Bastelangebote betreut und die Kinder bei den Mahlzeiten unterstützt.“"
      }
    },
    {
      id: "bs-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      title: "Sachlicher Fachstil: Präzise Verben und unpersönliche Ausdrucksweise",
      rule: "In Fachtexten, Vorgangsbeschreibungen und Pflege- oder Unfallberichten treten persönliche Gefühle („ich fand es schlimm“) zurück. Stattdessen nutzt man präzise Fachverben, das Passiv oder unpersönliche Konstruktionen.",
      probe: "Wortfeld-Upgrade für Sachtexte:\n• statt „sagen“ → betonen, erläutern, berichten, darauf hinweisen, beanstanden\n• statt „geben“ (Medikamente/Nahrung) → verabreichen, reichen, zuführen, versorgen mit\n• statt „schauen/gucken“ → kontrollieren, überprüfen, beobachten, dokumentieren",
      table: {
        headers: ["Alltagssprachlich (mündlich)", "Bildungs- & Fachsprachlich (schriftlich)", "Fachbereich"],
        rows: [
          ["den Blutdruck anschauen / gucken", "den Blutdruck messen / kontrollieren / überwachen", "Gesundheit & Pflege"],
          ["das Essen warm machen", "die Speisen schonend erwärmen / regenerieren", "Ernährung & Hauswirtschaft"],
          ["mit den Kindern reden, wenn sie streiten", "Konflikte zwischen den Kindern pädagogisch begleiten / schlichten", "Sozialpädagogik"],
          ["einen Zettel ausfüllen", "das Formular / das Dokument vollständig ausfüllen", "Verwaltung & Berufsorientierung"]
        ]
      }
    },
    {
      id: "bs-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Nominalstil vs. Verbalstil & Passiversatzformen",
      rule: "Die deutsche Bildungssprache nutzt zwei besondere Werkzeuge, um Informationen kompakt und objektiv darzustellen:\n1. Nominalstil (Substantivstil): Nebensätze mit Verben werden in kompakte Präpositionalgruppen mit Nomen umgewandelt (Weil er zu wenig trinkt → Aufgrund einer zu geringen Flüssigkeitszufuhr).\n2. Passiversatzformen: Statt immer „wird gemacht“ zu wiederholen, nutzt man „sich lassen + Infinitiv“, „sein + zu + Infinitiv“ oder Adjektive auf „-bar / -lich“.",
      probe: "Umformungs-Formel (Verbalstil ↔ Nominalstil):\n• Subjunktion (weil / obwohl / nachdem / wenn) ↔ Präposition (aufgrund, wegen / trotz / nach / bei)\n• Verb → Nomen (Substantivierung auf -ung oder das + Infinitiv)\n• Adverb/Adjektiv beim Verb → Adjektivattribut vor dem Nomen\n• Subjekt/Objekt des Nebensatzes → Genitivattribut hinter dem Nomen!",
      table: {
        headers: ["Struktur", "Verbalstil (nebensatzorientiert)", "Nominalstil / Passiversatz (kompakt & fachsprachlich)"],
        rows: [
          ["Kausal (Grund)", "Weil viele Jugendliche zu wenig schlafen, sinkt ihre Konzentration.", "Aufgrund von chronischem Schlafmangel bei Jugendlichen sinkt deren Konzentration."],
          ["Konzessiv (Gegengrund)", "Obwohl die Bewohnerin intensiv gepflegt wurde, entstand ein Dekubitus.", "Trotz intensiver pflegerischer Versorgung entstand ein Dekubitus."],
          ["Temporal (Zeit)", "Bevor die Speisen ausgegeben werden, prüft man die Kerntemperatur.", "Vor der Speisenausgabe erfolgt eine Kontrolle der Kerntemperatur."],
          ["Passiversatz mit „sich lassen“", "Keime können durch Händedesinfektion leicht abgetötet werden.", "Keime lassen sich durch Händedesinfektion wirksam abtöten."],
          ["Passiversatz mit „sein + zu“", "Die Hygienevorschriften müssen strikt eingehalten werden.", "Die Hygienevorschriften sind strikt einzuhalten."]
        ]
      }
    },
    {
      id: "bs-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Wissenschaftspropädeutischer Stil im Abitur: Funktionsverbgefüge & analytische Distanz",
      rule: "In Abiturklausuren (Sachtextanalyse, Erörterung, Materialgestütztes Schreiben) zeigst du sprachliche Reife durch Funktionsverbgefüge (z. B. „in Frage stellen“, „zur Anwendung kommen“, „einen Beitrag leisten“), präzise Quellenreferenz und abwägende Urteilssprache ohne pauschale Übertreibungen („immer, alle, total“).",
      probe: "Floskel-Check für Abiturtexte:\n• Vermeide „Der Text sagt...“ (Texte können nicht sprechen!) → „Der Autor vertritt die These... / Im Text wird dargelegt...“\n• Vermeide „Ich finde das Argument super“ → „Das Argument überzeugt, da es durch empirische Daten gestützt wird.“",
      styleComparison: {
        weakTitle: "Subjektiver / unpräziser Klausurstil",
        weakText: "„Der Text redet darüber, dass Fertigessen total schlecht für alle ist und man das sofort verbieten muss.“",
        strongTitle: "Wissenschaftspropädeutischer Analysestil (BG / Abitur)",
        strongText: "„Die Autorin setzt sich kritisch mit den gesundheitlichen Folgen hochverarbeiteter Lebensmittel auseinander und plädiert für strengere gesetzliche Regulierungen.“"
      }
    }
  ],

  exercises: [
    {
      id: "bs-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      type: "choice_task",
      title: "Alltagssprache in Bewerbungs- und Berichtssprache übersetzen",
      prompt: "Du schreibst eine Bewerbung für einen Ausbildungsplatz. Welcher Satz ersetzt die mündliche Formulierung „Ich tue gern mit alten Leuten was machen und bin halt immer pünktlich“ am besten?",
      hint: "Vermeide „tun“, „was machen“ und „halt“. Nutze präzise Verben wie „unterstützen“, „betreuen“ und Nomen wie „Zuverlässigkeit“.",
      options: [
        "Ich bereite älteren Menschen gerne Freude, unterstütze sie im Alltag und zeichne mich durch Zuverlässigkeit und Pünktlichkeit aus.",
        "Ich mache voll gerne Sachen mit Senioren im Heim und komme eigentlich nie zu spät.",
        "Ich tue ältere Menschen gerne im Alltag unterstützen und bin halt immer pünktlich da.",
        "Mit alten Leuten was zu machen macht mir total Spaß und pünktlich bin ich auch."
      ],
      answer: "Ich bereite älteren Menschen gerne Freude, unterstütze sie im Alltag und zeichne mich durch Zuverlässigkeit und Pünktlichkeit aus.",
      explanation: "Die gewählte Formulierung verzichtet auf Füllwörter („halt“, „voll“) und „tun + Infinitiv“ und verwendet stattdessen angemessene Standardsprache für ein Bewerbungsanschreiben."
    },
    {
      id: "bs-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "cloze_task",
      title: "Präzise Fachverben statt Allerweltswörter im Pflege- und Ernährungsbericht",
      prompt: "Ersetze das umgangssprachliche Wort in Klammern durch den passenden bildungs- bzw. fachsprachlichen Ausdruck.",
      hint: "Achte auf den sachlichen Ton einer offiziellen Dokumentation.",
      items: [
        {
          textBefore: "1. (statt „Medikamente geben“): Die Pflegefachkraft hat dem Patienten um 8:00 Uhr das Schmerzmittel",
          options: ["verabreicht", "hingetan", "gemacht"],
          answer: "verabreicht",
          textAfter: "."
        },
        {
          textBefore: "2. (statt „das Essen kochen/machen“): In der Großküche werden die Mahlzeiten täglich frisch und vitaminschonend",
          options: ["zubereitet", "fertig getan", "hingekriegt"],
          answer: "zubereitet",
          textAfter: "."
        },
        {
          textBefore: "3. (statt „aufschreiben“): Alle Beobachtungen wurden im Pflegebericht sorgfältig",
          options: ["dokumentiert", "reingemacht", "aufgemalt"],
          answer: "dokumentiert",
          textAfter: "."
        }
      ],
      explanation: "„verabreichen“ (Medikamente), „zubereiten“ (Speisen) und „dokumentieren“ (Beobachtungen schriftlich festhalten) gehören zum zentralen Fachwortschatz in Gesundheit, Pflege und Ernährung."
    },
    {
      id: "bs-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "choice_task",
      title: "Transformation: Verbalstil in Nominalstil & Passiversatzformen",
      prompt: "Wandle den folgenden Satz aus dem Verbalstil in einen bildungssprachlichen Satz im **Nominalstil mit Passiversatzform** um:\n„Weil sich die Bevölkerung immer ungesünder ernährt, können chronische Stoffwechselerkrankungen immer häufiger beobachtet werden.“",
      hint: "„Weil sich ... ernährt“ → „Aufgrund / Infolge einer zunehmend ungesunden Ernährung der Bevölkerung...“; „können beobachtet werden“ → „lassen sich beobachten“.",
      options: [
        "Infolge einer zunehmend ungesunden Ernährung der Bevölkerung lassen sich chronische Stoffwechselerkrankungen immer häufiger beobachten.",
        "Weil die Ernährung von den Leuten ungesund gemacht wird, tut man immer öfter Stoffwechselkrankheiten sehen.",
        "Trotz einer ungesunden Ernährung der Bevölkerung sind chronische Stoffwechselerkrankungen kaum beobachtbar.",
        "Dadurch, dass man ungesund isst, werden Krankheiten vom Stoffwechsel öfter gesehen."
      ],
      answer: "Infolge einer zunehmend ungesunden Ernährung der Bevölkerung lassen sich chronische Stoffwechselerkrankungen immer häufiger beobachten.",
      explanation: "Der Kausalsatz mit „weil“ wurde in eine nominale Präpositionalgruppe mit Genitivattribut („Infolge einer zunehmend ungesunden Ernährung der Bevölkerung“) überführt; das Modalverb-Passiv („können beobachtet werden“) wurde durch die elegante Passiversatzform „lassen sich ... beobachten“ ersetzt."
    },
    {
      id: "bs-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "cloze_task",
      title: "Funktionsverbgefüge & analytische Formulierungen für das Abitur",
      prompt: "Vervollständige die wissenschaftspropädeutischen Formulierungen für eine Sachtextanalyse / Erörterung.",
      hint: "Wähle das jeweils idiomatisch und stilistisch passende Funktionsverb.",
      items: [
        {
          textBefore: "1. Die Verfasserin setzt sich kritisch mit der Frage auseinander und stellt tradierte Rollenbilder",
          options: ["infrage (in Frage)", "zum Ausdruck", "in Kauf"],
          answer: "infrage (in Frage)",
          textAfter: "."
        },
        {
          textBefore: "2. Präventive Bildungsangebote in Kindertagesstätten leisten einen wesentlichen",
          options: ["Beitrag zur Chancengerechtigkeit", "Anwendung zur Chancengerechtigkeit", "Gebrauch zur Chancengerechtigkeit"],
          answer: "Beitrag zur Chancengerechtigkeit",
          textAfter: "."
        },
        {
          textBefore: "3. Bei einer einseitigen Diät müssen gravierende Nährstoffdefizite",
          options: ["in Kauf genommen werden", "zur Sprache gebracht werden", "Hilfe geleistet werden"],
          answer: "in Kauf genommen werden",
          textAfter: "."
        }
      ],
      explanation: "Die festen Funktionsverbgefüge lauten: „etwas infrage stellen“ (anzweifeln), „einen Beitrag leisten zu“ (beitragen) und „etwas in Kauf nehmen“ (negative Folgen akzeptieren)."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL 8: KONNEKTOREN & TEXTKOHÄRENZ
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.konnektoren = {
  id: "konnektoren",
  title: "Konnektoren & Textkohärenz",
  kicker: "Durchgängige Sprachbildung • Satzverknüpfung & Argumentationslogik",
  description: "Konnektoren sind der Klebstoff eines guten Textes: Sie machen deutlich, ob ein Satz einen Grund, eine Folge, einen Zweck, eine Bedingung oder einen Widerspruch ausdrückt – und sie bestimmen direkt den Satzbau!",

  theory: [
    {
      id: "ko-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Die Basis-Konnektoren und ihr Einfluss auf das Verb (Position 0 vs. Vorfeld vs. Nebensatz)",
      rule: "Wenn du zwei Sätze verbindest, musst du wissen, wo das Verb danach steht! Es gibt drei Gruppen von Bindewörtern:",
      probe: "Die 3-Gruppen-Merkregel:\n1. Position 0 (und, oder, aber, denn, sondern): Danach folgt ein normaler Hauptsatz (Subjekt + Verb)!\n2. Vorfeld-Wörter (deshalb, trotzdem, danach, außerdem): Direkt danach MUSS sofort das gebeugte Verb stehen!\n3. Nebensatz-Starter (weil, dass, wenn, obwohl, damit): Das gebeugte Verb wandert ganz ans ENDE!",
      table: {
        headers: ["Gruppe", "Wichtige Wörter", "Wo steht das gebeugte Verb?", "Beispiel"],
        rows: [
          ["1. Hauptsatz-Konjunktion (Pos. 0)", "und, oder, aber, denn, sondern", "Normal nach dem ersten Satzglied (Pos. 2)", "Er bleibt im Bett, denn er [hat] hohes Fieber."],
          ["2. Konjunktionaladverb (Vorfeld)", "deshalb, darum, trotzdem, danach, außerdem", "SOFORT hinter dem Konnektor!", "Er hat hohes Fieber. Deshalb [bleibt] er heute im Bett."],
          ["3. Subjunktion (Nebensatz)", "weil, da, dass, wenn, obwohl, damit", "Ganz am ENDE des Nebensatzes!", "Er bleibt im Bett, weil er hohes Fieber [hat]."]
        ]
      }
    },
    {
      id: "ko-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Konnektoren nach Bedeutung: Zeit (temporal), Grund (kausal), Folge (konsekutiv) & Zweck (final)",
      rule: "Verwende in Berichten und Stellungnahmen nicht immer nur „und dann“ oder „weil“. Wähle den Konnektor passend zur logischen Verbindung!",
      probe: "Sinn-Check:\n• Warum? (Grund) → weil, da, denn, nämlich\n• Mit welcher Folge? (Folge) → sodass, deshalb, daher, folglich\n• Wozu? Mit welchem Ziel? (Zweck) → damit, um ... zu\n• Trotz welchen Hindernisses? (Gegengrund) → obwohl, trotzdem, dennoch",
      table: {
        headers: ["Logische Beziehung", "Nebensatz-Starter (Verb am Ende)", "Hauptsatz-Adverb (Verb direkt danach)", "Beispiel aus dem Berufsfeld"],
        rows: [
          ["Kausal (Grund)", "weil, da", "nämlich (im Mittelfeld!)", "Da die Kühlkette unterbrochen wurde, darf die Ware nicht mehr verwendet werden."],
          ["Konsekutiv (Folge)", "sodass (so ..., dass)", "deshalb, daher, folglich, somit", "Die Kühlkette wurde unterbrochen, sodass die Ware entsorgt werden muss."],
          ["Final (Zweck / Ziel)", "damit, um ... zu (+ Infinitiv)", "dazu, hierfür", "Wir kühlen die Speisen rasch ab, damit sich keine Keime vermehren (um Keimbildung zu verhindern)."],
          ["Temporal (Zeitfolge)", "bevor, nachdem, während, sobald", "zuvor, anschließend, währenddessen", "Nachdem die Hände desinfiziert wurden, legt sie die Handschuhe an."]
        ]
      }
    },
    {
      id: "ko-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Das 3-Wege-System für jede Denkfigur (Nebensatz ↔ Hauptsatz ↔ Präpositionalgruppe)",
      rule: "Für die Mittlere Reife und das Abitur solltest du jeden logischen Zusammenhang auf drei verschiedene grammatische Arten ausdrücken können: 1. als Nebensatz (Subjunktion), 2. als Hauptsatz (Konjunktionaladverb) und 3. im Nominalstil (Präposition + Nomen).",
      probe: "Abwechslungs-Training für Erörterungen: Wenn du im ersten Satz „weil“ genutzt hast, nutze im nächsten Satz „folglich“ oder „aufgrund + Genitiv“!",
      table: {
        headers: ["Bedeutung", "Weg 1: Nebensatz (Subjunktion)", "Weg 2: Hauptsatz (Adverb im Vorfeld)", "Weg 3: Nominalstil (Präposition + Kasus)"],
        rows: [
          ["Grund (kausal)", "weil / da (+ Verb am Ende)", "daher / deshalb / folglich (zeigt die Folge)", "aufgrund / wegen / infolge (+ Genitiv)"],
          ["Gegengrund (konzessiv)", "obwohl / obgleich / wenngleich", "trotzdem / dennoch / gleichwohl", "trotz / ungeachtet (+ Genitiv)"],
          ["Zweck (final)", "damit / um ... zu", "zu diesem Zweck / hierzu", "zur / zwecks (+ Genitiv/Dativ)"],
          ["Bedingung (konditional)", "wenn / falls / sofern", "andernfalls / ansonsten (Gegenbedingung)", "bei (+ Dativ) / im Falle (+ Genitiv)"],
          ["Gegensatz (adversativ)", "während / wohingegen", "hingegen / demgegenüber / allerdings", "im Gegensatz zu (+ Dativ)"]
        ]
      }
    },
    {
      id: "ko-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Mehrteilige Konnektoren & Textkohärenz für komplexe Argumentationen (Abitur)",
      rule: "Mehrteilige (korrelative) Konnektoren strukturieren ganze Argumentationsabsätze in Erörterungen und Sachtextanalysen: Sie kündigen dem Leser bereits im ersten Teil an, dass ein zweiter Aspekt oder eine Einschränkung folgt.",
      probe: "Achte auf präzise Paarung:\n• sowohl ... als auch (Ergänzung)\n• nicht nur ..., sondern auch (Steigerung)\n• einerseits ..., andererseits (Abwägung Pro/Contra)\n• zwar ..., aber / jedoch (Einräumung mit anschließender Einschränkung)\n• je + Komparativ ..., desto/umso + Komparativ (proportionale Entwicklung)",
      table: {
        headers: ["Mehrteiliger Konnektor", "Argumentative Funktion", "Mustersatz für Erörterung & Sachtextanalyse (BG)"],
        rows: [
          ["zwar ..., aber / jedoch / dennoch", "Einräumung eines Gegenarguments mit sofortiger Entkräftung", "Zwar erfordert eine frische Zubereitung in Kitas einen höheren Personalaufwand, jedoch überwiegen langfristig die gesundheitlichen Vorteile für die Kinder."],
          ["einerseits ..., andererseits", "Gegenüberstellung zweier Perspektiven", "Einerseits entlastet digitale Pflegedokumentation das Personal zeitlich, andererseits setzt sie eine verlässliche technische Infrastruktur voraus."],
          ["je ..., desto / umso", "Wechselseitige Abhängigkeit zweier Faktoren", "Je früher sprachliche Fördermaßnahmen im Kindesalter einsetzen, desto nachhaltiger verbessert sich die Bildungsteilhabe."],
          ["weder ... noch", "Doppelte Verneinung", "Weder ersetzt künstliche Intelligenz die menschliche Zuwendung in der Pflege, noch kann sie ethische Entscheidungen abnehmen."]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "ko-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "alltag",
      type: "cloze_task",
      title: "Verbstellung nach „denn“, „weil“ und „deshalb“",
      prompt: "Vervollständige die drei Sätze mit demselben Inhalt. Achte genau darauf, wo das Verb nach dem jeweiligen Konnektor stehen muss!",
      hint: "Nach „denn“ → Subjekt + Verb. Nach „weil“ → Verb ganz am Ende. Nach „Deshalb“ → Verb sofort an erster Stelle danach!",
      items: [
        {
          textBefore: "1. Mit „denn“: Tariq lernt heute intensiv,",
          options: ["denn er schreibt morgen einen wichtigen Test.", "denn er morgen einen wichtigen Test schreibt.", "denn schreibt er morgen einen wichtigen Test."],
          answer: "denn er schreibt morgen einen wichtigen Test.",
          textAfter: ""
        },
        {
          textBefore: "2. Mit „weil“: Tariq lernt heute intensiv,",
          options: ["weil er morgen einen wichtigen Test schreibt.", "weil er schreibt morgen einen wichtigen Test.", "weil schreibt er morgen einen wichtigen Test."],
          answer: "weil er morgen einen wichtigen Test schreibt.",
          textAfter: ""
        },
        {
          textBefore: "3. Mit „Deshalb“: Tariq schreibt morgen einen wichtigen Test.",
          options: ["Deshalb lernt er heute intensiv.", "Deshalb er lernt heute intensiv.", "Deshalb heute intensiv lernt er."],
          answer: "Deshalb lernt er heute intensiv.",
          textAfter: ""
        }
      ],
      explanation: "„denn“ steht auf Position 0 (danach folgt Vorfeld „er“ + Verb „schreibt“). „weil“ leitet einen Nebensatz ein (Verb „schreibt“ am Ende). „Deshalb“ besetzt selbst das Vorfeld, sodass unmittelbar das gebeugte Verb „lernt“ folgen muss."
    },
    {
      id: "ko-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "cloze_task",
      title: "Logische Konnektoren im Pflege- und Ernährungsalltag auswählen",
      prompt: "Wähle den Konnektor, der den logischen Zusammenhang (Grund, Folge, Zweck, Gegengrund) im Satz richtig ausdrückt.",
      hint: "Überlege: Ist es ein Ziel/Zweck (damit), ein Gegengrund/Trotzdem (obwohl) oder eine Folge (sodass)?",
      items: [
        {
          textBefore: "1. (Zweck/Ziel): Das Pflegebett wird auf Arbeitshöhe gefahren,",
          options: ["damit", "obwohl", "weil"],
          answer: "damit",
          textAfter: "der Rücken der Pflegekraft geschont wird."
        },
        {
          textBefore: "2. (Gegengrund): Der Bewohner klagt über Frösteln,",
          options: ["obwohl", "sodass", "damit"],
          answer: "obwohl",
          textAfter: "die Zimmertemperatur bei warmen 23 Grad liegt."
        },
        {
          textBefore: "3. (Folge): Vitamin C ist sehr hitzeempfindlich,",
          options: ["sodass", "obwohl", "bevor"],
          answer: "sodass",
          textAfter: "es beim langen Kochen größtenteils zerstört wird."
        }
      ],
      explanation: "1. „damit“ leitet einen Finalsatz (Ziel/Zweck) ein. 2. „obwohl“ leitet einen Konzessivsatz (Gegengrund/Widerspruch) ein. 3. „sodass“ leitet einen Konsekutivsatz (Folge/Wirkung) ein."
    },
    {
      id: "ko-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "pflege",
      type: "choice_task",
      title: "Das 3-Wege-System: Konzessiven Zusammenhang fehlerfrei umformen",
      prompt: "Gegeben ist der Satz: „Obwohl die gesetzlichen Hygienestandards streng sind, treten in Krankenhäusern resistente Keime auf.“\nWelche Umformung drückt exakt denselben konzessiven Sinn grammatisch und stilistisch korrekt aus?",
      hint: "Prüfe, ob die Präposition „trotz“ bzw. das Adverb „dennoch“ mit dem richtigen Satzbau kombiniert wurde!",
      options: [
        "Trotz strenger gesetzlicher Hygienestandards treten in Krankenhäusern resistente Keime auf.",
        "Trotz die gesetzlichen Hygienestandards streng sind, treten in Krankenhäusern resistente Keime auf.",
        "Aufgrund strenger gesetzlicher Hygienestandards treten in Krankenhäusern resistente Keime auf.",
        "Die gesetzlichen Hygienestandards sind streng, dennoch resistente Keime in Krankenhäusern auftreten."
      ],
      answer: "Trotz strenger gesetzlicher Hygienestandards treten in Krankenhäusern resistente Keime auf.",
      explanation: "„Trotz“ ist eine Präposition mit Genitiv („Trotz strenger gesetzlicher Hygienestandards“). Mit „dennoch“ müsste das Verb direkt nach dem Adverb stehen: „Die Hygienestandards sind streng, dennoch treten ... auf.“"
    },
    {
      id: "ko-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "cloze_task",
      title: "Mehrteilige Konnektoren in der Abitur-Erörterung",
      prompt: "Ergänze die mehrteiligen Konnektoren so, dass eine präzise, abwägende Argumentation entsteht.",
      hint: "Achte auf die festen Paare: zwar ... jedoch | je ... desto | nicht nur ... sondern auch.",
      items: [
        {
          textBefore: "1. Präventionsprogramme in Schulen erfordern",
          options: ["zwar", "weder", "je"],
          answer: "zwar",
          textAfter: "finanzielle Investitionen, amortisieren sich jedoch langfristig durch sinkende Behandlungskosten."
        },
        {
          textBefore: "2. Eine ausgewogene Gemeinschaftsverpflegung fördert",
          options: ["nicht nur", "einerseits", "entweder"],
          answer: "nicht nur",
          textAfter: "die körperliche Gesundheit, sondern steigert auch die kognitive Leistungsfähigkeit im Unterricht."
        },
        {
          textBefore: "3. Je stärker soziale Ungleichheit den Zugang zu Gesundheitswissen begrenzt,",
          options: ["desto dringlicher", "als auch dringlicher", "jedoch dringlicher"],
          answer: "desto dringlicher",
          textAfter: "ist eine verbindliche Verankerung von Gesundheitsbildung im Lehrplan."
        }
      ],
      explanation: "1. „zwar ..., jedoch“ dient der Einräumung mit anschließender Gewichtung des Hauptarguments. 2. „nicht nur ..., sondern auch“ verbindet zwei sich ergänzende und steigernde Argumente. 3. „Je ..., desto“ drückt ein proportionales Verhältnis aus."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL 9: OPERATOREN-KOMPASS (AFB I–III) & LESESTRATEGIEN
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.operatoren = {
  id: "operatoren",
  title: "Operatoren-Kompass (AFB I–III) & Lesestrategien",
  kicker: "Durchgängige Sprachbildung • Prüfungs- & Methodenkompetenz",
  description: "In Klassenarbeiten und Abschlussprüfungen (HSA, Mittlere Reife, Abitur) sowohl im Fach Deutsch als auch im beruflichen Fachunterricht (Pflege, Ernährung, Pädagogik) geben Operatoren exakt vor, was du schreiben musst.",

  theory: [
    {
      id: "op-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Anforderungsbereich I (Reproduktion): „Nennen / Angeben“, „Beschreiben“ & „Zusammenfassen“",
      rule: "Operatoren aus dem Anforderungsbereich I (AFB I) verlangen, dass du Informationen aus einem Text, einer Grafik oder deinem Grundwissen sachlich wiedergibst – noch OHNE eigene Bewertung oder komplizierte Begründung!",
      probe: "Der Punkte-Check:\n• Steht in der Aufgabe „Nennen Sie vier Hygieneregeln“ → reichen 4 präzise Stichpunkte oder ein kurzer Aufzählungssatz!\n• Steht dort „Beschreiben Sie“ → musst du vollständige Sätze im Präsens schreiben und genau darstellen, was man sieht oder wie etwas abläuft!",
      table: {
        headers: ["Operator (AFB I)", "Was genau musst du tun?", "Was darfst du NICHT tun?", "Formulierungshilfen / Satzstarter"],
        rows: [
          ["Nennen / Angeben", "Fakten, Begriffe oder Beispiele gezielt aufzählen (ohne Erklärung)", "Keine langen Einleitungen oder Begründungen schreiben", "Zu den wichtigsten Faktoren zählen: 1. ..., 2. ..., 3. ..."],
          ["Beschreiben", "Sachverhalte, Abläufe, Bilder oder Diagramme geordnet und sachlich in eigenen Worten darstellen", "Noch nicht deuten oder bewerten („Ich finde das gut“)", "Im ersten Schritt wird ... / Das Schaubild aus dem Jahr ... zeigt ..."],
          ["Zusammenfassen / Wiedergeben", "Die Kernaussagen eines Textes knapp, sachlich, im Präsens und in eigenen Worten bündeln", "Keine wörtlichen Zitate aneinanderreihen, keine eigene Meinung", "In dem Sachtext „...“ von ... geht es um ... / Der Autor legt dar, dass ..."]
        ]
      }
    },
    {
      id: "op-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Die 5-Schritt-Lesemethode für Fach- und Sachtexte & Operatoren im AFB II („Erklären“, „Erläutern“, „Vergleichen“)",
      rule: "Im Anforderungsbereich II (Reorganisation & Transfer) reicht bloßes Aufzählen nicht mehr: Du musst Zusammenhänge erklären („Warum / Wie hängt das zusammen?“) und an einem konkreten Beispiel oder Zitat veranschaulichen! Um einen langen Sachtext dafür schnell zu knacken, hilft die 5-Schritt-Lesemethode.",
      probe: "Die 5-Schritt-Lesemethode für Prüfungen:\n1. Überfliegen (Überschrift, Quelle, Bilder, Zwischenüberschriften prüfen: Worum geht es?)\n2. Fragen an den Text stellen (Prüfungsaufgaben genau lesen & Operatoren markieren!)\n3. Gründlich lesen & Schlüsselwörter markieren (maximal 2–3 Wörter pro Satz!)\n4. Abschnitte am Rand zusammenfassen (Sinnabschnitte einteilen & Überschrift am Rand notieren)\n5. Kernaussage jedes Abschnitts in eigenen Worten formulieren.",
      table: {
        headers: ["Operator (AFB II)", "Was verlangt dieser Operator in der Prüfung?", "Goldene Formel für volle Punktzahl", "Formulierungshilfen"],
        rows: [
          ["Erklären", "Einen Sachverhalt durch Ursachen, Gründe und Gesetzmäßigkeiten verständlich machen", "Was ist es? + Warum/Wodurch entsteht es? (Ursache → Wirkung)", "Dies lässt sich dadurch erklären, dass ... / Die Ursache hierfür liegt in ..."],
          ["Erläutern", "Wie „Erklären“, ABER zusätzlich durch konkrete Beispiele, Textbelege oder Praxisfälle veranschaulichen!", "Erklärung + konkretes Beispiel / Textbeleg („So zeigt sich z. B. ...“)", "Unter ... versteht man ... Dies wird besonders am Beispiel von ... deutlich (vgl. Z. ...)."],
          ["Vergleichen", "Gemeinsamkeiten UND Unterschiede anhand klarer Kriterien gegenüberstellen", "Nicht erst A, dann B einzeln aufzählen, sondern nach Kriterien verknüpfen!", "Während bei A ... im Vordergrund steht, zeichnet sich B durch ... aus. Beiden gemeinsam ist ..."]
        ]
      }
    },
    {
      id: "op-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Offizielle Prüfungsoperatoren der 2BFS-Abschlussprüfung (IBBW) & Zitiertechnik",
      rule: "In der Abschlussprüfung der zweijährigen Berufsfachschule (2BFS) und im BG legen die offiziellen Operatoren des Kultusministeriums (IBBW) genau fest, welche Denkleistung in den Anforderungsbereichen I, II und III erwartet wird. Jede Textaussage in einer Interpretation oder Zusammenfassung muss zudem korrekt am Text (mit Zeilen- bzw. Versangabe) belegt werden.",
      probe: "Zitier- und Beleg-Regel:\n• Direktes Zitat: Wörtliche Übernahme in Anführungszeichen mit Zeilen- oder Versangabe, z. B. Ben fühlt sich „wie eine verdammte Braut“ (Z. 10).\n• Indirektes Zitat (Sinngemäße Wiedergabe): Eigene Worte im Konjunktiv I mit vgl.-Angabe, z. B. Laut der Studie denke jedes siebte Kind über einen Eingriff nach (vgl. Z. 15).",
      table: {
        headers: ["Operator (IBBW)", "Anforderungsbereich", "Offizielle Definition & Erwartung in der Prüfung", "Formulierungshilfe"],
        rows: [
          ["nutzen", "AFB I", "Informationen aus unterschiedlichen Quellen, Materialien oder Texten zielgerichtet für die eigene Argumentation verwenden", "Wie aus der Statistik des Umweltbundesamtes (Material 3) hervorgeht, ..."],
          ["zusammenfassen", "AFB I, II", "Inhalt oder Hauptaussagen komprimiert, sachlich, im Präsens und in eigenen Worten (bei Sachtexten im Konjunktiv I) wiedergeben", "Die Autorin legt zunächst dar, dass ... Darüber hinaus verweist sie darauf, dass ..."],
          ["sich auseinandersetzen mit", "AFB II, III", "Eine Aussage oder Problemstellung argumentativ und urteilend abwägen", "Gegen die Annahme, dass ..., spricht jedoch die Tatsache, dass ..."],
          ["beurteilen", "AFB II, III", "Einen Sachverhalt, eine Aussage oder eine Figur auf Basis von Kriterien bzw. begründeten Wertmaßstäben einschätzen", "Beurteilt man dieses Verhalten unter dem Aspekt des Gesundheitsschutzes, so zeigt sich ..."],
          ["interpretieren", "AFB I, II, III", "Auf Grundlage einer Analyse Sinnzusammenhänge erschließen und durch das Zusammenspiel von Inhalt, Form und Sprache zu einer Gesamtdeutung gelangen", "Durch den Kontrast zwischen „Glückspilz“ und „Krüppel“ (Z. 57) wird Bens innere Zerrissenheit deutlich."],
          ["entwickeln", "AFB III", "Wissen, Analyseergebnisse und eigene Ideen zusammenführen und zu einem eigenständigen Konzept oder Text (Gestaltendes Interpretieren) gelangen", "Beim Verfassen des Tagebucheintrags / Dialogs wird die Gefühlslage der Figur durch ... gestaltet."],
          ["verfassen", "AFB I, II, III", "Auf Grundlage von Materialien oder Texten wesentliche Aspekte in informierender oder argumentierender Form adressatenbezogen und zielorientiert darlegen", "Zusammenfassend lässt sich der Standpunkt vertreten, dass ..."]
        ]
      }
    },
    {
      id: "op-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Anforderungsbereich III (Reflexion & Problemlösung): „Beurteilen“, „Bewerten“, „Stellung nehmen“ & „Erörtern“",
      rule: "Im Anforderungsbereich III (Abitur & Abschlussprüfung) musst du ein eigenständiges, kriteriengeleitetes Urteil fällen. Wichtig für Fachklausuren (Pädagogik/Psychologie, Gesundheit, Ernährungslehre) und Deutsch ist die feine Unterscheidung zwischen „Beurteilen“ (Sachurteil anhand fachlicher Kriterien) und „Bewerten / Stellung nehmen“ (Werturteil unter Einbezug eigener ethischer/gesellschaftlicher Maßstäbe) sowie „Erörtern“ (dialektisches Abwägen von Pro und Contra mit begründetem Fazit).",
      probe: "Der AFB-III-Vierklang für volle Punktzahl:\n1. Maßstab / Kriterium transparent machen (Woran messe ich das? z. B. Wirksamkeit, Umsetzbarkeit, ethische Vertretbarkeit, Patientenwohl)\n2. Argumente & Gegenargumente abwägen\n3. Auf Fachwissen / Textmaterial beziehen\n4. Eindeutiges, differenziertes Gesamturteil formulieren.",
      table: {
        headers: ["Operator (AFB III)", "Spezifische Anforderung", "Formulierungshilfen für Abitur & Fachprüfung"],
        rows: [
          ["Beurteilen", "Kriteriengeleitetes Sachurteil ohne persönliche Gefühlsäußerung (Fokus: Fachkriterien wie Effizienz, Validität, Gesundheitsschutz)", "Gemessen am Kriterium der Nachhaltigkeit erweist sich das Konzept als tragfähig, da ... / Aus ernährungsphysiologischer Sicht ist kritisch anzumerken, dass ..."],
          ["Bewerten / Stellung nehmen", "Begründetes Werturteil unter Offenlegung eigener normativer/ethischer Wertmaßstäbe", "Aus ethischer Perspektive ist dieser Ansatz positiv zu bewerten, sofern die Selbstbestimmung (Autonomie) der Betroffenen gewahrt bleibt."],
          ["Erörtern / Diskutieren", "Ein Problem vielschichtig (Pro & Contra) durchdenken und zu einem abgewogenen Schlussurteil führen", "Wägt man die genannten Argumente gegeneinander ab, so zeigt sich, dass ... zwar kurzfristig ..., langfristig jedoch ..."]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "op-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "pflege",
      type: "choice_task",
      title: "Operatoren im AFB I richtig unterscheiden („Nennen“ vs. „Beschreiben“)",
      prompt: "In einer Klassenarbeit lautet die Aufgabe: „Beschreiben Sie den Ablauf einer hygienischen Händedesinfektion.“ Welche Schülerantwort erfüllt den Operator **„Beschreiben“** richtig?",
      hint: "„Nennen“ = Stichworte aufzählen. „Beschreiben“ = zusammenhängend in ganzen Sätzen und in der richtigen Reihenfolge darstellen!",
      options: [
        "Zuerst gibt man ausreichend Desinfektionsmittel in die trockenen hohlen Hände. Danach verreibt man das Mittel 30 Sekunden lang gründlich über Handflächen, Handrücken, Fingerzwischenräume, Daumen und Fingerkuppen, bis die Hände vollständig trocken sind.",
        "Desinfektionsmittel, 30 Sekunden, Daumen, Fingerzwischenräume.",
        "Ich finde Händedesinfektion super wichtig, weil sonst überall Bakterien sind und man krank wird.",
        "Man muss halt die Hände sauber machen, weil der Chef das so will."
      ],
      answer: "Zuerst gibt man ausreichend Desinfektionsmittel in die trockenen hohlen Hände. Danach verreibt man das Mittel 30 Sekunden lang gründlich über Handflächen, Handrücken, Fingerzwischenräume, Daumen und Fingerkuppen, bis die Hände vollständig trocken sind.",
      explanation: "Der Operator „Beschreiben“ verlangt eine geordnete, sachliche Darstellung in vollständigen Sätzen (im Präsens). Reine Stichworte würden nur den Operator „Nennen“ erfüllen; persönliche Meinungen („Ich finde...“) gehören in eine Stellungnahme."
    },
    {
      id: "op-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "pflege",
      type: "choice_task",
      title: "Was verlangt der Operator „Erläutern“ (AFB II)?",
      prompt: "In der Prüfung steht: „Erläutern Sie, warum Ballaststoffe für die Verdauung wichtig sind.“ Was muss deine Antwort zwingend enthalten, damit du beim Operator **„Erläutern“** die volle Punktzahl erhältst?",
      hint: "Erinnere dich an die Goldene Formel für „Erläutern“: Erklärung (Ursache/Wirkung) + konkretes Beispiel!",
      options: [
        "Eine sachliche Erklärung der Wirkungsweise (z. B. Quellvermögen, Anregung der Darmbewegung) UND ein konkretes Beispiel (z. B. Vollkorngetreide oder Hülsenfrüchte, die lange sättigen und Verstopfung vorbeugen).",
        "Nur drei Stichwörter: Vollkornbrot, Haferflocken, Äpfel.",
        "Nur ein einziges Wort: „Gesundheitsförderung“.",
        "Eine freie Erzählung über mein Lieblingsessen am Wochenende."
      ],
      answer: "Eine sachliche Erklärung der Wirkungsweise (z. B. Quellvermögen, Anregung der Darmbewegung) UND ein konkretes Beispiel (z. B. Vollkorngetreide oder Hülsenfrüchte, die lange sättigen und Verstopfung vorbeugen).",
      explanation: "„Erläutern“ (AFB II) bedeutet: Einen Sachverhalt fachlich erklären UND ihn durch ein konkretes Beispiel oder einen Beleg veranschaulichen."
    },
    {
      id: "op-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "alltag",
      type: "choice_task",
      title: "Korrekt zitieren und analysieren in der Sachtextanalyse",
      prompt: "Im Sachtext von Dr. M. Weber steht in Zeile 18: „Sprachförderung ist das Fundament jeder beruflichen Integration.“\nWelcher Satz bindet dieses Zitat **grammatisch, formal und analytisch** vollkommen korrekt in eine Sachtextanalyse ein?",
      hint: "Achte auf 1. Anführungszeichen + Zeilenangabe (bzw. „vgl.“ + Konjunktiv I bei indirektem Zitat) und 2. die Deutung des sprachlichen Bildes (Metapher „Fundament“).",
      options: [
        "Mit der Metapher der Sprachförderung als „Fundament jeder beruflichen Integration“ (Z. 18) verdeutlicht Weber eindringlich, dass sprachliche Kompetenzen die unverzichtbare Basis für den Erfolg im Arbeitsleben bilden.",
        "In Zeile 18 steht „Sprachförderung ist das Fundament jeder beruflichen Integration.“ Das ist eine Metapher.",
        "Weber sagt, dass Sprachförderung ist das Fundament jeder beruflichen Integration (vgl. „Z. 18“).",
        "Laut Weber wäre Sprachförderung „das Fundament“ ohne Zeile."
      ],
      answer: "Mit der Metapher der Sprachförderung als „Fundament jeder beruflichen Integration“ (Z. 18) verdeutlicht Weber eindringlich, dass sprachliche Kompetenzen die unverzichtbare Basis für den Erfolg im Arbeitsleben bilden.",
      explanation: "Das Zitat ist syntaktisch fließend in den eigenen Satz integriert, mit korrekten Anführungszeichen und Zeilenangabe (Z. 18) versehen und direkt mit dem Dreischritt (Stilmittel „Metapher“ → Beleg → Funktion/Wirkung) verknüpft."
    },
    {
      id: "op-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "pflege",
      type: "token_classify",
      title: "Operatoren den drei Anforderungsbereichen (AFB I, II, III) zuordnen",
      prompt: "Ordne die folgenden Prüfungsoperatoren dem richtigen Anforderungsbereich (AFB I, AFB II oder AFB III) und ihrer Kernanforderung zu.",
      sentence: "Prüfungsoperatoren im Beruflichen Gymnasium (Deutsch, Pädagogik/Psychologie, Gesundheit & Ernährung):",
      hint: "AFB I = Wiedergeben/Darstellen. AFB II = Erklären/Analysieren/Anwenden. AFB III = Abwägen/Urteilen/Gestalten.",
      tokens: [
        { word: "Zusammenfassen / Darstellen", options: ["AFB I (Reproduktion: Kernaussagen strukturiert wiedergeben)", "AFB II (Transfer & Analyse)", "AFB III (Reflexion & Urteil)"], answer: "AFB I (Reproduktion: Kernaussagen strukturiert wiedergeben)" },
        { word: "Analysieren / Erläutern / Vergleichen", options: ["AFB II (Reorganisation & Transfer: Zusammenhänge erklären, mit Belegen untersuchen)", "AFB I (Reproduktion)", "AFB III (Reflexion & Urteil)"], answer: "AFB II (Reorganisation & Transfer: Zusammenhänge erklären, mit Belegen untersuchen)" },
        { word: "Erörtern / Beurteilen / Stellung nehmen", options: ["AFB III (Reflexion & Problemlösung: Kriteriengeleitet abwägen und ein begründetes Urteil fällen)", "AFB I (Reproduktion)", "AFB II (Reorganisation)"], answer: "AFB III (Reflexion & Problemlösung: Kriteriengeleitet abwägen und ein begründetes Urteil fällen)" }
      ],
      explanation: "AFB I umfasst das strukturierte Wiedergeben (Nennen, Beschreiben, Zusammenfassen). AFB II verlangt das eigenständige Erklären, Veranschaulichen und Untersuchen (Erläutern, Analysieren, Vergleichen). AFB III fordert das kriteriengeleitete Abwägen und Urteilen (Erörtern, Beurteilen, Bewerten, Stellung nehmen)."
    }
  ]
};
