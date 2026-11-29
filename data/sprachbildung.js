/* ==========================================================================
   SprachKompass – Mathilde-Weber-Schule
   Säule B: Sprachbildung & Stil (Module B1–B4)
   Sprachlich gestuft: Einfache, klare Sprache auf Stufe 1 & 2,
   Prüfungssprache 2BFS auf Stufe 3, Wissenschaftspropädeutik BG auf Stufe 4
   ========================================================================== */

window.SK_DATA = window.SK_DATA || {};
window.SK_DATA.modules = window.SK_DATA.modules || {};

/* --------------------------------------------------------------------------
   MODUL B1: PRÄ- & SUFFIXE (WORTBILDUNG)
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.wortbildung = {
  id: "wortbildung",
  title: "Prä- & Suffixe",
  kicker: "Wortbildung",
  description: "Lange oder schwierige Wörter bestehen oft aus einfachen Teilen: Vorsilbe + Wortstamm + Nachsilbe. Wenn du diese Bausteine kennst, verstehst du neue Wörter sofort.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "wb-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Vorsilben und Nachsilben: Wie aus einem Wort viele neue Wörter werden",
      rule: "Viele deutsche Wörter sind wie ein Baukasten aufgebaut:\n• Vor dem Wortstamm kann eine Vorsilbe (Präfix) stehen. Sie verändert den Sinn des Wortes: z. B. schließen -> auf-schließen, ab-schließen, ver-schließen.\n• Hinter dem Wortstamm kann eine Nachsilbe (Suffix) stehen. Sie macht zum Beispiel aus einem Verb oder Adjektiv ein Nomen (mit festem Artikel!) oder ein neues Adjektiv.",
      workedExample: {
        sentence: "Wie knackt man das Wort „die Unpünktlichkeit“?",
        steps: [
          "Schritt 1 (Vorsilbe abtrennen): „un-“ bedeutet „nicht“ (Gegenteil).",
          "Schritt 2 (Wortstamm erkennen): „pünktlich“ (Adjektiv).",
          "Schritt 3 (Nachsilbe prüfen): „-keit“ macht aus dem Adjektiv ein Nomen mit dem Artikel „die“ -> die Unpünktlichkeit."
        ]
      },
      probe: "Drei Nachsilben-Tricks für Nomen und Adjektive:\n1. Wörter mit der Endung -ung, -heit oder -keit sind IMMER Nomen, werden großgeschrieben und haben immer den Artikel „die“! (die Übung, die Gesundheit, die Pünktlichkeit)\n2. Die Endung -bar am Adjektiv bedeutet „man kann es tun“ (mach-bar = man kann es machen; les-bar = man kann es lesen).\n3. Die Endung -los oder -frei am Adjektiv bedeutet „ohne“ (fehler-los = ohne Fehler; kosten-frei = ohne Kosten).",
      table: {
        headers: ["Baustein", "Silbe", "Was bewirkt sie?", "Beispiele"],
        rows: [
          ["Vorsilbe", "un-", "Macht das Gegenteil (nein / nicht)", "gesund -> un-gesund | pünktlich -> un-pünktlich | klar -> un-klar"],
          ["Vorsilbe", "ent-", "Etwas wegnehmen oder rückgängig machen", "ent-fernen, ent-lasten, ent-sorgen, ent-schuldigen"],
          ["Vorsilbe", "ver-", "Etwas verändert sich (oft auch ein Fehler)", "ver-bessern, ver-ändern, sich ver-schreiben, sich ver-laufen"],
          ["Nachsilbe (Nomen)", "-ung / -heit / -keit", "Macht ein Nomen mit dem Artikel „die“", "erklären -> die Erklärung | krank -> die Krankheit | freundlich -> die Freundlichkeit"],
          ["Nachsilbe (Adjektiv)", "-bar / -los", "-bar = kann man tun | -los = ohne", "ess-bar, lös-bar, erreich-bar | arbeits-los, hilf-los, sprach-los"]
        ]
      }
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "wb-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Zusammengesetzte Wörter knacken & häufige Vorsilben in Sachtexten",
      rule: "Im Deutschen werden oft zwei oder drei Wörter zu einem langen Wort zusammengesetzt (z. B. der Schul-bus-fahrer). Dabei gilt immer:\n• Das LETZTE Wort ist das Grundwort. Es bestimmt den Artikel (der Fahrer -> also auch: der Schulbusfahrer) und sagt, was es im Kern ist.\n• Das ERSTE Wort ist das Bestimmungswort. Es erklärt das Grundwort genauer (Welcher Fahrer? -> der Fahrer vom Schulbus).\nAußerdem begegnen dir in Sachtexten oft vier bekannte Vorsilben aus dem Lateinischen: re- (wieder/zurück), de-/des- (weg/rückgängig), anti- (gegen) und in-/il-/im- (nicht/un-).",
      probe: "Langes Wort? Lies es von hinten nach vorn!\nBeispiel: „die Umweltschutzmaßnahme“ -> Was ist es im Kern? Eine Maßnahme (die Maßnahme) -> wofür? Für den Schutz -> wovon? Von der Umwelt.",
      table: {
        headers: ["Vorsilbe / Nachsilbe", "Einfache Bedeutung", "Bekannte Wörter aus Schule & Alltag", "Erklärung"],
        rows: [
          ["re-", "wieder, zurück", "die Reparatur / das Recycling / reagieren", "wieder ganz machen / Rohstoffe wiederverwenden"],
          ["de- / des-", "weg, rückgängig machen", "die Desinfektion / demotiviert", "Krankheitskeime entfernen / ohne Motivation"],
          ["anti- / kontra-", "gegen", "die Sympathie <-> die Antipathie / der Kontrast", "Abneigung (gegen jemanden) / starker Gegensatz"],
          ["in- / il- / im-", "nicht, un- (Gegenteil)", "in-aktiv, il-legal, im-portieren (<-> ex-portieren)", "nicht aktiv, nicht erlaubt (gegen das Gesetz), einführen"],
          ["-ion / -ation", "Nachsilbe für Nomen (immer: die!)", "die Information, die Diskussion, die Situation", "Alle Nomen auf -ion haben den Artikel „die“"]
        ]
      }
    },

    /* STUFE 3: 2BFS-Niveau (Bildungssprache für Sachtexte) */
    {
      id: "wb-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Bildungssprachliche Vor- und Nachsilben in Prüfungs- und Sachtexten verstehen",
      rule: "In den Sachtexten der 2BFS-Abschlussprüfung und der Oberstufe kommen häufig Fremdwörter vor, die nach festen Gegensatzpaaren aufgebaut sind. Wenn du die Bedeutung von Vorsilben wie prä-/post-, inter-/intra-, hyper-/hypo- und Nachsilben wie -ität, -isierung oder -logie kennst, kannst du unbekannte Begriffe im Textzusammenhang sicher erschließen.",
      probe: "Die wichtigsten Gegensatzpaare der Bildungssprache:\n• prä- (vor / vorher) <-> post- (nach / nachher)\n• inter- (zwischen mehreren) <-> intra- (innerhalb)\n• pro- (für / vorwärts) <-> kontra- / anti- (gegen)\n• über- / hyper- (zu viel / übermäßig) <-> unter- / hypo- (zu wenig)",
      table: {
        headers: ["Baustein", "Bedeutung", "Beispiele aus Sachtexten", "Bedeutung im Kontext"],
        rows: [
          ["prä- <-> post-", "vorher <-> nachher", "die Prävention / präventiv <-> post-modern", "Vorbeugung (bevor ein Schaden entsteht) <-> nach der Moderne"],
          ["inter- <-> trans-", "zwischen <-> hinüber / durch", "inter-national, Inter-aktion <-> Trans-port, trans-parent", "zwischen Nationen / Wechselwirkung zwischen Personen"],
          ["ko- / kon- / kom-", "zusammen, gemeinsam", "die Kooperation, die Kommunikation, der Kompromiss", "Zusammenarbeit, Verständigung, gemeinsame Einigung"],
          ["-ität (Adjektiv -> Nomen)", "Bezeichnet eine Eigenschaft (immer: die!)", "anonym -> die Anonymität | kreativ -> die Kreativität | stabil -> die Stabilität", "Macht aus Adjektiven bildungssprachliche Nomen"],
          ["-isierung (Verb -> Nomen)", "Bezeichnet eine Entwicklung / einen Prozess", "digital -> die Digitalisierung | global -> die Globalisierung", "Der Prozess, bei dem etwas immer digitaler / globaler wird"]
        ]
      }
    },

    /* STUFE 4: BG / Abitur (EG, BTG, SG) */
    {
      id: "wb-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Wissenschaftssprachliche Terminologie im Abitur (EG, BTG, SG) systematisch dekodieren",
      rule: "In wissenschaftspropädeutischen Sachtexten des Beruflichen Gymnasiums (Ernährungswissenschaftliches, Biotechnologisches und Sozialwissenschaftliches Gymnasium) verdichten griechisch-lateinische Präfixe und Suffixe komplexe gesellschaftliche, biologische und psychologische Prozesse.",
      probe: "Dreischritt-Analyse für wissenschaftliche Fachtermini:\n1. Präfix bestimmen (Richtung/Qualität: auto-/hetero-, eu-/dys-, syn-/dia-, sub-/trans-)\n2. Wortstamm identifizieren\n3. Suffix auswerten (-genese = Entstehung; -logie = Wissenschaft; -pathie = Leiden/Empfinden; -phil/-phob = anziehend/abstoßend; -gen = erzeugend).",
      table: {
        headers: ["Wortbildungsmuster", "Bedeutung", "Beispiele (Sozial-, Bio- & Ernährungswissenschaften)", "Präzise Definition"],
        rows: [
          ["auto- <-> hetero-", "selbst / eigen <-> fremd / anders", "Autonomie <-> Heteronomie | autotroph <-> heterotroph", "Selbstbestimmung <-> Fremdbestimmung | sich selbst ernährend <-> auf organische Nahrung angewiesen"],
          ["-genese / -gen", "Entstehung / erzeugend", "Soziogenese / Pathogenese <-> Salutogenese | pathogen", "Entstehung eines Phänomens / einer Krankheit vs. Gesundheitserhaltung"],
          ["-phil <-> -phob", "liebend / anziehend <-> meidend / abstoßend", "hydrophil <-> hydrophob (lipophil)", "wasserliebend (wasserlöslich) <-> wasserabweisend (fettlöslich)"],
          ["syn- / sym- <-> dia-", "zusammen <-> durch / auseinander", "Synthese, Symbiose, Empathie <-> Analyse, Dialog, Diagnose", "Zusammenführung verschiedener Elemente zu einem neuen Ganzen"]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "wb-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "morphology_task",
      title: "Mit Vorsilben und Nachsilben neue Wörter bauen",
      prompt: "Bilde aus dem Wortstamm das gesuchte Wort. Achte auf die Nachsilben -ung, -keit, -bar und -los!",
      hint: "Wörter auf -ung, -heit, -keit sind immer Nomen mit dem Artikel „die“. -bar = man kann es tun. -los = ohne.",
      items: [
        {
          stem: "pünktlich (Adjektiv)",
          task: "Welches Nomen mit Artikel entsteht daraus?",
          options: ["die Pünktlichkeit", "der Pünktlichung", "das Pünktlich"],
          answer: "die Pünktlichkeit"
        },
        {
          stem: "lösen (Verb)",
          task: "Welches Adjektiv bedeutet „man kann die Aufgabe lösen“?",
          options: ["lösbar", "löslos", "Lösung"],
          answer: "lösbar"
        },
        {
          stem: "Fehler (Nomen)",
          task: "Welches Adjektiv bedeutet „ohne Fehler“?",
          options: ["fehlerlos (oder fehlerfrei)", "fehlerbar", "fehlerhaft"],
          answer: "fehlerlos (oder fehlerfrei)"
        }
      ],
      explanation: "Mit -keit wird aus „pünktlich“ das Nomen „die Pünktlichkeit“. Mit -bar entsteht „lösbar“ (kann gelöst werden). Mit -los oder -frei entsteht „fehlerlos / fehlerfrei“ (ohne Fehler)."
    },
    {
      id: "wb-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "morphology_task",
      title: "Zusammengesetzte Wörter und bekannte Vorsilben verstehen",
      prompt: "Bestimme das Grundwort (und den richtigen Artikel) oder die Bedeutung der Vorsilbe.",
      hint: "Bei zusammengesetzten Wörtern bestimmt immer das LETZTE Wort den Artikel! re- = wieder, il-/in- = nicht.",
      items: [
        {
          stem: "Schul + Bus + Haltestelle",
          task: "Welcher Artikel gehört vor das zusammengesetzte Wort „... Schulbushaltestelle“?",
          options: ["die Schulbushaltestelle (weil das letzte Wort „die Haltestelle“ heißt)", "der Schulbushaltestelle (wegen „der Bus“)", "das Schulbushaltestelle"],
          answer: "die Schulbushaltestelle (weil das letzte Wort „die Haltestelle“ heißt)"
        },
        {
          stem: "das Recycling / recyceln (Vorsilbe re-)",
          task: "Was bedeutet „recyceln“ beim Thema Müll und Umwelt?",
          options: ["Abfälle wiederverwerten und Rohstoffe erneut nutzen", "Müll im Wald wegwerfen", "Neue Produkte zum ersten Mal kaufen"],
          answer: "Abfälle wiederverwerten und Rohstoffe erneut nutzen"
        },
        {
          stem: "illegal (Vorsilbe il- + legal)",
          task: "Was bedeutet das Wort „illegal“?",
          options: ["Nicht erlaubt / gegen das Gesetz (Gegenteil von legal)", "Besonders modern", "Vom Gesetz vorgeschrieben"],
          answer: "Nicht erlaubt / gegen das Gesetz (Gegenteil von legal)"
        }
      ],
      explanation: "1. Das letzte Wort („die Haltestelle“) ist das Grundwort und legt den Artikel „die“ fest. 2. „re-“ bedeutet wieder/zurück (Wiederverwertung). 3. „il-“ (wie in-/un-) verneint das Wort „legal“ (gesetzlich erlaubt)."
    },
    {
      id: "wb-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "morphology_task",
      title: "Bildungssprachliche Begriffe in Sachtexten entschlüsseln",
      prompt: "Erschließe die Bedeutung der folgenden Wörter anhand ihrer Vor- und Nachsilben (prä-, inter-, -isierung).",
      hint: "prä- = vor/vorher | inter- = zwischen | -isierung = Entwicklung/Prozess.",
      items: [
        {
          stem: "präventive Maßnahmen (prä-)",
          task: "Was sind „präventive Maßnahmen“ (z. B. beim Umweltschutz oder der Gesundheit)?",
          options: ["Vorbeugende Maßnahmen, die ein Problem verhindern sollen, bevor es entsteht", "Maßnahmen, die erst nach einem Unfall ergriffen werden", "Verbotene Maßnahmen"],
          answer: "Vorbeugende Maßnahmen, die ein Problem verhindern sollen, bevor es entsteht"
        },
        {
          stem: "die Interaktion (inter + aktion)",
          task: "Was beschreibt das Wort „Interaktion“ in einem Sachtext?",
          options: ["Das wechselseitige Handeln und Reagieren zwischen zwei oder mehr Personen", "Das einsame Nachdenken einer einzelnen Person", "Einen technischen Fehler"],
          answer: "Das wechselseitige Handeln und Reagieren zwischen zwei oder mehr Personen"
        },
        {
          stem: "die Digitalisierung (-isierung)",
          task: "Was drückt die Nachsilbe „-isierung“ bei diesem Nomen aus?",
          options: ["Einen fortlaufenden Prozess / eine Entwicklung hin zu digitalen Formen", "Ein einzelnes elektronisches Gerät", "Das Gegenteil von digital"],
          answer: "Einen fortlaufenden Prozess / eine Entwicklung hin zu digitalen Formen"
        }
      ],
      explanation: "„prä-“ bedeutet vorher (vorbeugend). „inter-“ bedeutet zwischen (Wechselwirkung zwischen Menschen). „-isierung“ bezeichnet einen fortschreitenden Entwicklungsprozess."
    },
    {
      id: "wb-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "choice_task",
      title: "Wissenschaftliche Fachterminologie im Abiturkontext präzise verwenden",
      prompt: "Welcher Satz verwendet die wissenschaftlichen Wortbildungsbausteine (*Autonomie/Heteronomie*, *Synthese/Analyse*, *Salutogenese/Pathogenese*) inhaltlich und sprachlich vollkommen korrekt?",
      hint: "auto = selbst, hetero = fremd | syn = zusammen, ana = auflösend/untersuchend | saluto = Gesundheit, patho = Krankheit.",
      options: [
        "Während die Textanalyse ein Werk in seine strukturellen Einzelteile zerlegt, führt die Synthese in der Erörterung These und Antithese zu einem neuen, abgewogenen Gesamturteil zusammen.",
        "Während die Synthese einen Text in kleine Einzelteile zerlegt, bezeichnet Heteronomie die vollkommene Selbstbestimmung des Individuums.",
        "Während Autonomie die Fremdbestimmung durch äußere Zwänge beschreibt, untersucht die Salutogenese ausschließlich die Entstehung von Krankheiten.",
        "Hydrophile Stoffe sind wasserabweisend und lösen sich ausschließlich in Fetten."
      ],
      answer: "Während die Textanalyse ein Werk in seine strukturellen Einzelteile zerlegt, führt die Synthese in der Erörterung These und Antithese zu einem neuen, abgewogenen Gesamturteil zusammen.",
      explanation: "„Analyse“ (Auflösung/Untersuchung der Einzelaspekte) und „Synthese“ (Zusammenführung verschiedener Positionen zu einem höheren Ganzen) bilden im Abitur das methodische Grundpaar."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL B2: BILDUNGSSPRACHE & STIL
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.bildungssprache = {
  id: "bildungssprache",
  title: "Bildungssprache",
  kicker: "Stil & Register",
  description: "Beim Schreiben in der Schule und im Beruf drücken wir uns genauer und sachlicher aus als im Gespräch mit Freunden.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "bs-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Mündlich vs. Schriftlich: Drei einfache Regeln für gute Schultexte",
      rule: "Wenn wir mit Freunden sprechen, benutzen wir oft Wörter wie „halt“, „eben“, „voll“, „krass“ oder „irgendwie“. In einem Aufsatz, einem Bericht oder einer Bewerbung lässt man diese Wörter weg!\nBeachte beim Schreiben drei einfache Regeln:\n1. Schreibe niemals „tun + Verb“ (Nicht: *„Er tut lesen“ -> Sondern: „Er liest“).\n2. Lass Füllwörter wie „halt“, „voll“, „echt“, „irgendwie“ weg.\n3. Ersetze das ungenaue Wort „machen“ durch ein genaues Verb!",
      probe: "Bessere Verben statt „machen“:\n• eine Pause machen -> eine Pause einlegen\n• das Essen machen -> das Essen zubereiten / kochen\n• einen Fehler machen -> einen Fehler begehen\n• ein Praktikum machen -> ein Praktikum absolvieren\n• eine Aufgabe machen -> eine Aufgabe erledigen / lösen",
      styleComparison: {
        weakTitle: "Mündliche Alltagssprache (nicht für Aufsätze)",
        weakText: "„Im Praktikum habe ich voll oft mit den Kunden geredet und halt am Computer Sachen gemacht.“",
        strongTitle: "Gute schriftliche Sprache (für Bericht & Bewerbung)",
        strongText: "„Während meines Praktikums habe ich Kunden freundlich beraten und am Computer Daten eingetragen.“"
      }
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "bs-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Treffende Verben statt „sagen“ und „sein“ – Sachlich formulieren",
      rule: "Wenn du in der Schule einen Text zusammenfasst oder einen Bericht schreibst, solltest du nicht in jedem Satz „Der Autor sagt...“ oder „Da ist / Da war...“ schreiben. Mit treffenden Verben aus demselben Wortfeld zeigst du sofort, was genau gemeint ist.",
      probe: "Das Wortfeld „sagen“ für Textzusammenfassungen und Berichte:\n• wenn jemand etwas erklärt -> erklären, erläutern, beschreiben, berichten\n• wenn jemand etwas Wichtiges hervorhebt -> betonen, unterstreichen, hervorheben\n• wenn jemand Kritik übt -> kritisieren, bemängeln, warnen vor\n• wenn jemand einen Wunsch oder ein Ziel nennt -> fordern, vorschlagen, empfehlen",
      table: {
        headers: ["Ungenau (Alltag)", "Genauer Ausdruck für Schultexte", "Wann passt das Wort?"],
        rows: [
          ["Der Autor sagt, dass...", "Der Autor erklärt / betont / kritisiert, dass...", "Bei der Zusammenfassung eines Sachtextes"],
          ["Im Diagramm sieht man...", "Das Schaubild zeigt / verdeutlicht / belegt, dass...", "Beim Beschreiben einer Statistik oder Grafik"],
          ["Ich finde das gut / schlecht.", "Ich halte diesen Vorschlag für sinnvoll / problematisch, weil...", "In einer begründeten Stellungnahme"],
          ["Sie hat ihm Bescheid gesagt.", "Sie hat ihn sofort informiert / verständigt.", "In einem sachlichen Unfall- oder Praktikumsbericht"]
        ]
      }
    },

    /* STUFE 3: 2BFS-Niveau */
    {
      id: "bs-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Nominalstil vs. Verbalstil & abwechslungsreiche Passiv-Alternativen",
      rule: "In Sachtexten und Stellungnahmen kannst du denselben Gedanken auf zwei Arten ausdrücken:\n1. Verbalstil (mit Verben und Nebensätzen): „Weil der Verpackungsmüll stark zunimmt, müssen neue Lösungen gefunden werden.“\n2. Nominalstil (kompakt mit Nomen und Präpositionen): „Wegen der starken Zunahme des Verpackungsmülls müssen neue Lösungen gefunden werden.“\nAußerdem kannst du statt „kann gelöst werden“ (Passiv) elegante Ersatzformen wie „lässt sich lösen“ oder „ist lösbar“ nutzen.",
      probe: "So wandelst du einen Nebensatz (Verbalstil) in den Nominalstil um:\n• aus dem Bindewort wird eine Präposition: weil -> wegen / aufgrund | obwohl -> trotz | wenn -> bei | bevor -> vor | nachdem -> nach\n• aus dem Verb wird ein Nomen: zunimmt -> die Zunahme | sich verändert -> die Veränderung.",
      table: {
        headers: ["Verbalstil (Nebensatz mit Verb)", "Nominalstil / Passiv-Alternative (kompakt)"],
        rows: [
          ["Weil viele Menschen bequem sind, nutzen sie Einwegbecher.", "Aus Bequemlichkeit nutzen viele Menschen Einwegbecher."],
          ["Obwohl Pfandsysteme angeboten werden, steigt die Müllmenge.", "Trotz des Angebots von Pfandsystemen steigt die Müllmenge."],
          ["Das Müllproblem kann durch Mehrwegbecher verringert werden.", "Das Müllproblem lässt sich durch Mehrwegbecher verringern."],
          ["Die Regeln müssen von allen eingehalten werden.", "Die Regeln sind von allen einzuhalten."]
        ]
      }
    },

    /* STUFE 4: BG / Abitur */
    {
      id: "bs-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Wissenschaftspropädeutischer Stil im Abitur: Funktionsverbgefüge & analytische Distanz",
      rule: "In Abiturklausuren (Sachtextanalyse, literarische Erörterung, materialgestütztes Schreiben) zeigst du sprachliche Reife durch feste Funktionsverbgefüge (z. B. „infrage stellen“, „einen Beitrag leisten“, „in Betracht ziehen“), präzise analytische Verben und den Verzicht auf umgangssprachliche Pauschalurteile („immer, alle, total“).",
      probe: "Stil-Prüfung für Abiturtexte:\n• Schreibe niemals „Der Text sagt / meint...“ (Texte sind keine handelnden Personen) -> „Im Text wird die These vertreten... / Die Verfasserin legt dar...“\n• Ersetze subjektive Gefühlsurteile („Das Argument gefällt mir“) durch kriteriengeleitete Urteile („Das Argument überzeugt durch seine empirische Absicherung“).",
      styleComparison: {
        weakTitle: "Umgangssprachlich-subjektiver Klausurstil",
        weakText: "„Der Text redet darüber, dass Schönheitsoperationen total gefährlich sind und man das für Jugendliche sofort verbieten muss.“",
        strongTitle: "Wissenschaftspropädeutischer Analysestil (BG Abitur)",
        strongText: "„Die Autorin setzt sich kritisch mit den physischen und psychischen Risiken ästhetischer Eingriffe im Jugendalter auseinander, stellt die Wirksamkeit eines pauschalen Verbots jedoch begründet infrage.“"
      }
    }
  ],

  exercises: [
    {
      id: "bs-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "choice_task",
      title: "Mündliche Umgangssprache in gute schriftliche Sprache umwandeln",
      prompt: "Du schreibst eine Bewerbung. Welcher Satz ersetzt die mündliche Formulierung „Ich tue gern im Team was machen und bin halt immer pünktlich“ am besten?",
      hint: "Lass „tue“, „was machen“ und „halt“ weg. Wähle genaue Wörter!",
      options: [
        "Ich arbeite gerne im Team, unterstütze meine Mitschüler und bin stets pünktlich und zuverlässig.",
        "Ich mache voll gerne Sachen mit anderen Leuten und komme eigentlich nie zu spät.",
        "Ich tue gerne im Team mitarbeiten und bin halt jeden Tag pünktlich da.",
        "Mit anderen was zu machen macht mir total Spaß."
      ],
      answer: "Ich arbeite gerne im Team, unterstütze meine Mitschüler und bin stets pünktlich und zuverlässig.",
      explanation: "Der Satz verzichtet auf „tun + Verb“ und Füllwörter wie „halt“ oder „voll“ und nutzt klare, höfliche Standardsprache."
    },
    {
      id: "bs-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "cloze_task",
      title: "Treffende Verben für Bericht, Zusammenfassung und Stellungnahme",
      prompt: "Wähle das passende bildungssprachliche Verb anstelle des ungenauen Alltagswortes in Klammern.",
      hint: "Achte darauf, welches Verb in einer Sachtext-Zusammenfassung oder einem Bericht genau passt.",
      items: [
        {
          textBefore: "1. (statt „Das Diagramm macht klar“): Das Schaubild des Umweltbundesamtes",
          options: ["verdeutlicht (oder zeigt)", "tut zeigen", "macht"],
          answer: "verdeutlicht (oder zeigt)",
          textAfter: ", dass die Menge an Verpackungsmüll gestiegen ist."
        },
        {
          textBefore: "2. (statt „Die Autorin sagt etwas gegen“): In ihrem Artikel",
          options: ["kritisiert", "meckert", "tut sagen"],
          answer: "kritisiert",
          textAfter: "die Journalistin die geringe Akzeptanz von Mehrwegbechern."
        },
        {
          textBefore: "3. (statt „ein Praktikum machen“): Im März habe ich ein zweiwöchiges Praktikum",
          options: ["absolviert", "hingekriegt", "getan"],
          answer: "absolviert",
          textAfter: "."
        }
      ],
      explanation: "„verdeutlichen/zeigen“ (bei Grafiken), „kritisieren“ (bei Sachtexten) und „ein Praktikum absolvieren“ (in der Bewerbung) sind präzise, standardsprachliche Verben."
    },
    {
      id: "bs-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "choice_task",
      title: "Verbalstil in Nominalstil und Passiv-Alternative umformen",
      prompt: "Forme den folgenden Satz in einen kompakten Satz im **Nominalstil mit „sich lassen“** um:\n„Weil sich viele Menschen im Alltag bequem verhalten, kann das Müllproblem nur schwer gelöst werden.“",
      hint: "„Weil sich ... verhalten“ -> „Aufgrund des bequemen Verhaltens...“ | „kann gelöst werden“ -> „lässt sich lösen“.",
      options: [
        "Aufgrund des bequemen Verhaltens vieler Menschen im Alltag lässt sich das Müllproblem nur schwer lösen.",
        "Weil das Verhalten von den Leuten bequem gemacht wird, tut sich das Müllproblem schwer lösen.",
        "Trotz des bequemen Verhaltens vieler Menschen lässt sich das Müllproblem leicht lösen.",
        "Dadurch, dass man bequem ist, wird das Müllproblem schwer gelöst."
      ],
      answer: "Aufgrund des bequemen Verhaltens vieler Menschen im Alltag lässt sich das Müllproblem nur schwer lösen.",
      explanation: "Der Nebensatz mit „weil“ wurde in eine Nomengruppe mit „Aufgrund + Genitiv“ umgewandelt, und „kann gelöst werden“ wurde durch „lässt sich lösen“ ersetzt."
    },
    {
      id: "bs-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "cloze_task",
      title: "Funktionsverbgefüge im Abituraufsatz präzise einsetzen",
      prompt: "Vervollständige die Sätze mit dem jeweils passenden Funktionsverbgefüge.",
      hint: "etwas infrage stellen | einen Beitrag leisten zu | etwas in Betracht ziehen.",
      items: [
        {
          textBefore: "1. Der Verfasser setzt sich mit dem Konsumverhalten auseinander und stellt einseitige Verbote begründet",
          options: ["infrage", "zum Ausdruck", "in Kauf"],
          answer: "infrage",
          textAfter: "."
        },
        {
          textBefore: "2. Laut der Studie würden über die Hälfte der Befragten einen chirurgischen Eingriff",
          options: ["in Betracht ziehen", "zur Anwendung kommen", "Hilfe leisten"],
          answer: "in Betracht ziehen",
          textAfter: "."
        },
        {
          textBefore: "3. Mehrwegsysteme leisten einen wichtigen",
          options: ["Beitrag zur Reduzierung von Verpackungsmüll", "Gebrauch zur Reduzierung von Verpackungsmüll", "Einfluss zur Reduzierung von Verpackungsmüll"],
          answer: "Beitrag zur Reduzierung von Verpackungsmüll",
          textAfter: "."
        }
      ],
      explanation: "Die idiomatisch korrekten Funktionsverbgefüge lauten: „etwas infrage stellen“ (anzweifeln), „etwas in Betracht ziehen“ (erwägen) und „einen Beitrag leisten zu“ (beitragen)."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL B3: KONNEKTOREN (SATZVERKNÜPFUNG)
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.konnektoren = {
  id: "konnektoren",
  title: "Konnektoren",
  kicker: "Satzverknüpfung",
  description: "Bindewörter verbinden einzelne Sätze zu einem flüssigen Text. Sie zeigen, wie zwei Gedanken zusammenhängen, und bestimmen die Stellung des Verbs.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "ko-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Sätze verbinden mit „und, aber, denn“, „deshalb“ und „weil“",
      rule: "Wenn du zwei Sätze mit einem Bindewort verbindest, musst du aufpassen, wo das Verb im zweiten Satz steht! Es gibt drei einfache Muster:\n1. Nach und, oder, aber, denn bleibt der Satz ganz normal: Zuerst kommt die Person (Subjekt), dann das Verb.\n2. Nach deshalb, trotzdem, danach, außerdem kommt SOFORT das Verb!\n3. Nach weil, dass, wenn, obwohl wandert das Verb ganz ans ENDE!",
      workedExample: {
        sentence: "Zwei Sätze verbinden: „Es regnet stark.“ + „Ich nehme einen Schirm mit.“",
        steps: [
          "Weg 1 mit „denn“ (Person + Verb): „Ich nehme einen Schirm mit, denn es [regnet] stark.“",
          "Weg 2 mit „weil“ (Verb ans Ende): „Ich nehme einen Schirm mit, weil es stark [regnet].“",
          "Weg 3 mit „Deshalb“ (Verb sofort danach): „Es regnet stark. Deshalb [nehme] ich einen Schirm mit.“"
        ]
      },
      probe: "Vergleiche denselben Satz mit „denn“, „deshalb“ und „weil“:\n• Mit denn: „Ich bleibe zu Hause, denn ich [bin] krank.“\n• Mit deshalb: „Ich bin krank. Deshalb [bleibe] ich zu Hause.“ (Verb direkt nach deshalb!)\n• Mit weil: „Ich bleibe zu Hause, weil ich krank [bin].“ (Verb ganz am Ende!)",
      table: {
        headers: ["Bindewort-Gruppe", "Wichtige Wörter", "Wo steht das Verb danach?", "Beispiel"],
        rows: [
          ["Gruppe 1 (Position 0)", "und, oder, aber, denn", "Nach dem Subjekt (er/sie/der...)", "Er lernt viel, denn er [hat] morgen einen Test."],
          ["Gruppe 2 (Platz 1 / Vorfeld)", "deshalb, darum, trotzdem, danach, außerdem", "SOFORT hinter dem Bindewort!", "Er hat morgen einen Test. Deshalb [lernt] er heute viel."],
          ["Gruppe 3 (Nebensatz)", "weil, dass, wenn, obwohl, damit", "Ganz am ENDE des Satzes!", "Er lernt heute viel, weil er morgen einen Test [hat]."]
        ]
      }
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "ko-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Das passende Bindewort für Grund, Folge, Ziel und Gegengrund wählen",
      rule: "In Berichten und Stellungnahmen solltest du Sätze nicht immer nur mit „und dann“ oder „weil“ verbinden. Überlege dir zuerst, wie die beiden Gedanken zusammenhängen:\n• Grund (Warum?): weil, da, denn\n• Folge (Was passiert dadurch?): sodass, deshalb, daher\n• Ziel / Zweck (Wozu? Mit welcher Absicht?): damit, um ... zu\n• Gegengrund (Trotz welchen Hindernisses?): obwohl, trotzdem",
      probe: "Der Sinn-Test:\n• „Es regnet stark, [sodass] wir nass werden.“ (= Folge)\n• „Wir nehmen einen Schirm mit, [damit] wir nicht nass werden.“ (= Ziel / Absicht)\n• „Wir gehen spazieren, [obwohl] es stark regnet.“ (= Gegengrund / Widerspruch)",
      table: {
        headers: ["Zusammenhang", "Nebensatz (Verb am Ende)", "Hauptsatz (Verb direkt danach)", "Beispiel"],
        rows: [
          ["Grund (Warum?)", "weil, da", "denn (Pos. 0) / nämlich (in der Mitte)", "Da der Bus Verspätung hatte, kam er zu spät."],
          ["Folge (Was folgt daraus?)", "sodass (so ..., dass)", "deshalb, daher, darum, folglich", "Der Bus hatte Verspätung, sodass er zu spät kam."],
          ["Ziel / Zweck (Wozu?)", "damit / um ... zu", "dazu, dafür", "Er nimmt einen früheren Bus, damit er pünktlich ankommt."],
          ["Gegengrund (Trotzdem)", "obwohl", "trotzdem, dennoch", "Obwohl er früh losging, verpasste er den Anschluss."],
          ["Zeitfolge (Wann?)", "bevor, nachdem, während, sobald", "zuvor, anschließend, währenddessen", "Bevor du den Aufsatz abgibst, prüfst du die Kommas."]
        ]
      }
    },

    /* STUFE 3: 2BFS-Niveau */
    {
      id: "ko-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Abwechslung im Aufsatz: Das 3-Wege-System (Nebensatz – Hauptsatz – Präposition)",
      rule: "In der 2BFS-Abschlussprüfung wirkt deine Stellungnahme oder Interpretation sprachlich viel überzeugender, wenn du beim Verknüpfen von Argumenten zwischen drei Bauformen wechselst:\n1. Nebensatz (mit Subjunktion wie weil, obwohl, während)\n2. Hauptsatz (mit Konjunktionaladverb wie daher, dennoch, hingegen)\n3. Präpositionalgruppe (mit Präposition wie aufgrund, trotz, im Gegensatz zu).",
      probe: "Beispiel für einen Gegengrund auf 3 Wegen:\n• Weg 1 (Nebensatz): „Obwohl Mehrwegbecher praktisch sind, nutzen viele Kunden Einwegbecher.“\n• Weg 2 (Hauptsatz): „Mehrwegbecher sind praktisch; dennoch nutzen viele Kunden Einwegbecher.“\n• Weg 3 (Präposition): „Trotz der praktischen Handhabung von Mehrwegbechern nutzen viele Kunden Einwegbecher.“",
      table: {
        headers: ["Bedeutung", "Weg 1: Nebensatz (Verb am Ende)", "Weg 2: Hauptsatz (Verb folgt direkt)", "Weg 3: Präposition (+ Nomen)"],
        rows: [
          ["Grund (kausal)", "weil / da", "daher / deshalb / folglich (Folge)", "wegen / aufgrund / infolge (+ Genitiv)"],
          ["Gegengrund (konzessiv)", "obwohl / obgleich", "trotzdem / dennoch / gleichwohl", "trotz / ungeachtet (+ Genitiv)"],
          ["Zweck (final)", "damit / um ... zu", "zu diesem Zweck / hierzu", "zur / für (+ Nomen)"],
          ["Bedingung (konditional)", "wenn / falls / sofern", "andernfalls / ansonsten", "bei (+ Dativ) / im Falle (+ Genitiv)"],
          ["Gegensatz (adversativ)", "während / wohingegen", "hingegen / allerdings / demgegenüber", "im Gegensatz zu (+ Dativ)"]
        ]
      }
    },

    /* STUFE 4: BG / Abitur */
    {
      id: "ko-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Mehrteilige Konnektoren & argumentative Textkohärenz im Abitur",
      rule: "Mehrteilige (korrelative) Konnektoren strukturieren komplexe Argumentationsschritte in der Erörterung, im Kommentar und im Essay. Sie schaffen eine klare Erwartungshaltung beim Lesen, indem der erste Teil (z. B. „zwar“, „einerseits“, „nicht nur“, „je“) bereits die logische Ergänzung oder Einschränkung ankündigt.",
      probe: "Überprüfe bei mehrteiligen Konnektoren stets die exakte Paarung und Parallelität:\n• zwar ... (Einräumung), aber / jedoch / dennoch ... (Gewichtung des Hauptarguments)\n• nicht nur ... (Basisaspekt), sondern auch ... (Steigerung)\n• weder ... noch ... (doppelte Verneinung)\n• je + Komparativ (Nebensatz mit Verb am Ende!), desto / umso + Komparativ (Hauptsatz mit Verb direkt nach dem Komparativ!).",
      table: {
        headers: ["Mehrteiliger Konnektor", "Argumentative Funktion", "Mustersatz für das Abitur (BG)"],
        rows: [
          ["zwar ..., jedoch / dennoch", "Einräumung eines Gegenarguments mit sofortiger Entkräftung", "Zwar erfordert die Einführung eines Pfandsystems zunächst logistischen Aufwand, jedoch überwiegt langfristig der ökologische Nutzen."],
          ["einerseits ..., andererseits", "Gegenüberstellung zweier abzuwägender Perspektiven", "Einerseits ermöglichen soziale Medien weltweite Vernetzung, andererseits erhöhen sie bei Jugendlichen den Druck durch unrealistische Schönheitsideale."],
          ["je ..., desto / umso", "Proportionale Abhängigkeit zweier Entwicklungen", "Je unwohler sich ein Kind in seinem sozialen Umfeld fühlt, desto eher entsteht laut der Studie der Wunsch nach einer Schönheitsoperation."],
          ["nicht nur ..., sondern auch", "Verknüpfung und Steigerung zweier Argumente", "Ein solcher Eingriff wirkt sich nicht nur auf den Körper aus, sondern beeinflusst auch die seelische Entwicklung nachhaltig."]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "ko-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "cloze_task",
      title: "Wo steht das Verb nach „denn“, „weil“ und „deshalb“?",
      prompt: "Wähle in jedem Satz die richtige Wortstellung aus.",
      hint: "Nach „denn“ -> Person + Verb. Nach „weil“ -> Verb ganz ans Ende! Nach „Deshalb“ -> sofort das Verb!",
      items: [
        {
          textBefore: "1. Mit „denn“: Tariq lernt heute viel,",
          options: ["denn er schreibt morgen einen Test.", "denn er morgen einen Test schreibt.", "denn schreibt er morgen einen Test."],
          answer: "denn er schreibt morgen einen Test.",
          textAfter: ""
        },
        {
          textBefore: "2. Mit „weil“: Tariq lernt heute viel,",
          options: ["weil er morgen einen Test schreibt.", "weil er schreibt morgen einen Test.", "weil schreibt er morgen einen Test."],
          answer: "weil er morgen einen Test schreibt.",
          textAfter: ""
        },
        {
          textBefore: "3. Mit „Deshalb“: Tariq schreibt morgen einen Test.",
          options: ["Deshalb lernt er heute viel.", "Deshalb er lernt heute viel.", "Deshalb heute viel lernt er."],
          answer: "Deshalb lernt er heute viel.",
          textAfter: ""
        }
      ],
      explanation: "1. Nach „denn“ bleibt die normale Hauptsatz-Reihenfolge („er schreibt“). 2. Nach „weil“ steht das Verb am Ende („einen Test schreibt“). 3. Nach „Deshalb“ folgt sofort das Verb („Deshalb lernt er...“)."
    },
    {
      id: "ko-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "cloze_task",
      title: "Das richtige Bindewort für Ziel, Gegengrund und Folge wählen",
      prompt: "Welches Bindewort (damit, obwohl, sodass) passt zum Sinn des Satzes?",
      hint: "Wozu / Mit welchem Ziel? = damit. Trotz welchen Hindernisses? = obwohl. Mit welcher Folge? = sodass.",
      items: [
        {
          textBefore: "1. (Ziel / Absicht): Sie nimmt ihren eigenen Mehrwegbecher mit,",
          options: ["damit", "obwohl", "sodass"],
          answer: "damit",
          textAfter: "sie keinen unnötigen Plastikmüll verursacht."
        },
        {
          textBefore: "2. (Gegengrund / Widerspruch): Lukas kauft sich heute einen Einwegbecher,",
          options: ["obwohl", "damit", "sodass"],
          answer: "obwohl",
          textAfter: "er eigentlich schon einen Mehrwegbecher zu Hause hat."
        },
        {
          textBefore: "3. (Folge / Wirkung): Plastikmüll zerfällt im Meer in winzige Teile,",
          options: ["sodass", "obwohl", "bevor"],
          answer: "sodass",
          textAfter: "er schließlich auch in unsere Nahrungskette gelangt."
        }
      ],
      explanation: "1. „damit“ drückt ein Ziel / eine Absicht aus. 2. „obwohl“ drückt einen Gegengrund / Widerspruch aus. 3. „sodass“ leitet die Folge ein."
    },
    {
      id: "ko-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "choice_task",
      title: "Das 3-Wege-System: „Obwohl“ in einen Satz mit „Trotz“ umformen",
      prompt: "Gegeben ist der Satz: „Obwohl das Pfandsystem viele Vorteile bietet, fehlt ihm bisher noch die breite Akzeptanz.“\nWelche Umformung mit „Trotz“ ist grammatisch und inhaltlich richtig?",
      hint: "Nach „Trotz“ darf kein Nebensatz mit „dass“ oder Verb am Ende stehen, sondern eine Nomengruppe!",
      options: [
        "Trotz der vielen Vorteile des Pfandsystems fehlt ihm bisher noch die breite Akzeptanz.",
        "Trotz das Pfandsystem viele Vorteile bietet, fehlt ihm bisher noch die breite Akzeptanz.",
        "Wegen der vielen Vorteile des Pfandsystems fehlt ihm bisher noch die breite Akzeptanz.",
        "Das Pfandsystem bietet viele Vorteile, trotzdem ihm bisher noch die breite Akzeptanz fehlt."
      ],
      answer: "Trotz der vielen Vorteile des Pfandsystems fehlt ihm bisher noch die breite Akzeptanz.",
      explanation: "„Trotz“ ist eine Präposition und verlangt eine Nomengruppe im Genitiv („Trotz der vielen Vorteile...“)."
    },
    {
      id: "ko-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "cloze_task",
      title: "Mehrteilige Konnektoren in der Argumentation",
      prompt: "Ergänze die mehrteiligen Konnektoren so, dass ein logisch und syntaktisch einwandfreies Satzgefüge entsteht.",
      hint: "Achte auf die Paare: zwar ... jedoch | nicht nur ... sondern auch | je ... desto.",
      items: [
        {
          textBefore: "1. Ein generelles Verbot ästhetischer Eingriffe klingt",
          options: ["zwar", "weder", "je"],
          answer: "zwar",
          textAfter: "auf den ersten Blick entschlossen, erschwert jedoch im Einzelfall medizinisch begründete Ausnahmen."
        },
        {
          textBefore: "2. Eine Veränderung des Aussehens wirkt sich bei Heranwachsenden",
          options: ["nicht nur", "einerseits", "entweder"],
          answer: "nicht nur",
          textAfter: "auf den Körper aus, sondern greift auch tief in die seelische Entwicklung ein."
        },
        {
          textBefore: "3. Je stärker soziale Medien unrealistische Schönheitsideale verbreiten,",
          options: ["desto größer", "als auch größer", "jedoch größer"],
          answer: "desto größer",
          textAfter: "wird der Leidensdruck vieler Jugendlicher."
        }
      ],
      explanation: "1. „zwar ..., jedoch“ verbindet eine Einräumung mit dem gewichtigeren Gegenargument. 2. „nicht nur ..., sondern auch“ verknüpft zwei Aspekte steigernd. 3. „Je ..., desto + Komparativ“ stellt einen proportionalen Zusammenhang her."
    }
  ]
};

/* --------------------------------------------------------------------------
   MODUL B4: OPERATOREN & LESEN
   -------------------------------------------------------------------------- */
window.SK_DATA.modules.operatoren = {
  id: "operatoren",
  title: "Operatoren & Lesen",
  kicker: "Methodik",
  description: "Arbeitsaufträge in Klassenarbeiten und Prüfungen richtig verstehen und Texte Schritt für Schritt erschließen.",

  theory: [
    /* STUFE 1: Einfache Sprache */
    {
      id: "op-th-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      title: "Aufgaben im Test richtig verstehen: „Nennen“, „Beschreiben“ und „Zusammenfassen“",
      rule: "In jeder Klassenarbeit steht ein Signalwort (ein sogenannter Operator), das dir genau sagt, WIE du deine Antwort schreiben sollst. Die drei wichtigsten Grund-Aufgaben sind:\n• Nennen (oder Angeben): Du zählst die gesuchten Punkte oder Fakten kurz auf – ohne lange Erklärung.\n• Beschreiben: Du schreibst in ganzen Sätzen und in der richtigen Reihenfolge auf, was man auf einem Bild/Diagramm sieht oder wie etwas abläuft.\n• Zusammenfassen: Du schreibst die wichtigsten Aussagen eines Textes kurz und sachlich in deinen eigenen Worten im Präsens auf – ohne deine eigene Meinung!",
      probe: "Darf deine eigene Meinung („Ich finde...“) hinein?\nNein! Bei „Nennen“, „Beschreiben“ und „Zusammenfassen“ bleibst du ganz sachlich. Deine eigene Meinung schreibst du erst, wenn in der Aufgabe steht: „Nehmen Sie Stellung“ oder „Begründen Sie Ihre Meinung“!",
      table: {
        headers: ["Aufgabenwort", "Was musst du tun?", "Gute Satzanfänge"],
        rows: [
          ["Nennen / Angeben", "Fakten oder Beispiele kurz aufzählen", "Im Text werden drei Gründe genannt: 1. ..., 2. ..., 3. ..."],
          ["Beschreiben", "Einen Ablauf, ein Bild oder ein Schaubild geordnet in ganzen Sätzen im Präsens darstellen", "Zuerst wird ... / Auf dem Schaubild erkennt man, dass ..."],
          ["Zusammenfassen", "Das Wichtigste aus einem Text kurz, im Präsens und in eigenen Worten aufschreiben", "In dem Text „...“ von ... geht es um ... / Die Autorin berichtet, dass ..."]
        ]
      }
    },

    /* STUFE 2: Verständliche Schulsprache */
    {
      id: "op-th-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      title: "Texte in 5 Schritten knacken & die Aufgaben „Erklären“, „Erläutern“ und „Vergleichen“",
      rule: "Wenn du in einer Prüfung einen langen Sachtext bekommst, hilft dir die 5-Schritt-Lesemethode:\n1. Überfliegen (Überschrift, Autor, Bilder anschauen: Worum geht es?)\n2. Fragen klären (Prüfungsaufgaben genau lesen und die Aufgabenwörter unterstreichen!)\n3. Gründlich lesen und nur die wichtigsten Schlüsselwörter markieren (nicht ganze Sätze anmalen!)\n4. Den Text in Sinnabschnitte einteilen und am Rand ein Stichwort pro Abschnitt notieren\n5. Die Hauptaussage jedes Abschnitts in eigenen Worten zusammenfassen.",
      probe: "Der wichtige Unterschied zwischen „Erklären“ und „Erläutern“:\n• Erklären = Du schreibst auf, WARUM etwas so ist (Ursache und Wirkung).\n• Erläutern = Du erklärst es UND gibst zusätzlich ein konkretes BEISPIEL oder einen Beleg aus dem Text dazu!",
      table: {
        headers: ["Aufgabenwort (Operator)", "Was wird für die volle Punktzahl verlangt?", "Formulierungshilfen"],
        rows: [
          ["Erklären", "Einen Sachverhalt durch Gründe und Zusammenhänge (Warum? Wodurch?) verständlich machen", "Dies lässt sich damit erklären, dass ... / Der Grund dafür ist, dass ..."],
          ["Erläutern", "Einen Sachverhalt erklären UND an einem konkreten Beispiel oder Textbeleg veranschaulichen", "Unter ... versteht man ... Dies zeigt sich zum Beispiel daran, dass ... (Z. ...)."],
          ["Vergleichen", "Gemeinsamkeiten UND Unterschiede gegenüberstellen", "Sowohl ... als auch ... haben gemeinsam, dass ... Ein deutlicher Unterschied liegt jedoch darin, dass ..."],
          ["Begründen", "Für eine Aussage oder Meinung nachvollziehbare Argumente und Beispiele anführen", "Für diese Ansicht spricht vor allem, dass ..."]
        ]
      }
    },

    /* STUFE 3: 2BFS-Abschlussprüfung (Offizielle IBBW-Operatoren) */
    {
      id: "op-th-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      title: "Offizielle Prüfungsoperatoren der 2BFS-Abschlussprüfung (IBBW) & Zitiertechnik",
      rule: "In der Abschlussprüfung der zweijährigen Berufsfachschule (2BFS) legen die offiziellen Operatoren des Kultusministeriums (IBBW) genau fest, welche Leistung in den vier Aufgabentypen erwartet wird. Jede Beobachtung am Text muss zudem durch ein direktes oder indirektes Zitat mit Zeilen- (Z.) bzw. Versangabe (V.) belegt werden.",
      probe: "Richtig belegen in der 2BFS-Prüfung:\n• Direktes Zitat (wörtlich in Anführungszeichen): Ben fühlt sich „wie eine verdammte Braut“ (Z. 10).\n• Indirektes Zitat (sinngemäß in eigenen Worten + Konjunktiv I + vgl.): Laut der Studie denke jedes siebte Kind über einen Eingriff nach (vgl. Z. 15).",
      table: {
        headers: ["Operator (IBBW)", "Anforderungsbereich", "Offizielle Bedeutung in der 2BFS-Prüfung", "Formulierungshilfe"],
        rows: [
          ["nutzen", "AFB I", "Informationen aus unterschiedlichen Quellen, Materialien oder Texten zielgerichtet für die eigene Stellungnahme verwenden (Typ I)", "Wie aus der Statistik des Umweltbundesamtes (Material 3) hervorgeht, ..."],
          ["zusammenfassen", "AFB I, II", "Inhalt oder Hauptaussagen komprimiert, sachlich, im Präsens und in eigenen Worten (bei Sachtexten im Konjunktiv I) wiedergeben (Typ II & III)", "Die Autorin legt zunächst dar, dass ... Darüber hinaus verweist sie darauf, dass ..."],
          ["sich auseinandersetzen mit", "AFB II, III", "Eine Aussage oder Problemstellung argumentativ und urteilend abwägen (Typ I & II)", "Gegen die Annahme, dass ..., spricht jedoch die Tatsache, dass ..."],
          ["beurteilen", "AFB II, III", "Einen Sachverhalt, eine Aussage oder eine Figur auf Basis von Kriterien bzw. begründeten Wertmaßstäben einschätzen", "Beurteilt man diesen Vorschlag im Hinblick auf die Umsetzbarkeit im Alltag, so zeigt sich ..."],
          ["interpretieren", "AFB I, II, III", "Auf Grundlage einer Analyse Sinnzusammenhänge erschließen und durch das Zusammenspiel von Inhalt, Form und Sprache zu einer Gesamtdeutung gelangen (Typ III)", "Durch den Gegensatz von „Glückspilz“ und „Krüppel“ (Z. 57) wird Bens innere Zerrissenheit deutlich."],
          ["entwickeln", "AFB III", "Wissen, Analyseergebnisse und eigene Ideen zusammenführen und zu einem eigenständigen Text gelangen (Typ IV: Gestaltendes Interpretieren)", "Im folgenden Dialog / Tagebucheintrag wird die Gefühlslage der Figur durch ... zum Ausdruck gebracht."],
          ["verfassen", "AFB I, II, III", "Auf Grundlage von Materialien oder Texten wesentliche Aspekte in informierender oder argumentierender Form zielorientiert darlegen", "Zusammenfassend vertrete ich den Standpunkt, dass ..."]
        ]
      }
    },

    /* STUFE 4: BG / Abitur */
    {
      id: "op-th-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      title: "Anforderungsbereich III im Abitur (BG): „Erörtern“, „Beurteilen“, „Bewerten“ & „Analysieren“",
      rule: "Im Abitur am Beruflichen Gymnasium (EG, BTG, SG) markieren die Operatoren des Anforderungsbereichs II und III die Tiefe der geforderten Reflexion: Während „Analysieren / Untersuchen“ (AFB II) das funktionale Herausarbeiten von Argumentations- und Sprachstrukturen verlangt, fordern „Erörtern“, „Beurteilen“ und „Bewerten / Stellung nehmen“ (AFB III) eine mehrperspektivische Abwägung mit eigenständigem, kriteriengeleitetem Gesamturteil.",
      probe: "Feinunterscheidung im AFB III:\n• Beurteilen = Kriteriengeleitetes Sachurteil anhand fachlicher, logischer oder gesellschaftlicher Maßstäbe (ohne persönliche Bekenntnisse).\n• Bewerten / Stellung nehmen = Begründetes Werturteil unter expliziter Offenlegung eigener ethischer oder normativer Maßstäbe.\n• Erörtern = Dialektische Auseinandersetzung (These – Antithese – Synthese) mit der Tragfähigkeit einer Position.",
      table: {
        headers: ["Abitur-Operator", "AFB", "Erwartete Denkleistung", "Wissenschaftspropädeutische Formulierungshilfe"],
        rows: [
          ["Analysieren / Untersuchen", "AFB II", "Bestimmte Aspekte (Argumentationsgang, Erzähltechnik, Rhetorik) kriteriengeleitet erschließen und in ihrer Funktion deuten", "Der Verfasser untermauert seine These durch ein Autoritätsargument (vgl. Z. ...), dessen appellative Wirkung durch ... verstärkt wird."],
          ["Erörtern", "AFB III", "Eine These oder Problemfrage in ihrer Vielschichtigkeit (Pro & Contra) abwägen und zu einer begründeten Synthese führen", "Wägt man die Reichweite der im Text genannten Argumente gegen strukturelle Einwände ab, so erweist sich eine differenzierte Lösung als notwendig: ..."],
          ["Beurteilen", "AFB III", "Zu einem Sachverhalt unter Offenlegung sachlicher Kriterien ein begründetes Sachurteil formulieren", "Gemessen am Kriterium der langfristigen Nachhaltigkeit greift der Vorschlag zu kurz, da ..."],
          ["Bewerten / Stellung nehmen", "AFB III", "Unter Einbezug persönlicher und ethischer Wertmaßstäbe ein fundiertes Werturteil fällen", "Aus ethischer Perspektive ist dieser Entwicklung kritisch entgegenzutreten, sofern die individuelle Selbstbestimmung beeinträchtigt wird."]
        ]
      }
    }
  ],

  exercises: [
    {
      id: "op-ex-1",
      level: 1,
      tracks: ["VABO", "AVDual"],
      context: "all",
      type: "choice_task",
      title: "Aufgaben im Test unterscheiden: „Nennen“ oder „Beschreiben“?",
      prompt: "In einem Test lautet die Aufgabe: „Beschreiben Sie das Schaubild zum Thema Verpackungsmüll.“ Welche Antwort passt zum Aufgabenwort **„Beschreiben“**?",
      hint: "„Nennen“ = kurze Stichworte. „Beschreiben“ = in ganzen Sätzen genau darstellen, was man im Schaubild sieht (noch ohne eigene Meinung!).",
      options: [
        "Das Schaubild des Umweltbundesamtes zeigt den Verpackungsmüll pro Kopf in Deutschland von 1991 bis 2016 in Kilogramm. Man erkennt, dass die Gesamtmenge von 192,3 kg im Jahr 1991 auf 220,5 kg im Jahr 2016 angestiegen ist.",
        "Glas, Papier, Kunststoffe, 220,5 kg.",
        "Ich finde es total schlimm, dass die Leute so viel Müll machen.",
        "Man sollte Plastik sofort verbieten."
      ],
      answer: "Das Schaubild des Umweltbundesamtes zeigt den Verpackungsmüll pro Kopf in Deutschland von 1991 bis 2016 in Kilogramm. Man erkennt, dass die Gesamtmenge von 192,3 kg im Jahr 1991 auf 220,5 kg im Jahr 2016 angestiegen ist.",
      explanation: "„Beschreiben“ verlangt vollständige, sachliche Sätze im Präsens darüber, was das Schaubild zeigt. Bloße Stichworte reichen nur bei „Nennen“; die eigene Meinung gehört erst in die Stellungnahme."
    },
    {
      id: "op-ex-2",
      level: 2,
      tracks: ["VABO", "AVDual", "2BFS"],
      context: "all",
      type: "choice_task",
      title: "Was verlangt das Aufgabenwort „Erläutern“?",
      prompt: "In einer Klassenarbeit steht: „Erläutern Sie, warum viele Kunden trotz Pfandsystemen weiterhin Einwegbecher nutzen.“ Was muss deine Antwort enthalten?",
      hint: "Erinnere dich an die Formel für „Erläutern“: Erklärung (Warum?) + konkretes Beispiel!",
      options: [
        "Eine sachliche Erklärung der Gründe (z. B. Bequemlichkeit oder Vergesslichkeit im Alltag) UND ein konkretes Beispiel (z. B. dass jemand den geliehenen Mehrwegbecher zu Hause vergisst und unterwegs doch wieder zum Einwegbecher greift).",
        "Nur ein einziges Wort: „Bequemlichkeit“.",
        "Nur die Überschrift des Textes abschreiben.",
        "Eine Geschichte über mein Lieblingscafé erzählen."
      ],
      answer: "Eine sachliche Erklärung der Gründe (z. B. Bequemlichkeit oder Vergesslichkeit im Alltag) UND ein konkretes Beispiel (z. B. dass jemand den geliehenen Mehrwegbecher zu Hause vergisst und unterwegs doch wieder zum Einwegbecher greift).",
      explanation: "Bei „Erläutern“ musst du den Zusammenhang immer erklären UND durch ein passendes Beispiel oder einen Textbeleg veranschaulichen."
    },
    {
      id: "op-ex-3",
      level: 3,
      tracks: ["2BFS", "BG"],
      context: "all",
      type: "choice_task",
      title: "Zitieren und funktional deuten in der 2BFS-Prüfung (Operator „Interpretieren“)",
      prompt: "In der Kurzgeschichte „Chuck Norris und all seine Freunde“ (2BFS-Musterprüfung) bezeichnet sich der im Rollstuhl sitzende Ben in Zeile 57 erst als „Glückspilz“ und im selben Satz als „Krüppel“.\nWelcher Satz bindet dieses Zitat für eine **Interpretation** formal und inhaltlich richtig ein?",
      hint: "Achte auf 1. Anführungszeichen + Zeilenangabe (Z. 57) und 2. die Erklärung, was dieser Gegensatz über Bens Gefühle verrät!",
      options: [
        "Bens innere Zerrissenheit zeigt sich deutlich im scharfen Gegensatz der Begriffe „Glückspilz“ und „Krüppel“ (Z. 57): Während er sich einerseits über Rainbows Zusage freut, fürchtet er andererseits, wegen seiner Behinderung nicht als vollwertiger Jugendlicher wahrgenommen zu werden.",
        "In Zeile 57 stehen die Wörter „Glückspilz“ und „Krüppel“. Das ist ein Gegensatz.",
        "Ben sagt, dass er ein Glückspilz und ein Krüppel ist ohne Zeilenangabe.",
        "Ich finde es traurig, dass Ben sich in Zeile 57 so nennt."
      ],
      answer: "Bens innere Zerrissenheit zeigt sich deutlich im scharfen Gegensatz der Begriffe „Glückspilz“ und „Krüppel“ (Z. 57): Während er sich einerseits über Rainbows Zusage freut, fürchtet er andererseits, wegen seiner Behinderung nicht als vollwertiger Jugendlicher wahrgenommen zu werden.",
      explanation: "In der Interpretation (2BFS Aufgabentyp III) wird das sprachliche Mittel (Wortgegensatz) mit Zitat und Zeilenangabe (Z. 57) belegt und sofort funktional für die Charakterisierung der Hauptfigur gedeutet."
    },
    {
      id: "op-ex-4",
      level: 4,
      tracks: ["BG"],
      context: "all",
      type: "token_classify",
      title: "Operatoren den drei Anforderungsbereichen (AFB I, II, III) zuordnen",
      prompt: "Ordne die Prüfungsoperatoren dem richtigen Anforderungsbereich und ihrer jeweiligen Kernanforderung zu.",
      sentence: "Anforderungsbereiche in den Abschlussprüfungen (2BFS & BG Abitur):",
      hint: "AFB I = Informationen gezielt entnehmen/wiedergeben. AFB II = Erklären, analysieren, in Zusammenhänge einordnen. AFB III = Abwägen, urteilen, eigenständig gestalten.",
      tokens: [
        { word: "nutzen / angeben / beschreiben", options: ["AFB I (Informationen aus Texten oder Materialien zielgerichtet entnehmen und sachlich wiedergeben)", "AFB II (Analyse & Transfer)", "AFB III (Reflexion, Urteil & Gestaltung)"], answer: "AFB I (Informationen aus Texten oder Materialien zielgerichtet entnehmen und sachlich wiedergeben)" },
        { word: "analysieren / erläutern / vergleichen", options: ["AFB II (Sachverhalte und Sprachstrukturen kriteriengeleitet untersuchen, erklären und veranschaulichen)", "AFB I (Reine Wiedergabe)", "AFB III (Eigenständige Wertung)"], answer: "AFB II (Sachverhalte und Sprachstrukturen kriteriengeleitet untersuchen, erklären und veranschaulichen)" },
        { word: "erörtern / beurteilen / entwickeln", options: ["AFB III (Problemstellungen argumentativ abwägen, ein begründetes Urteil fällen oder eigenständig gestaltend interpretieren)", "AFB I (Reine Wiedergabe)", "AFB II (Reine Strukturanalyse)"], answer: "AFB III (Problemstellungen argumentativ abwägen, ein begründetes Urteil fällen oder eigenständig gestaltend interpretieren)" }
      ],
      explanation: "AFB I umfasst das gezielte Entnehmen und Darstellen (nutzen, beschreiben). AFB II verlangt das Untersuchen, Erklären und Vergleichen (analysieren, erläutern). AFB III fordert das eigenständige Abwägen, Urteilen und Gestalten (erörtern, beurteilen, entwickeln)."
    }
  ]
};
