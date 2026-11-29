/* ==========================================================================
   SprachKompass BW – Metadaten, Niveaustufen, Bildungsgänge & Modulkatalog
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};

window.SK_DATA.meta = {
  appTitle: "SprachKompass BW",
  appSubtitle: "Durchgängige Sprachbildung, Grammatik & Aufsatztrainer für berufliche Schulen",

  levels: {
    "1": {
      id: 1,
      short: "Stufe 1: Basis",
      name: "Stufe 1 – Basis (Fundament & Orientierung)",
      description: "Grundlegende Wortarten, einfache Hauptsätze, Kernwortschatz aus Alltag und Berufsorientierung, klare Erklärungen mit vielen Beispielen.",
      recommendedTracks: ["VABO", "AVDual"],
      badgeClass: "badge-level-1"
    },
    "2": {
      id: 2,
      short: "Stufe 2: Aufbau",
      name: "Stufe 2 – Aufbau (Sicherheit in Alltag & Beruf)",
      description: "Satzglieder sicher bestimmen, Zeitformen & Kasus im Fachkontext, Nebensätze, Sachberichte, Bewerbung und einfache Stellungnahme.",
      recommendedTracks: ["VABO", "AVDual", "2BFS"],
      badgeClass: "badge-level-2"
    },
    "3": {
      id: 3,
      short: "Stufe 3: Vertiefung",
      name: "Stufe 3 – Vertiefung (Bildungssprache & Mittlere Reife)",
      description: "Komplexe Satzgefüge, Konjunktiv I/II, Passiv, Fachbegriffe entschlüsseln, Sachtextanalyse, Textbeschreibung und Erörterung.",
      recommendedTracks: ["2BFS", "BG"],
      badgeClass: "badge-level-3"
    },
    "4": {
      id: 4,
      short: "Stufe 4: Experte",
      name: "Stufe 4 – Experte (Wissenschaftspropädeutik & Abitur)",
      description: "Feinanalyse im topologischen Feldermodell, Nominal- vs. Verbalstil, Passiversatzformen, Operatoren AFB III, Interpretation & Materialgestütztes Schreiben.",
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
      examInfo: "Alle Niveaustufen von Sprachförderung/DaZ bis zum beruflichen Abitur."
    },
    "VABO": {
      id: "VABO",
      label: "VABO",
      fullName: "Vorqualifizierungsjahr Arbeit/Beruf (Schwerpunkt Deutsch / DaZ)",
      defaultLevels: [1, 2],
      examInfo: "Sprachstandserhebung (A2/B1): Alltagstexte, Formulare, kurze Nachrichten/E-Mails, Vorgangsbeschreibung, Lebenslauf."
    },
    "AVDual": {
      id: "AVDual",
      label: "AVDual / HSA",
      fullName: "Ausbildungsvorbereitung Dual (Hauptschulabschluss BW)",
      defaultLevels: [1, 2],
      examInfo: "HSA-Prüfung BW: Sachtextverständnis, Bewerbungsanschreiben, Sach-/Unfall-/Pflegebericht, einfache begründete Stellungnahme, Pflichtlektüre."
    },
    "2BFS": {
      id: "2BFS",
      label: "2BFS (Mittlere Reife)",
      fullName: "Zweijährige Berufsfachschule (z. B. 2BFP Gesundheit/Pflege, 2BFH Ernährung/Hauswirtschaft)",
      defaultLevels: [2, 3],
      examInfo: "Mittlerer Bildungsabschluss BW: Textbeschreibung (Kurzprosa/Lyrik), Sachtextanalyse mit Erörterung, Aufgaben zur Ganzschrift."
    },
    "BG": {
      id: "BG",
      label: "BG / Abitur (SGG / EG)",
      fullName: "Berufliches Gymnasium (Sozial- & Gesundheitswissenschaftliches / Ernährungswissenschaftliches Gymnasium)",
      defaultLevels: [3, 4],
      examInfo: "Abitur BW: Werkimmanente Interpretation & Werkvergleich, Gedichtinterpretation, Analyse & Erörterung pragmatischer Texte, Materialgestütztes Schreiben."
    }
  },

  contexts: {
    "all": {
      id: "all",
      label: "Alle Fachkontexte (Alltag & Berufsfeld)"
    },
    "alltag": {
      id: "alltag",
      label: "Alltag, Schule & Berufsorientierung",
      badgeClass: "badge-context-alltag",
      shortLabel: "Alltag & Beruf"
    },
    "pflege": {
      id: "pflege",
      label: "Gesundheit, Pflege, Ernährung & Soziales",
      badgeClass: "badge-context-pflege",
      shortLabel: "Gesundheit / Ernährung / Soziales"
    }
  },

  pillars: [
    {
      id: "uebersicht",
      title: "Start & Orientierung",
      modules: [
        {
          id: "dashboard",
          code: "00",
          title: "Übersicht & Lernkompass",
          kicker: "Startseite & Orientierung",
          shortDesc: "Lernstand, Bildungsgang-Kompass (VABO, AVDual, 2BFS, BG) und Schnellzugriff auf alle Module und Lehrer-Werkzeuge."
        }
      ]
    },
    {
      id: "grammatik",
      title: "A. Grammatik & Satzbau",
      modules: [
        {
          id: "wortarten",
          code: "A1",
          title: "Wortarten & Proben",
          kicker: "Grammatik-Modul A1",
          shortDesc: "Die 10 Wortarten sicher erkennen, flektierbare vs. unflektierbare Wörter, Präpositionen mit Kasus und Substantivierungen im Fachtext."
        },
        {
          id: "satzglieder",
          code: "A2",
          title: "Satzglieder & Satzproben",
          kicker: "Grammatik-Modul A2",
          shortDesc: "Subjekt, Prädikat, Objekte, Adverbiale und Attribute mithilfe von Umstell-, Frage-, Ersatz- und Weglassprobe bestimmen."
        },
        {
          id: "flexionen",
          code: "A3",
          title: "Flexionen (Kasus, Tempus, Modus, Passiv)",
          kicker: "Grammatik-Modul A3",
          shortDesc: "Deklination (4 Fälle, Adjektive) und Konjugation (Zeitformen, Konjunktiv I/II für indirekte Rede, Aktiv & Vorgangs-/Zustandspassiv)."
        },
        {
          id: "feldermodell",
          code: "A4",
          title: "Topologisches Feldermodell",
          kicker: "Grammatik-Modul A4",
          shortDesc: "Vorfeld, Linke Satzklammer, Mittelfeld, Rechte Satzklammer & Nachfeld: Die Architektur des deutschen Satzes visuell begreifen und bauen."
        },
        {
          id: "satzbau",
          code: "A5",
          title: "Satzbau, Satzgefüge & Komma",
          kicker: "Grammatik-Modul A5",
          shortDesc: "Hauptsatz, Satzreihe (Parataxe) und Satzgefüge (Hypotaxe), Nebensatzarten (Relativ-, Subjunktor-, Infinitivsätze) und systematische Kommasetzung."
        }
      ]
    },
    {
      id: "sprachbildung",
      title: "B. Durchgängige Sprachbildung",
      modules: [
        {
          id: "wortbildung",
          code: "B1",
          title: "Prä- & Suffixe (Fachbegriffe)",
          kicker: "Sprachbildung-Modul B1",
          shortDesc: "Deutsche und griechisch-lateinische Vor- und Nachsilben entschlüsseln: Fachwortschatz aus Pflege, Medizin, Ernährung, Pädagogik und Bildungssprache."
        },
        {
          id: "bildungssprache",
          code: "B2",
          title: "Alltags- vs. Bildungssprache",
          kicker: "Sprachbildung-Modul B2",
          shortDesc: "Vom mündlichen Alltag zum schriftlichen Fachtext: Nominal- vs. Verbalstil, Passiversatzformen, Funktionsverbgefüge und sachlicher Ausdruck."
        },
        {
          id: "konnektoren",
          code: "B3",
          title: "Konnektoren & Textkohärenz",
          kicker: "Sprachbildung-Modul B3",
          shortDesc: "Gedanken logisch verbinden (kausal, konzessiv, final, konsekutiv, adversativ) – mit Auswirkungen auf Wortstellung und Vorfeld."
        },
        {
          id: "operatoren",
          code: "B4",
          title: "Operatoren & Lesestrategien",
          kicker: "Sprachbildung-Modul B4",
          shortDesc: "Prüfungsoperatoren (Nennen, Beschreiben, Erläutern, Beurteilen, Erörtern) exakt erfüllen, 5-Schritt-Lesemethode und Zitiertechnik."
        }
      ]
    },
    {
      id: "aufsatz",
      title: "C. Aufsatztrainer (BW)",
      modules: [
        {
          id: "aufsatztrainer",
          code: "C1",
          title: "Aufsatztrainer & Prüfungsformate",
          kicker: "Aufsatz-Modul C1",
          shortDesc: "Grundregeln, Baupläne, Prüfungsanforderungen, Stil-Gegenüberstellungen (Schwach vs. Stark) und Checklisten für VABO, AVDual, 2BFS und BG."
        }
      ]
    }
  ]
};
