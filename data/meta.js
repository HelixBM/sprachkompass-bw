/* ==========================================================================
   SprachKompass BW – Metadaten, Niveaustufen, Bildungsgänge & Modulkatalog
   Mathilde-Weber-Schule Tübingen
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};

window.SK_DATA.meta = {
  appTitle: "SprachKompass",
  appSubtitle: "Deutsch & Durchgängige Sprachbildung • Mathilde-Weber-Schule",

  levels: {
    "1": {
      id: 1,
      short: "Stufe 1: Basis",
      name: "Stufe 1 – Basis",
      description: "Grundlegende Wortarten, einfache Hauptsätze, sicherer Grundwortschatz und klare Satzstrukturen.",
      recommendedTracks: ["VABO", "AVDual"],
      badgeClass: "badge-level-1"
    },
    "2": {
      id: 2,
      short: "Stufe 2: Aufbau",
      name: "Stufe 2 – Aufbau",
      description: "Satzglieder mit Proben bestimmen, Zeitformen und Kasus sicher anwenden, Nebensätze, Berichte, Bewerbung und Stellungnahme.",
      recommendedTracks: ["VABO", "AVDual", "2BFS"],
      badgeClass: "badge-level-2"
    },
    "3": {
      id: 3,
      short: "Stufe 3: Vertiefung",
      name: "Stufe 3 – Vertiefung",
      description: "Komplexe Satzgefüge, Konjunktiv I/II, Passiv, Wortbildung verstehen, Sachtextanalyse, Textbeschreibung und Erörterung.",
      recommendedTracks: ["2BFS", "BG"],
      badgeClass: "badge-level-3"
    },
    "4": {
      id: 4,
      short: "Stufe 4: Experte",
      name: "Stufe 4 – Experte",
      description: "Feinanalyse im topologischen Feldermodell, Nominal- vs. Verbalstil, Passiversatzformen, Operatoren AFB III, Interpretation und Materialgestütztes Schreiben.",
      recommendedTracks: ["BG"],
      badgeClass: "badge-level-4"
    }
  },

  tracks: {
    "all": {
      id: "all",
      label: "Alle Bildungsgänge",
      fullName: "Gesamtübersicht (Stufe 1–4)",
      defaultLevels: [1, 2, 3, 4],
      examInfo: "Allgemeinbildender Deutschunterricht von den Grundlagen bis zum Abitur."
    },
    "VABO": {
      id: "VABO",
      label: "VABO",
      fullName: "Vorqualifizierungsjahr Arbeit/Beruf (VABO)",
      defaultLevels: [1, 2],
      examInfo: "Sprachstandserhebung (A2/B1): Alltagstexte, Formulare, formelle Nachrichten/E-Mails, Vorgangsbeschreibung, Lebenslauf."
    },
    "AVDual": {
      id: "AVDual",
      label: "AVDual",
      fullName: "Ausbildungsvorbereitung Dual (AVDual – Hauptschulabschluss)",
      defaultLevels: [1, 2],
      examInfo: "Hauptschulabschlussprüfung BW: Sachtextverständnis, Bewerbungsanschreiben, sachlicher Bericht, begründete Stellungnahme, Pflichtlektüre."
    },
    "2BFS": {
      id: "2BFS",
      label: "2BFS",
      fullName: "Zweijährige Berufsfachschule (Schwerpunkte Pflege / Hauswirtschaft – Fachschulreife)",
      defaultLevels: [2, 3],
      examInfo: "Abschlussprüfung Deutsch (180 Min., Wahl 1 aus 4 Aufgaben): Typ I Materialgestützte Stellungnahme, Typ II Stellungnahme auf Grundlage eines Sachtextes, Typ III Textinterpretation (Prosa/Lyrik), Typ IV Gestaltendes Interpretieren."
    },
    "BG": {
      id: "BG",
      label: "BG (EG / BTG / SG)",
      fullName: "Berufliches Gymnasium (Ernährungswissenschaftliches EG, Biotechnologisches BTG, Sozialwissenschaftliches SG)",
      defaultLevels: [3, 4],
      examInfo: "Abitur BW (Wahl aus den offiziellen Aufgabenarten): 1. Interpretation im Kontext (Drama/Roman & Werkvergleich), 2. Interpretation Kurzprosa (Kurzgeschichte/Parabel), 3. Gedichtinterpretation & Gedichtvergleich, 4. Erörterung literarischer Texte, 5. Analyse & Erörterung pragmatischer Texte, 6. Materialgestütztes argumentierendes Schreiben, 7. Materialgestütztes informierendes Schreiben, 8. Dossiergestützter Essay."
    }
  },

  pillars: [
    {
      id: "uebersicht",
      title: "Start",
      modules: [
        {
          id: "dashboard",
          code: "00",
          title: "Übersicht",
          kicker: "Startseite",
          shortDesc: "Themenauswahl und persönlicher Lernstand."
        }
      ]
    },
    {
      id: "grammatik",
      title: "Grammatik & Satzbau",
      modules: [
        {
          id: "wortarten",
          code: "A1",
          title: "Wortarten",
          kicker: "Grammatik",
          shortDesc: "Die 10 Wortarten mit Proben erkennen, flektierbare und unflektierbare Wörter, Präpositionen und Substantivierungen."
        },
        {
          id: "satzglieder",
          code: "A2",
          title: "Satzglieder",
          kicker: "Grammatik",
          shortDesc: "Subjekt, Prädikat, Objekte, Adverbiale und Attribute mit Umstell-, Frage-, Ersatz- und Weglassprobe bestimmen."
        },
        {
          id: "flexionen",
          code: "A3",
          title: "Flexionen",
          kicker: "Grammatik",
          shortDesc: "Deklination (4 Fälle) und Konjugation (Zeitformen, Konjunktiv I/II für indirekte Rede, Aktiv und Passiv)."
        },
        {
          id: "feldermodell",
          code: "A4",
          title: "Topologisches Feldermodell",
          kicker: "Satzarchitektur",
          shortDesc: "Vorfeld, Linke Satzklammer, Mittelfeld, Rechte Satzklammer und Nachfeld verstehen und anwenden."
        },
        {
          id: "satzbau",
          code: "A5",
          title: "Satzbau & Komma",
          kicker: "Syntax",
          shortDesc: "Hauptsatz, Satzreihe (Parataxe), Satzgefüge (Hypotaxe), Nebensatzarten und systematische Kommasetzung."
        }
      ]
    },
    {
      id: "sprachbildung",
      title: "Sprachbildung & Stil",
      modules: [
        {
          id: "wortbildung",
          code: "B1",
          title: "Prä- & Suffixe",
          kicker: "Wortbildung",
          shortDesc: "Vor- und Nachsilben nutzen, um Fremdwörter, Fachbegriffe und Bildungssprache sicher zu entschlüsseln."
        },
        {
          id: "bildungssprache",
          code: "B2",
          title: "Bildungssprache",
          kicker: "Stil & Register",
          shortDesc: "Vom Alltagsdeutsch zum Sachtext: Nominal- und Verbalstil, Passiversatzformen und Funktionsverbgefüge."
        },
        {
          id: "konnektoren",
          code: "B3",
          title: "Konnektoren",
          kicker: "Satzverknüpfung",
          shortDesc: "Sätze logisch verbinden (kausal, konzessiv, final, konsekutiv, adversativ) und Wortstellung beachten."
        },
        {
          id: "operatoren",
          code: "B4",
          title: "Operatoren & Lesen",
          kicker: "Methodik",
          shortDesc: "Operatoren (Nennen, Beschreiben, Erläutern, Beurteilen, Erörtern), 5-Schritt-Lesemethode und Zitiertechnik."
        }
      ]
    },
    {
      id: "aufsatz",
      title: "Schreiben & Prüfung",
      modules: [
        {
          id: "aufsatztrainer",
          code: "C1",
          title: "Aufsatztrainer",
          kicker: "Textarten & Checklisten",
          shortDesc: "Grundregeln, Baupläne, Stil-Gegenüberstellungen und Checklisten für alle relevanten Aufsatzarten."
        }
      ]
    }
  ]
};
