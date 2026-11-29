/* ==========================================================================
   SprachKompass BW – Lehrer-Werkzeuge:
   - Druck- & PDF-Arbeitsblatt-Generator (mit/ohne Lösungsblatt)
   - Kopierbare Text- & Markdown-Bausteine für Word, Moodle & IServ
   ========================================================================== */

window.SK_TEACHER = (function () {
  let activeItems = []; // Array of { type, id, moduleId, obj }

  function findItemObject(type, id, moduleId) {
    const mod = window.SK_DATA.modules[moduleId];
    if (!mod) return null;
    if (type === "theory" && Array.isArray(mod.theory)) {
      return mod.theory.find((t) => t.id === id) || null;
    }
    if (type === "genre" && Array.isArray(mod.genres)) {
      return mod.genres.find((g) => g.id === id) || null;
    }
    if (type === "exercise" && Array.isArray(mod.exercises)) {
      return mod.exercises.find((e) => e.id === id) || null;
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     Format Item as Clean Copyable Text / Markdown (for Word / Moodle / IServ)
     ------------------------------------------------------------------------ */
  function formatItemAsText(type, obj, includeSolutions) {
    if (!obj) return "";
    const lvMeta = window.SK_APP.getLevelMeta(obj.level);
    let lines = [];

    if (type === "theory") {
      lines.push(`### ${obj.title} (${lvMeta.short})`);
      lines.push(`**Grundregel:** ${obj.rule}`);
      if (obj.probe) {
        lines.push(`\n**Bestimmungs-Probe & Merkhilfe:**\n${obj.probe}`);
      }
      if (obj.table && Array.isArray(obj.table.headers)) {
        lines.push("");
        lines.push(`| ${obj.table.headers.join(" | ")} |`);
        lines.push(`| ${obj.table.headers.map(() => "---").join(" | ")} |`);
        obj.table.rows.forEach((r) => {
          lines.push(`| ${r.join(" | ")} |`);
        });
      }
      if (Array.isArray(obj.felderDemos)) {
        lines.push("");
        lines.push("| Beispiel / Satztyp | Vorfeld (VF) | Linke Satzklammer (LSK) | Mittelfeld (MF) | Rechte Satzklammer (RSK) | Nachfeld (NF) |");
        lines.push("| --- | --- | --- | --- | --- | --- |");
        obj.felderDemos.forEach((d) => {
          lines.push(`| ${d.label} | ${d.vf} | ${d.lsk} | ${d.mf} | ${d.rsk} | ${d.nf} |`);
        });
      }
      if (obj.styleComparison) {
        lines.push(`\n**Stil-Vergleich:**`);
        lines.push(`- Negativbeispiel (${obj.styleComparison.weakTitle}): ${obj.styleComparison.weakText}`);
        lines.push(`- Zielformulierung (${obj.styleComparison.strongTitle}): ${obj.styleComparison.strongText}`);
      }
      if (Array.isArray(obj.examples) && obj.examples.length > 0) {
        lines.push(`\n**Beispiele:**`);
        obj.examples.forEach((e) => lines.push(`- ${e.text}`));
      }
    } else if (type === "genre") {
      lines.push(`### ${obj.title} (${obj.badgeTrack} • ${lvMeta.short})`);
      lines.push(`- **Prüfungsanforderung (BW):** ${obj.examRelevance}`);
      lines.push(`- **Zeitform (Tempus):** ${obj.profile.tempus}`);
      lines.push(`- **Sprachstil:** ${obj.profile.stil}`);
      lines.push(`\n**Grundregeln & Merkmale:**`);
      obj.rules.forEach((r) => lines.push(`- ${r}`));
      if (obj.structureTable) {
        lines.push(`\n**Bauplan & Formulierungshilfen:**`);
        lines.push(`| ${obj.structureTable.headers.join(" | ")} |`);
        lines.push(`| ${obj.structureTable.headers.map(() => "---").join(" | ")} |`);
        obj.structureTable.rows.forEach((r) => {
          lines.push(`| ${r.join(" | ")} |`);
        });
      }
      if (Array.isArray(obj.styleComparisons)) {
        obj.styleComparisons.forEach((sc) => {
          lines.push(`\n**Stil-Gegenüberstellung (${sc.aspect}):**`);
          lines.push(`- Schwach: „${sc.weak}“`);
          lines.push(`- Stark: „${sc.strong}“`);
          lines.push(`- Begründung: ${sc.reason}`);
        });
      }
      if (Array.isArray(obj.checklist)) {
        lines.push(`\n**Prüfungs-Checkliste:**`);
        obj.checklist.forEach((c) => lines.push(`[ ] ${c}`));
      }
    } else if (type === "exercise") {
      lines.push(`### Aufgabe: ${obj.title} (${lvMeta.short})`);
      lines.push(`${obj.prompt}`);
      if (obj.sentence) {
        lines.push(`\n**Satz:** „${obj.sentence}“`);
      }

      if (obj.type === "token_classify") {
        lines.push("");
        obj.tokens.forEach((tk, i) => {
          lines.push(`${i + 1}. „${tk.word}“ -> _______________________ (Auswahl: ${tk.options.join(" / ")})`);
        });
      } else if (obj.type === "cloze_task") {
        lines.push("");
        obj.items.forEach((it) => {
          lines.push(`${it.textBefore} [ _________________ ] ${it.textAfter}  (Auswahl: ${it.options.join(" | ")})`);
        });
      } else if (obj.type === "choice_task") {
        lines.push("");
        obj.options.forEach((o) => {
          lines.push(`[ ] ${o}`);
        });
      } else if (obj.type === "feldermodell_task") {
        lines.push("");
        lines.push("| Vorfeld (VF) | Linke Satzklammer (LSK) | Mittelfeld (MF) | Rechte Satzklammer (RSK) | Nachfeld (NF) |");
        lines.push("| --- | --- | --- | --- | --- |");
        lines.push("| _____________ | _____________ | _____________ | _____________ | _____________ |");
        lines.push(`Satztyp: [ ] ${obj.sentenceTypeOptions.join("   [ ] ")}`);
      } else if (obj.type === "morphology_task") {
        lines.push("");
        obj.items.forEach((it, i) => {
          lines.push(`${i + 1}. **${it.stem}** – ${it.task}`);
          it.options.forEach((o) => lines.push(`   [ ] ${o}`));
        });
      }

      if (includeSolutions) {
        lines.push(`\n**Lösung & Erklärung:**`);
        if (obj.type === "token_classify") {
          obj.tokens.forEach((tk) => lines.push(`- „${tk.word}“ = ${tk.answer}`));
        } else if (obj.type === "cloze_task") {
          obj.items.forEach((it, idx) => lines.push(`- (${idx + 1}) ${it.answer}`));
        } else if (obj.type === "choice_task") {
          lines.push(`- Richtige Antwort: ${obj.answer}`);
        } else if (obj.type === "feldermodell_task") {
          lines.push(`- VF: ${obj.fields.vf.answer} | LSK: ${obj.fields.lsk.answer} | MF: ${obj.fields.mf.answer} | RSK: ${obj.fields.rsk.answer} | NF: ${obj.fields.nf.answer}`);
          lines.push(`- Satztyp: ${obj.sentenceTypeAnswer}`);
        } else if (obj.type === "morphology_task") {
          obj.items.forEach((it) => lines.push(`- ${it.stem}: ${it.answer}`));
        }
        lines.push(`- Erklärung: ${obj.explanation}`);
      }
    }

    return lines.join("\n");
  }

  function copySingleItem(type, id, moduleId) {
    const obj = findItemObject(type, id, moduleId);
    if (!obj) return;
    const text = formatItemAsText(type, obj, true);
    navigator.clipboard.writeText(text).then(() => {
      window.SK_APP.showToast("Baustein in die Zwischenablage kopiert (für Word, Moodle, IServ).");
    });
  }

  /* ------------------------------------------------------------------------
     Worksheet Generator Modal & Printable HTML Builder
     ------------------------------------------------------------------------ */
  function collectItemsForModule(moduleId) {
    const mod = window.SK_DATA.modules[moduleId];
    if (!mod) return [];
    const items = [];
    (mod.theory || []).filter(window.SK_APP.matchesFilters).forEach((t) => {
      items.push({ type: "theory", id: t.id, moduleId, obj: t });
    });
    (mod.genres || []).filter(window.SK_APP.matchesFilters).forEach((g) => {
      items.push({ type: "genre", id: g.id, moduleId, obj: g });
    });
    (mod.exercises || []).filter(window.SK_APP.matchesFilters).forEach((e) => {
      items.push({ type: "exercise", id: e.id, moduleId, obj: e });
    });
    return items;
  }

  function collectItemsFromCartOrCurrent() {
    const cart = window.SK_APP.state.worksheetCart;
    if (cart.length > 0) {
      const resolved = [];
      cart.forEach((c) => {
        const obj = findItemObject(c.type, c.id, c.moduleId);
        if (obj) resolved.push({ type: c.type, id: c.id, moduleId: c.moduleId, obj });
      });
      if (resolved.length > 0) return resolved;
    }
    const curMod = window.SK_APP.state.currentModule;
    if (curMod && curMod !== "dashboard") {
      return collectItemsForModule(curMod);
    }
    return collectItemsForModule("wortarten");
  }

  function openWorksheetForModule(moduleId) {
    activeItems = collectItemsForModule(moduleId);
    const mod = window.SK_DATA.modules[moduleId];
    const titleInput = document.getElementById("ws-input-title");
    if (titleInput && mod) {
      titleInput.value = `Arbeitsblatt: ${mod.title}`;
    }
    showModalAndRenderPreview();
  }

  function openWorksheetModal() {
    activeItems = collectItemsFromCartOrCurrent();
    const curMod = window.SK_DATA.modules[window.SK_APP.state.currentModule];
    const titleInput = document.getElementById("ws-input-title");
    if (titleInput && (!titleInput.value || titleInput.value.startsWith("Arbeitsblatt:"))) {
      if (window.SK_APP.state.worksheetCart.length > 0) {
        titleInput.value = `Arbeitsblatt: Sprachbildung & Grammatik (${window.SK_APP.state.worksheetCart.length} Bausteine)`;
      } else if (curMod) {
        titleInput.value = `Arbeitsblatt: ${curMod.title}`;
      } else {
        titleInput.value = "Arbeitsblatt: Deutsch & Durchgängige Sprachbildung";
      }
    }
    showModalAndRenderPreview();
  }

  function showModalAndRenderPreview() {
    const modal = document.getElementById("worksheet-modal");
    if (!modal) return;

    // Pre-fill track input if filtered
    const trackInput = document.getElementById("ws-input-track");
    if (trackInput && window.SK_APP.state.selectedTrack !== "all") {
      trackInput.value = window.SK_DATA.meta.tracks[window.SK_APP.state.selectedTrack].label;
    }

    modal.classList.add("open");
    renderWorksheetPreview();
  }

  function buildWorksheetHtml() {
    const esc = window.SK_APP.escapeHtml;
    const school = document.getElementById("ws-input-school")?.value || "Mathilde-Weber-Schule";
    const track = document.getElementById("ws-input-track")?.value || "VABO / AVDual / 2BFS / BG";
    const title = document.getElementById("ws-input-title")?.value || "Arbeitsblatt Deutsch & Sprachbildung";
    const incTheory = document.getElementById("ws-cb-theory")?.checked !== false;
    const incEx = document.getElementById("ws-cb-exercises")?.checked !== false;
    const incHints = document.getElementById("ws-cb-hints")?.checked !== false;
    const incSolutions = document.getElementById("ws-cb-solutions")?.checked !== false;

    const theoryItems = activeItems.filter((i) => i.type === "theory" || i.type === "genre");
    const exItems = activeItems.filter((i) => i.type === "exercise");

    let html = `
      <div class="ws-sheet">
        <div class="ws-header" style="border-bottom: 2px solid #9f172f; padding-bottom: 0.6rem; margin-bottom: 0.85rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #9f172f;">${esc(school)} • Bildungsgang: ${esc(track)}</div>
            <h1 style="font-size: 1.35rem; font-weight: 800; margin-top: 0.15rem;">${esc(title)}</h1>
          </div>
          <img src="assets/mws-logo.png" alt="MWS Logo" style="height: 46px; width: auto; object-fit: contain;">
        </div>

        <div class="ws-meta-grid" style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 0.75rem; border: 1px solid #94a3b8; padding: 0.5rem 0.75rem; border-radius: 4px; margin-bottom: 1.15rem; font-size: 0.88rem;">
          <div><strong>Name:</strong> ____________________________________</div>
          <div><strong>Klasse:</strong> _______________</div>
          <div><strong>Datum:</strong> _______________</div>
        </div>
    `;

    // 1. Theory / Merkblätter / Aufsatz-Leitfäden
    if (incTheory && theoryItems.length > 0) {
      html += `<div class="ws-section-title" style="font-size: 1.1rem; font-weight: 800; border-bottom: 1px solid #334155; padding-bottom: 0.25rem; margin: 1rem 0 0.75rem;">Teil A: Erklärungen, Grundregeln & Merkblätter</div>`;
      theoryItems.forEach((item) => {
        const obj = item.obj;
        const lvMeta = window.SK_APP.getLevelMeta(obj.level);
        if (item.type === "theory") {
          html += `
            <div class="ws-task-block" style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.85rem; margin-bottom: 0.9rem;">
              <div style="font-weight: 800; font-size: 1rem; margin-bottom: 0.35rem;">${esc(obj.title)} (${esc(lvMeta.short)})</div>
              <div style="margin-bottom: 0.45rem;"><strong>Grundregel:</strong> ${esc(obj.rule).replace(/\n/g, "<br>")}</div>
              ${obj.probe ? `<div style="margin-bottom: 0.45rem; background: #f8fafc; padding: 0.45rem 0.65rem; border-left: 3px solid #475569;"><strong>Probe / Merkhilfe:</strong><br>${esc(obj.probe).replace(/\n/g, "<br>")}</div>` : ""}
              ${
                obj.table
                  ? `<table class="data-table" style="margin-top:0.5rem; font-size:0.84rem;">
                      <thead><tr>${obj.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                      <tbody>${obj.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
                    </table>`
                  : ""
              }
              ${
                Array.isArray(obj.felderDemos)
                  ? `<table class="data-table" style="margin-top:0.5rem; font-size:0.84rem;">
                      <thead><tr><th>Satztyp</th><th>Vorfeld (VF)</th><th>Linke Klammer (LSK)</th><th>Mittelfeld (MF)</th><th>Rechte Klammer (RSK)</th><th>Nachfeld (NF)</th></tr></thead>
                      <tbody>${obj.felderDemos.map((d) => `<tr><td>${esc(d.label)}</td><td>${esc(d.vf)}</td><td>${esc(d.lsk)}</td><td>${esc(d.mf)}</td><td>${esc(d.rsk)}</td><td>${esc(d.nf)}</td></tr>`).join("")}</tbody>
                    </table>`
                  : ""
              }
            </div>
          `;
        } else if (item.type === "genre") {
          html += `
            <div class="ws-task-block" style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.85rem; margin-bottom: 0.9rem;">
              <div style="font-weight: 800; font-size: 1rem; margin-bottom: 0.35rem;">${esc(obj.title)} (${esc(obj.badgeTrack)})</div>
              <div style="font-size: 0.88rem; margin-bottom: 0.45rem;">
                <strong>Prüfungsanforderung:</strong> ${esc(obj.examRelevance)}<br>
                <strong>Tempus:</strong> ${esc(obj.profile.tempus)} | <strong>Stil:</strong> ${esc(obj.profile.stil)}
              </div>
              <div style="margin-bottom: 0.45rem;"><strong>Grundregeln:</strong><ul style="margin-left:1.2rem; font-size:0.86rem;">${obj.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>
              <table class="data-table" style="margin-top:0.45rem; font-size:0.82rem;">
                <thead><tr>${obj.structureTable.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${obj.structureTable.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
              ${
                Array.isArray(obj.styleComparisons)
                  ? obj.styleComparisons
                      .map(
                        (sc) => `
                        <div style="margin-top:0.55rem; font-size:0.84rem; border:1px solid #cbd5e1; padding:0.45rem 0.65rem; border-radius:4px;">
                          <strong>Stil-Gegenüberstellung (${esc(sc.aspect)}):</strong><br>
                          <em>Schwach:</em> „${esc(sc.weak)}“<br>
                          <em>Stark:</em> „${esc(sc.strong)}“
                        </div>`
                      )
                      .join("")
                  : ""
              }
              <div style="margin-top:0.55rem; font-size:0.85rem;">
                <strong>Checkliste zur Selbstkontrolle:</strong>
                ${obj.checklist.map((c) => `<div>[ ] ${esc(c)}</div>`).join("")}
              </div>
            </div>
          `;
        }
      });
    }

    // 2. Exercises / Aufgaben auf dem Schülerblatt
    if (incEx && exItems.length > 0) {
      html += `<div class="ws-section-title" style="font-size: 1.1rem; font-weight: 800; border-bottom: 1px solid #334155; padding-bottom: 0.25rem; margin: 1.2rem 0 0.75rem;">Teil B: Übungsaufgaben</div>`;
      exItems.forEach((item, idx) => {
        const ex = item.obj;
        const lvMeta = window.SK_APP.getLevelMeta(ex.level);
        html += `
          <div class="ws-task-block" style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.85rem; margin-bottom: 0.9rem;">
            <div style="font-weight: 800; font-size: 0.98rem; margin-bottom: 0.25rem;">Aufgabe ${idx + 1}: ${esc(ex.title)} <span style="font-weight: 600; font-size: 0.82rem; color: #475569;">(${esc(lvMeta.short)})</span></div>
            <div style="margin-bottom: 0.5rem; font-size: 0.92rem;">${esc(ex.prompt)}</div>
            ${incHints && ex.hint ? `<div style="font-size: 0.82rem; color: #475569; margin-bottom: 0.55rem; font-style: italic;">Tipp / Probe: ${esc(ex.hint)}</div>` : ""}
        `;

        if (ex.type === "token_classify") {
          html += `<div style="padding: 0.45rem 0.65rem; background: #f8fafc; border: 1px solid #cbd5e1; margin-bottom: 0.55rem; font-weight: 600;">Satz: „${esc(ex.sentence)}“</div>`;
          html += `<table class="data-table" style="font-size: 0.85rem;"><thead><tr><th style="width:38%;">Wort / Satzglied</th><th>Bestimmung (Auswahl: ${esc(ex.tokens[0]?.options.join(" / ") || "")})</th></tr></thead><tbody>`;
          ex.tokens.forEach((tk) => {
            html += `<tr><td><strong>„${esc(tk.word)}“</strong></td><td style="height: 24pt;">__________________________________________________</td></tr>`;
          });
          html += `</tbody></table>`;
        } else if (ex.type === "cloze_task") {
          ex.items.forEach((it) => {
            html += `
              <div style="margin-bottom: 0.55rem; font-size: 0.9rem; line-height: 1.7;">
                ${esc(it.textBefore)} ____________________________________ ${esc(it.textAfter)}<br>
                <span style="font-size: 0.8rem; color: #475569;">Auswahlmöglichkeiten: ${it.options.map((o) => `[ ] ${esc(o)}`).join("   ")}</span>
              </div>
            `;
          });
        } else if (ex.type === "choice_task") {
          ex.options.forEach((opt) => {
            html += `<div style="margin-bottom: 0.35rem; font-size: 0.9rem;">[ ] ${esc(opt)}</div>`;
          });
        } else if (ex.type === "feldermodell_task") {
          html += `<div style="padding: 0.45rem 0.65rem; background: #f8fafc; border: 1px solid #cbd5e1; margin-bottom: 0.55rem; font-weight: 600;">Satz: „${esc(ex.sentence)}“</div>`;
          html += `
            <table class="data-table" style="font-size: 0.84rem;">
              <thead><tr><th>Vorfeld (VF)</th><th>Linke Satzklammer (LSK)</th><th>Mittelfeld (MF)</th><th>Rechte Satzklammer (RSK)</th><th>Nachfeld (NF)</th></tr></thead>
              <tbody><tr><td style="height:36pt;"></td><td></td><td></td><td></td><td></td></tr></tbody>
            </table>
            <div style="margin-top: 0.45rem; font-size: 0.86rem;"><strong>Satztyp:</strong> ${ex.sentenceTypeOptions.map((o) => `[ ] ${esc(o)}`).join("   ")}</div>
          `;
        } else if (ex.type === "morphology_task") {
          ex.items.forEach((it, i) => {
            html += `
              <div style="margin-bottom: 0.55rem; font-size: 0.88rem;">
                <strong>${i + 1}. ${esc(it.stem)}</strong> – ${esc(it.task)}<br>
                ${it.options.map((o) => `<div style="margin-left: 1rem;">[ ] ${esc(o)}</div>`).join("")}
              </div>
            `;
          });
        }

        html += `</div>`;
      });
    }

    // 3. Separate Solution Sheet for Teachers
    if (incSolutions && exItems.length > 0) {
      html += `
        <div class="ws-solution-sheet" style="margin-top: 2rem; padding-top: 1rem; border-top: 3px double #0f172a;">
          <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #475569;">Lösungsblatt für Lehrkräfte & Selbstkontrolle</div>
          <h2 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.85rem;">Musterlösungen: ${esc(title)}</h2>
      `;

      exItems.forEach((item, idx) => {
        const ex = item.obj;
        let solDetail = "";
        if (ex.type === "token_classify") {
          solDetail = `<ul style="margin-left: 1.2rem; font-size: 0.86rem;">` + ex.tokens.map((tk) => `<li>„${esc(tk.word)}“: <strong>${esc(tk.answer)}</strong></li>`).join("") + `</ul>`;
        } else if (ex.type === "cloze_task") {
          solDetail = `<ul style="margin-left: 1.2rem; font-size: 0.86rem;">` + ex.items.map((it, i) => `<li>(${i + 1}) <strong>${esc(it.answer)}</strong></li>`).join("") + `</ul>`;
        } else if (ex.type === "choice_task") {
          solDetail = `<div style="font-size: 0.88rem;">Richtige Auswahl: <strong>${esc(ex.answer)}</strong></div>`;
        } else if (ex.type === "feldermodell_task") {
          solDetail = `
            <div style="font-size: 0.86rem;">
              <strong>VF:</strong> ${esc(ex.fields.vf.answer)} |
              <strong>LSK:</strong> ${esc(ex.fields.lsk.answer)} |
              <strong>MF:</strong> ${esc(ex.fields.mf.answer)} |
              <strong>RSK:</strong> ${esc(ex.fields.rsk.answer)} |
              <strong>NF:</strong> ${esc(ex.fields.nf.answer)}<br>
              <strong>Satztyp:</strong> ${esc(ex.sentenceTypeAnswer)}
            </div>
          `;
        } else if (ex.type === "morphology_task") {
          solDetail = `<ul style="margin-left: 1.2rem; font-size: 0.86rem;">` + ex.items.map((it) => `<li>${esc(it.stem)}: <strong>${esc(it.answer)}</strong></li>`).join("") + `</ul>`;
        }

        html += `
          <div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.7rem 0.85rem; margin-bottom: 0.65rem; background: #f8fafc;">
            <div style="font-weight: 700; font-size: 0.92rem; margin-bottom: 0.25rem;">Lösung zu Aufgabe ${idx + 1}: ${esc(ex.title)}</div>
            ${solDetail}
            <div style="margin-top: 0.35rem; font-size: 0.84rem; color: #334155;"><strong>Didaktische Erklärung:</strong> ${esc(ex.explanation)}</div>
          </div>
        `;
      });

      html += `</div>`;
    }

    html += `</div>`;
    return html;
  }

  function renderWorksheetPreview() {
    const previewContainer = document.getElementById("ws-preview-area");
    const printContainer = document.getElementById("print-worksheet-container");
    if (!previewContainer || !printContainer) return;

    const html = buildWorksheetHtml();
    previewContainer.innerHTML = html;
    printContainer.innerHTML = html;
  }

  function printWorksheet() {
    renderWorksheetPreview();
    document.body.classList.add("printing-worksheet");
    window.print();
    setTimeout(() => {
      document.body.classList.remove("printing-worksheet");
    }, 600);
  }

  function copyWorksheetAsText() {
    const incTheory = document.getElementById("ws-cb-theory")?.checked !== false;
    const incEx = document.getElementById("ws-cb-exercises")?.checked !== false;
    const incSolutions = document.getElementById("ws-cb-solutions")?.checked !== false;
    const title = document.getElementById("ws-input-title")?.value || "Arbeitsblatt";

    let chunks = [`# ${title}\n`];
    activeItems.forEach((item) => {
      if ((item.type === "theory" || item.type === "genre") && !incTheory) return;
      if (item.type === "exercise" && !incEx) return;
      chunks.push(formatItemAsText(item.type, item.obj, incSolutions));
      chunks.push("\n---\n");
    });

    navigator.clipboard.writeText(chunks.join("\n")).then(() => {
      window.SK_APP.showToast("Gesamtes Arbeitsblatt als Text/Markdown kopiert.");
    });
  }

  function clearWorksheetCart() {
    window.SK_APP.state.worksheetCart = [];
    window.SK_APP.saveState();
    window.SK_APP.renderAll();
    activeItems = collectItemsFromCartOrCurrent();
    renderWorksheetPreview();
    window.SK_APP.showToast("Arbeitsblatt-Sammelkorb geleert.");
  }

  function initTeacherModalEvents() {
    const modal = document.getElementById("worksheet-modal");
    const closeBtn = document.getElementById("btn-close-ws-modal");
    if (closeBtn && modal) {
      closeBtn.addEventListener("click", () => modal.classList.remove("open"));
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
    }

    [
      "ws-input-school",
      "ws-input-track",
      "ws-input-title",
      "ws-cb-theory",
      "ws-cb-exercises",
      "ws-cb-hints",
      "ws-cb-solutions"
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", renderWorksheetPreview);
        el.addEventListener("change", renderWorksheetPreview);
      }
    });

    const printBtn = document.getElementById("btn-ws-print");
    if (printBtn) printBtn.addEventListener("click", printWorksheet);

    const copyAllBtn = document.getElementById("btn-ws-copy-all");
    if (copyAllBtn) copyAllBtn.addEventListener("click", copyWorksheetAsText);

    const clearCartBtn = document.getElementById("btn-ws-clear-cart");
    if (clearCartBtn) clearCartBtn.addEventListener("click", clearWorksheetCart);
  }

  document.addEventListener("DOMContentLoaded", initTeacherModalEvents);

  return {
    copySingleItem,
    openWorksheetModal,
    openWorksheetForModule,
    printWorksheet
  };
})();
