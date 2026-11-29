/* ==========================================================================
   SprachKompass – Mathilde-Weber-Schule
   Direkter Arbeitsblatt- & Material-Export (Druck / PDF / Word / Moodle)
   ========================================================================== */

window.SK_TEACHER = (function () {
  function getSelectedItems() {
    const modSelect = document.getElementById("ws-select-module");
    const lvSelect = document.getElementById("ws-select-level");
    const moduleId = modSelect ? modSelect.value : "wortarten";
    const levelVal = lvSelect ? lvSelect.value : "1";

    const mod = window.SK_DATA.modules[moduleId];
    if (!mod) return { modTitle: "Arbeitsblatt", items: [] };

    const items = [];
    const matchLv = (item) => levelVal === "all" || String(item.level) === String(levelVal);

    if (moduleId === "aufsatztrainer") {
      const activeGenreId = window.SK_APP.state.selectedGenreId;
      const genres = mod.genres || [];
      if (levelVal === "all") {
        genres.forEach((g) => items.push({ type: "genre", obj: g }));
      } else {
        const activeG = genres.find((g) => g.id === activeGenreId && String(g.level) === String(levelVal));
        if (activeG) {
          items.push({ type: "genre", obj: activeG });
        } else {
          genres.filter(matchLv).forEach((g) => items.push({ type: "genre", obj: g }));
        }
      }
    } else {
      (mod.theory || []).filter(matchLv).forEach((t) => {
        items.push({ type: "theory", obj: t });
      });
    }

    (mod.exercises || []).filter(matchLv).forEach((e) => {
      items.push({ type: "exercise", obj: e });
    });

    const lvLabel =
      levelVal === "all"
        ? "Stufe 1–4"
        : window.SK_APP.getLevelMeta(levelVal).short;

    return {
      modTitle: `${mod.title} (${lvLabel})`,
      items
    };
  }

  function formatItemAsText(type, obj, includeSolutions) {
    if (!obj) return "";
    const lvMeta = window.SK_APP.getLevelMeta(obj.level);
    const lines = [];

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
      lines.push(`### ${obj.title} (${lvMeta.short})`);
      lines.push(`- **Anforderung:** ${obj.examRelevance}`);
      lines.push(`- **Zeitform (Tempus):** ${obj.profile.tempus}`);
      lines.push(`- **Sprachstil:** ${obj.profile.stil}`);
      lines.push(`\n**Grundregeln:**`);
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
          lines.push(`- Erklärung: ${sc.reason}`);
        });
      }
      if (Array.isArray(obj.checklist)) {
        lines.push(`\n**Checkliste:**`);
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

  function openWorksheetModal() {
    const modal = document.getElementById("worksheet-modal");
    if (!modal) return;

    const modSelect = document.getElementById("ws-select-module");
    const lvSelect = document.getElementById("ws-select-level");

    const curMod = window.SK_APP.state.currentModule;
    if (modSelect) {
      modSelect.value = curMod && curMod !== "dashboard" ? curMod : "wortarten";
    }
    if (lvSelect) {
      lvSelect.value = window.SK_APP.state.selectedLevel || "1";
    }

    modal.classList.add("open");
    renderWorksheetPreview();
  }

  function buildWorksheetHtml() {
    const esc = window.SK_APP.escapeHtml;
    const { modTitle, items } = getSelectedItems();
    const track = document.getElementById("ws-input-track")?.value || "Deutsch";
    const incTheory = document.getElementById("ws-cb-theory")?.checked !== false;
    const incEx = document.getElementById("ws-cb-exercises")?.checked !== false;
    const incHints = document.getElementById("ws-cb-hints")?.checked !== false;
    const incSolutions = document.getElementById("ws-cb-solutions")?.checked !== false;

    const theoryItems = items.filter((i) => i.type === "theory" || i.type === "genre");
    const exItems = items.filter((i) => i.type === "exercise");

    let html = `
      <div class="ws-sheet">
        <div class="ws-header" style="border-bottom: 2px solid #9f172f; padding-bottom: 0.6rem; margin-bottom: 0.85rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #9f172f;">Mathilde-Weber-Schule • ${esc(track)}</div>
            <h1 style="font-size: 1.3rem; font-weight: 800; margin-top: 0.15rem;">Arbeitsblatt: ${esc(modTitle)}</h1>
          </div>
          <img src="assets/mws-logo.png" alt="MWS Logo" style="height: 44px; width: auto; object-fit: contain;">
        </div>

        <div class="ws-meta-grid" style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 0.75rem; border: 1px solid #94a3b8; padding: 0.5rem 0.75rem; border-radius: 4px; margin-bottom: 1.15rem; font-size: 0.88rem;">
          <div><strong>Name:</strong> ____________________________________</div>
          <div><strong>Klasse:</strong> _______________</div>
          <div><strong>Datum:</strong> _______________</div>
        </div>
    `;

    if (incTheory && theoryItems.length > 0) {
      html += `<div class="ws-section-title" style="font-size: 1.05rem; font-weight: 800; border-bottom: 1px solid #334155; padding-bottom: 0.25rem; margin: 1rem 0 0.75rem;">Erklärungen & Übersicht</div>`;
      theoryItems.forEach((item) => {
        const obj = item.obj;
        if (item.type === "theory") {
          html += `
            <div class="ws-task-block" style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.85rem; margin-bottom: 0.9rem;">
              <div style="font-weight: 800; font-size: 0.98rem; margin-bottom: 0.35rem;">${esc(obj.title)}</div>
              <div style="margin-bottom: 0.45rem;"><strong>Grundregel:</strong> ${esc(obj.rule).replace(/\n/g, "<br>")}</div>
              ${incHints && obj.probe ? `<div style="margin-bottom: 0.45rem; background: #f8fafc; padding: 0.45rem 0.65rem; border-left: 3px solid #475569;"><strong>Probe / Merkhilfe:</strong><br>${esc(obj.probe).replace(/\n/g, "<br>")}</div>` : ""}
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
              <div style="font-weight: 800; font-size: 0.98rem; margin-bottom: 0.35rem;">${esc(obj.title)}</div>
              <div style="font-size: 0.88rem; margin-bottom: 0.45rem;">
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

    if (incEx && exItems.length > 0) {
      html += `<div class="ws-section-title" style="font-size: 1.05rem; font-weight: 800; border-bottom: 1px solid #334155; padding-bottom: 0.25rem; margin: 1.2rem 0 0.75rem;">Übungsaufgaben</div>`;
      exItems.forEach((item, idx) => {
        const ex = item.obj;
        html += `
          <div class="ws-task-block" style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 0.85rem; margin-bottom: 0.9rem;">
            <div style="font-weight: 800; font-size: 0.96rem; margin-bottom: 0.25rem;">Aufgabe ${idx + 1}: ${esc(ex.title)}</div>
            <div style="margin-bottom: 0.5rem; font-size: 0.9rem;">${esc(ex.prompt)}</div>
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

    if (incSolutions && exItems.length > 0) {
      html += `
        <div class="ws-solution-sheet" style="margin-top: 2rem; padding-top: 1rem; border-top: 3px double #0f172a;">
          <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: #475569;">Lösungsblatt</div>
          <h2 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 0.85rem;">Musterlösungen: ${esc(modTitle)}</h2>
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
            <div style="margin-top: 0.35rem; font-size: 0.84rem; color: #334155;"><strong>Erklärung:</strong> ${esc(ex.explanation)}</div>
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
    const { modTitle, items } = getSelectedItems();
    const incTheory = document.getElementById("ws-cb-theory")?.checked !== false;
    const incEx = document.getElementById("ws-cb-exercises")?.checked !== false;
    const incSolutions = document.getElementById("ws-cb-solutions")?.checked !== false;

    const chunks = [`# Arbeitsblatt: ${modTitle}\n`];
    items.forEach((item) => {
      if ((item.type === "theory" || item.type === "genre") && !incTheory) return;
      if (item.type === "exercise" && !incEx) return;
      chunks.push(formatItemAsText(item.type, item.obj, incSolutions));
      chunks.push("\n---\n");
    });

    navigator.clipboard.writeText(chunks.join("\n")).then(() => {
      window.SK_APP.showToast("Arbeitsblatt als Text/Markdown kopiert.");
    });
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
      "ws-select-module",
      "ws-select-level",
      "ws-input-track",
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
  }

  document.addEventListener("DOMContentLoaded", initTeacherModalEvents);

  return {
    openWorksheetModal,
    printWorksheet
  };
})();
