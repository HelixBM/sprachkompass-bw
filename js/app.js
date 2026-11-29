/* ==========================================================================
   SprachKompass – Mathilde-Weber-Schule
   Hauptanwendung, Progressive Disclosure, Übungs-Engines & LocalStorage
   ========================================================================== */

window.SK_APP = (function () {
  const STORAGE_KEY = "sprachkompass_bw_state_v2";

  const state = {
    currentModule: "dashboard",
    currentTab: "all",        // "all" | "theory" | "exercises" | "labor"
    selectedLevel: "1",       // "1" | "2" | "3" | "4" (or "all" in teacher mode)
    selectedTrack: "all",     // "all" | "VABO" | "AVDual" | "2BFS" | "BG"
    selectedGenreId: null,    // Active genre in Aufsatztrainer
    showAllGenres: false,     // Toggle in Aufsatztrainer to show all 9 genres regardless of level
    teacherMode: false,
    presentationMode: false,
    showAllSolutions: false,
    solvedExercises: {},      // { [exId]: true }
    checkedChecklists: {},    // { [checkId]: true }
    worksheetCart: []         // Array of { type: 'theory'|'genre'|'exercise', id, moduleId }
  };

  /* ------------------------------------------------------------------------
     LocalStorage Persistence & Export/Import
     ------------------------------------------------------------------------ */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.solvedExercises = parsed.solvedExercises || {};
          state.checkedChecklists = parsed.checkedChecklists || {};
          state.worksheetCart = Array.isArray(parsed.worksheetCart) ? parsed.worksheetCart : [];
          if (typeof parsed.teacherMode === "boolean") state.teacherMode = parsed.teacherMode;
          if (parsed.selectedLevel) {
            state.selectedLevel = String(parsed.selectedLevel);
          }
          if (!state.teacherMode && state.selectedLevel === "all") {
            state.selectedLevel = "1";
          }
          if (state.teacherMode && parsed.selectedTrack) {
            state.selectedTrack = parsed.selectedTrack;
          }
        }
      }
    } catch (e) {
      console.warn("LocalStorage konnte nicht geladen werden:", e);
    }
  }

  function saveState() {
    try {
      const toSave = {
        solvedExercises: state.solvedExercises,
        checkedChecklists: state.checkedChecklists,
        worksheetCart: state.worksheetCart,
        selectedLevel: state.selectedLevel,
        selectedTrack: state.selectedTrack,
        teacherMode: state.teacherMode
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.warn("LocalStorage konnte nicht gespeichert werden:", e);
    }
  }

  function exportProgressJSON() {
    const payload = {
      app: "SprachKompass MWS",
      exportedAt: new Date().toISOString(),
      solvedExercises: state.solvedExercises,
      checkedChecklists: state.checkedChecklists,
      worksheetCart: state.worksheetCart
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sprachkompass-mws-lernstand.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Lernstand als Datei gespeichert.");
  }

  function importProgressJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.solvedExercises) state.solvedExercises = data.solvedExercises;
        if (data.checkedChecklists) state.checkedChecklists = data.checkedChecklists;
        if (Array.isArray(data.worksheetCart)) state.worksheetCart = data.worksheetCart;
        saveState();
        renderAll();
        showToast("Lernstand erfolgreich geladen.");
      } catch (err) {
        showToast("Ungültige Datei.");
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!confirm("Möchtest du deinen gespeicherten Übungsfortschritt und die Checklisten zurücksetzen?")) {
      return;
    }
    state.solvedExercises = {};
    state.checkedChecklists = {};
    saveState();
    renderAll();
    showToast("Lernstand wurde zurückgesetzt.");
  }

  /* ------------------------------------------------------------------------
     Helper Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3000);
  }

  function getLevelMeta(levelNum) {
    return window.SK_DATA.meta.levels[String(levelNum)] || window.SK_DATA.meta.levels["1"];
  }

  function matchesFilters(item) {
    if (state.selectedLevel !== "all" && String(item.level) !== String(state.selectedLevel)) {
      return false;
    }
    if (state.teacherMode && state.selectedTrack !== "all" && Array.isArray(item.tracks)) {
      if (!item.tracks.includes(state.selectedTrack)) {
        return false;
      }
    }
    return true;
  }

  function getModuleStats(moduleId) {
    const mod = window.SK_DATA.modules[moduleId];
    if (!mod || !Array.isArray(mod.exercises)) return { solved: 0, total: 0 };
    const total = mod.exercises.length;
    const solved = mod.exercises.filter((ex) => state.solvedExercises[ex.id]).length;
    return { solved, total };
  }

  function getAllStats() {
    let solved = 0;
    let total = 0;
    Object.keys(window.SK_DATA.modules).forEach((mId) => {
      const s = getModuleStats(mId);
      solved += s.solved;
      total += s.total;
    });
    return { solved, total };
  }

  /* ------------------------------------------------------------------------
     Sidebar & Topbar Rendering
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const navEl = document.getElementById("sidebar-nav");
    if (!navEl) return;

    let html = "";
    window.SK_DATA.meta.pillars.forEach((pillar) => {
      html += `<div class="nav-section-title">${escapeHtml(pillar.title)}</div>`;
      pillar.modules.forEach((m) => {
        const isActive = state.currentModule === m.id;
        let indicatorHtml = "";
        if (m.id !== "dashboard") {
          const stats = getModuleStats(m.id);
          const dotClass =
            stats.solved === 0
              ? ""
              : stats.solved >= stats.total
              ? "complete"
              : "partial";
          indicatorHtml = `<span class="nav-progress-dot ${dotClass}" title="${stats.solved} von ${stats.total} Übungen gelöst"></span>`;
        }
        html += `
          <button type="button" class="nav-item ${isActive ? "active" : ""}" data-module="${escapeHtml(m.id)}">
            <span class="nav-item-left">
              <span class="nav-code">${escapeHtml(m.code)}</span>
              <span>${escapeHtml(m.title)}</span>
            </span>
            ${indicatorHtml}
          </button>
        `;
      });
    });

    navEl.innerHTML = html;
    navEl.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentModule = btn.getAttribute("data-module");
        state.currentTab = "all";
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function syncTopbarControls() {
    document.body.classList.toggle("teacher-mode", state.teacherMode);
    document.body.classList.toggle("presentation-mode", state.presentationMode);

    document.querySelectorAll(".level-btn").forEach((btn) => {
      const lv = btn.getAttribute("data-level");
      btn.classList.toggle("active", lv === String(state.selectedLevel));
    });

    const teacherBtn = document.getElementById("btn-toggle-teacher");
    if (teacherBtn) {
      teacherBtn.classList.toggle("active", state.teacherMode);
      teacherBtn.textContent = state.teacherMode
        ? "Lehrermodus aktiv"
        : "Lehrermodus";
    }

    const presBtn = document.getElementById("btn-toggle-presentation");
    if (presBtn) {
      presBtn.classList.toggle("btn-primary", state.presentationMode);
      presBtn.textContent = state.presentationMode
        ? "Tafelmodus: Aktiv"
        : "Tafelmodus";
    }

    const solBtn = document.getElementById("btn-toggle-all-solutions");
    if (solBtn) {
      solBtn.classList.toggle("btn-success", state.showAllSolutions);
      solBtn.textContent = state.showAllSolutions
        ? "Lösungen: Sichtbar"
        : "Alle Lösungen";
    }

    document.querySelectorAll(".track-pill").forEach((pill) => {
      const tr = pill.getAttribute("data-track");
      pill.classList.toggle("active", tr === state.selectedTrack);
    });

    const cartCountEl = document.getElementById("worksheet-cart-count");
    if (cartCountEl) {
      cartCountEl.textContent = String(state.worksheetCart.length);
    }
  }

  /* ------------------------------------------------------------------------
     Dashboard Rendering (Focused Student Start Page vs. Teacher Compass)
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const overall = getAllStats();
    const percent = overall.total > 0 ? Math.round((overall.solved / overall.total) * 100) : 0;
    const currentLvMeta = state.selectedLevel === "all" ? null : getLevelMeta(state.selectedLevel);

    let html = `
      <div class="module-header">
        <div>
          <h1 class="module-title">Deutsch & Sprachbildung</h1>
          <p class="module-desc">
            ${
              currentLvMeta
                ? `Du arbeitest aktuell auf <strong>${escapeHtml(currentLvMeta.short)}</strong>: ${escapeHtml(currentLvMeta.description)}`
                : "Gesamtübersicht über alle vier Niveaustufen."
            }
          </p>
        </div>
        <div style="min-width: 210px;">
          <div style="display: flex; justify-content: space-between; font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 0.3rem;">
            <span>Gesamtfortschritt</span>
            <strong>${overall.solved} / ${overall.total} Übungen</strong>
          </div>
          <div style="height: 6px; background: var(--border-color); border-radius: 999px; overflow: hidden;">
            <div style="height: 100%; width: ${percent}%; background: var(--primary); transition: width 0.3s;"></div>
          </div>
          ${
            overall.solved > 0
              ? `<div style="text-align: right; margin-top: 0.35rem;">
                  <button type="button" class="btn-teacher-toggle" id="dash-reset-btn" style="padding: 0.15rem 0.4rem; font-size: 0.74rem;">Fortschritt zurücksetzen</button>
                 </div>`
              : ""
          }
        </div>
      </div>
    `;

    // Teacher-Only Track Compass (strictly hidden in Student View)
    if (state.teacherMode) {
      html += `
        <div class="card teacher-only" style="background: var(--bg-surface-alt); padding: 1.25rem;">
          <div style="margin-bottom: 0.85rem;">
            <h2 style="font-size: 1.05rem; font-weight: 700;">Bildungsgang-Orientierung (Lehrermodus – Mathilde-Weber-Schule)</h2>
            <p style="font-size: 0.86rem; color: var(--text-secondary);">
              Allgemeinbildender Deutschunterricht: Empfohlene Niveaustufen und Prüfungsanforderungen je Bildungsgang.
            </p>
          </div>
          <div class="grid-2">
      `;

      ["VABO", "AVDual", "2BFS", "BG"].forEach((trKey) => {
        const tr = window.SK_DATA.meta.tracks[trKey];
        const isSelected = state.selectedTrack === tr.id;
        const lvText = tr.defaultLevels.map((lv) => `Stufe ${lv}`).join(" & ");
        html += `
          <div style="background: var(--bg-surface); border: 1px solid ${isSelected ? "var(--accent-teacher)" : "var(--border-color)"}; border-radius: var(--radius-md); padding: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
              <strong style="font-size: 0.96rem;">${escapeHtml(tr.fullName)}</strong>
              <span class="badge badge-track">${escapeHtml(lvText)}</span>
            </div>
            <p style="font-size: 0.84rem; color: var(--text-secondary); margin-bottom: 0.65rem;">
              ${escapeHtml(tr.examInfo)}
            </p>
            <button type="button" class="btn btn-sm ${isSelected ? "btn-primary" : ""} dash-track-select" data-track="${escapeHtml(tr.id)}">
              ${isSelected ? "Filter aufheben" : "Inhalte für " + escapeHtml(tr.label) + " filtern"}
            </button>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    }

    // Clean, Calm Topic Grid for Students
    window.SK_DATA.meta.pillars.forEach((pillar) => {
      if (pillar.id === "uebersicht") return;
      html += `
        <h2 style="font-size: 1.05rem; font-weight: 700; color: var(--text-secondary); margin: 1.75rem 0 0.75rem;">
          ${escapeHtml(pillar.title)}
        </h2>
        <div class="grid-3">
      `;

      pillar.modules.forEach((m) => {
        const stats = getModuleStats(m.id);
        const isDone = stats.total > 0 && stats.solved >= stats.total;
        html += `
          <div class="card dash-topic-card" data-module="${escapeHtml(m.id)}" style="margin-bottom: 0; padding: 1.25rem; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; transition: border-color 0.15s, transform 0.15s;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
                <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main);">
                  <span class="teacher-only-inline" style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--text-muted); margin-right: 0.35rem;">[${escapeHtml(m.code)}]</span>${escapeHtml(m.title)}
                </h3>
                ${
                  stats.solved > 0
                    ? `<span style="font-size: 0.76rem; font-weight: 600; color: ${isDone ? "var(--success)" : "var(--text-muted)"};">${stats.solved}/${stats.total}</span>`
                    : ""
                }
              </div>
              <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5;">
                ${escapeHtml(m.shortDesc)}
              </p>
            </div>
            <div class="teacher-only" style="margin-top: 0.85rem; padding-top: 0.65rem; border-top: 1px solid var(--border-color);">
              <button type="button" class="btn btn-sm dash-print-module" data-module="${escapeHtml(m.id)}" style="width: 100%;">
                Arbeitsblatt erstellen
              </button>
            </div>
          </div>
        `;
      });

      html += `</div>`;
    });

    const container = document.getElementById("main-content");
    container.innerHTML = html;

    const resBtn = document.getElementById("dash-reset-btn");
    if (resBtn) resBtn.addEventListener("click", resetProgress);

    container.querySelectorAll(".dash-track-select").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tr = btn.getAttribute("data-track");
        state.selectedTrack = state.selectedTrack === tr ? "all" : tr;
        saveState();
        renderAll();
      });
    });

    container.querySelectorAll(".dash-topic-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".dash-print-module")) return;
        state.currentModule = card.getAttribute("data-module");
        state.currentTab = "all";
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll(".dash-print-module").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const modId = btn.getAttribute("data-module");
        if (window.SK_TEACHER) {
          window.SK_TEACHER.openWorksheetForModule(modId);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Theory Card Rendering with Progressive Disclosure
     ------------------------------------------------------------------------ */
  function renderTheoryCard(th, moduleId) {
    const lvMeta = getLevelMeta(th.level);
    const inCart = state.worksheetCart.some((c) => c.id === th.id);
    const trackBadges = (th.tracks || [])
      .map((t) => `<span class="badge badge-track">${escapeHtml(t)}</span>`)
      .join(" ");

    // Layer 1: Always visible Core Rule
    let innerHtml = `
      <div class="rule-box">
        <strong>Grundregel:</strong> ${escapeHtml(th.rule).replace(/\n/g, "<br>")}
      </div>
    `;

    // Main Table or Feldermodell Demo (Layer 1 visual anchor)
    if (th.table && Array.isArray(th.table.headers)) {
      innerHtml += `
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                ${th.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${th.table.rows
                .map(
                  (row) =>
                    `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    if (Array.isArray(th.felderDemos)) {
      innerHtml += `
        <div class="table-responsive">
          <table class="felder-table">
            <thead>
              <tr>
                <th style="background:#f4f4f5; color:#3f3f46; width: 18%;">Satztyp / Beispiel</th>
                <th class="col-vf" style="width: 18%;">Vorfeld (VF)<br><small>max. 1 Satzglied</small></th>
                <th class="col-lsk" style="width: 14%;">Linke Satzklammer (LSK)<br><small>Verb / Subjunktor</small></th>
                <th class="col-mf" style="width: 24%;">Mittelfeld (MF)<br><small>Satzglieder</small></th>
                <th class="col-rsk" style="width: 13%;">Rechte Satzklammer (RSK)<br><small>Verbteil</small></th>
                <th class="col-nf" style="width: 13%;">Nachfeld (NF)<br><small>Nebensatz / Vergleich</small></th>
              </tr>
            </thead>
            <tbody>
              ${th.felderDemos
                .map(
                  (d) => `
                <tr>
                  <td style="background:#f8fafc; font-size:0.82rem; text-align:left;">${escapeHtml(d.label)}</td>
                  <td class="col-vf">${escapeHtml(d.vf)}</td>
                  <td class="col-lsk">${escapeHtml(d.lsk)}</td>
                  <td class="col-mf">${escapeHtml(d.mf)}</td>
                  <td class="col-rsk">${escapeHtml(d.rsk)}</td>
                  <td class="col-nf">${escapeHtml(d.nf)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    // Layer 2 (Progressive Disclosure): Bestimmungs-Probe & Merkhilfe
    if (th.probe) {
      const openAttr = state.teacherMode ? "open" : "";
      innerHtml += `
        <details class="disclosure-panel" ${openAttr}>
          <summary>Bestimmungs-Probe & Merkhilfe anzeigen</summary>
          <div class="disclosure-body">
            ${escapeHtml(th.probe).replace(/\n/g, "<br>")}
          </div>
        </details>
      `;
    }

    // Layer 2 (Progressive Disclosure): Style Comparison & Context Examples
    const hasStyle = Boolean(th.styleComparison);
    const hasExamples = Array.isArray(th.examples) && th.examples.length > 0;
    if (hasStyle || hasExamples) {
      const openAttr = state.teacherMode || (!th.table && !th.felderDemos) ? "open" : "";
      let extraBody = "";
      if (hasStyle) {
        extraBody += `
          <div class="style-comparison-grid">
            <div class="style-col-weak">
              <span class="style-col-label">${escapeHtml(th.styleComparison.weakTitle)}</span>
              <div>${escapeHtml(th.styleComparison.weakText)}</div>
            </div>
            <div class="style-col-strong">
              <span class="style-col-label">${escapeHtml(th.styleComparison.strongTitle)}</span>
              <div>${escapeHtml(th.styleComparison.strongText)}</div>
            </div>
          </div>
        `;
      }
      if (hasExamples) {
        extraBody += `<ul style="margin: 0.4rem 0 0 1.2rem;">`;
        th.examples.forEach((e) => {
          extraBody += `<li style="margin-bottom: 0.25rem;">${escapeHtml(e.text)}</li>`;
        });
        extraBody += `</ul>`;
      }

      innerHtml += `
        <details class="disclosure-panel" ${openAttr}>
          <summary>${hasStyle ? "Stil-Gegenüberstellung & Beispiele anzeigen" : "Beispielsätze anzeigen"}</summary>
          <div class="disclosure-body">
            ${extraBody}
          </div>
        </details>
      `;
    }

    return `
      <div class="card" id="card-${escapeHtml(th.id)}">
        <div class="card-header">
          <div>
            <div class="teacher-only-flex" style="gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge ${lvMeta.badgeClass}">${escapeHtml(lvMeta.short)}</span>
              ${trackBadges}
            </div>
            <h2 class="card-title">${escapeHtml(th.title)}</h2>
          </div>
          <div class="card-actions teacher-only-flex no-print">
            <button type="button" class="btn btn-sm btn-copy-item" data-type="theory" data-id="${escapeHtml(th.id)}" data-module="${escapeHtml(moduleId)}">
              Kopieren
            </button>
            <button type="button" class="btn btn-sm ${inCart ? "btn-primary" : ""} btn-cart-toggle" data-type="theory" data-id="${escapeHtml(th.id)}" data-module="${escapeHtml(moduleId)}">
              ${inCart ? "Im Arbeitsblatt" : "+ Arbeitsblatt"}
            </button>
          </div>
        </div>
        ${innerHtml}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Interactive Feldermodell-Labor
     ------------------------------------------------------------------------ */
  const LABOR_PRESETS = [
    {
      label: "Aussagesatz (Verbzweitstellung) mit Perfekt-Satzklammer",
      vf: "Die neue Schülerin",
      lsk: "hat",
      mf: "heute im Unterricht einen Text",
      rsk: "geschrieben.",
      nf: ""
    },
    {
      label: "Aussagesatz nach Umstellprobe (Zeitangabe im Vorfeld)",
      vf: "Am Vormittag",
      lsk: "kontrolliert",
      mf: "die Fachkraft sorgfältig die Ergebnisse",
      rsk: "nach.",
      nf: ""
    },
    {
      label: "Entscheidungsfrage (Verberststellung – Vorfeld bleibt leer)",
      vf: "",
      lsk: "Darf",
      mf: "die Gruppe nach der Pause das Experiment",
      rsk: "durchführen?",
      nf: ""
    },
    {
      label: "Eingeleiteter Nebensatz (Verbletztstellung – Subjunktor in LSK)",
      vf: "",
      lsk: "weil",
      mf: "wasserlösliche Vitamine beim langen Kochen leicht",
      rsk: "zerstört werden.",
      nf: ""
    },
    {
      label: "Satzgefüge (Nebensatz im Vorfeld + Infinitivsatz im Nachfeld)",
      vf: "Obwohl die Aufgabe anspruchsvoll war,",
      lsk: "löste",
      mf: "die Klasse das Problem gemeinsam",
      rsk: "—",
      nf: "um Zeit zu sparen."
    }
  ];

  function renderFelderLabor() {
    const optionsHtml = LABOR_PRESETS.map(
      (p, idx) => `<option value="${idx}">${escapeHtml(p.label)}</option>`
    ).join("");
    const p0 = LABOR_PRESETS[0];

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Feldermodell-Labor: Sätze zerlegen & Umstellprobe testen</h2>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.2rem;">
              Wähle einen Beispielsatz oder trage eigene Satzteile in die fünf Felder ein.
            </p>
          </div>
        </div>

        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; align-items: center; margin-bottom: 1rem;">
          <select id="labor-preset-select" class="control-select" style="flex: 1; min-width: 240px;">
            ${optionsHtml}
          </select>
          <button type="button" class="btn btn-sm" id="btn-labor-clear">Leeren</button>
          <button type="button" class="btn btn-sm teacher-only-inline" id="btn-labor-copy">Tabelle kopieren</button>
        </div>

        <div class="felder-builder-row">
          <div class="felder-slot col-vf">
            <div class="felder-slot-header">1. Vorfeld (VF)<br><small>max. 1 Satzglied</small></div>
            <input type="text" id="labor-vf" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.vf)}" placeholder="z. B. Heute">
          </div>
          <div class="felder-slot col-lsk">
            <div class="felder-slot-header">2. Linke Klammer (LSK)<br><small>Verb / Subjunktor</small></div>
            <input type="text" id="labor-lsk" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.lsk)}" placeholder="z. B. hat / weil">
          </div>
          <div class="felder-slot col-mf">
            <div class="felder-slot-header">3. Mittelfeld (MF)<br><small>Satzglieder</small></div>
            <input type="text" id="labor-mf" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.mf)}" placeholder="Satzglieder">
          </div>
          <div class="felder-slot col-rsk">
            <div class="felder-slot-header">4. Rechte Klammer (RSK)<br><small>Verbteil</small></div>
            <input type="text" id="labor-rsk" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.rsk)}" placeholder="z. B. geschrieben.">
          </div>
          <div class="felder-slot col-nf">
            <div class="felder-slot-header">5. Nachfeld (NF)<br><small>Nebensatz / Vergleich</small></div>
            <input type="text" id="labor-nf" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.nf)}" placeholder="Optional">
          </div>
        </div>

        <div id="labor-live-diagnosis" class="rule-box" style="margin-top: 0.75rem; margin-bottom: 0;"></div>
      </div>
    `;
  }

  function bindFelderLaborEvents() {
    const presetSel = document.getElementById("labor-preset-select");
    if (!presetSel) return;

    const vfEl = document.getElementById("labor-vf");
    const lskEl = document.getElementById("labor-lsk");
    const mfEl = document.getElementById("labor-mf");
    const rskEl = document.getElementById("labor-rsk");
    const nfEl = document.getElementById("labor-nf");
    const diagEl = document.getElementById("labor-live-diagnosis");

    function updateDiagnosis() {
      const vf = vfEl.value.trim();
      const lsk = lskEl.value.trim();
      const mf = mfEl.value.trim();
      const rsk = rskEl.value.trim() === "—" ? "" : rskEl.value.trim();
      const nf = nfEl.value.trim();

      const fullSentence = [vf, lsk, mf, rsk, nf].filter(Boolean).join(" ");
      const subjunktorList = ["weil", "dass", "obwohl", "wenn", "als", "damit", "sodass", "ob", "während", "bevor", "nachdem", "falls", "sofern", "indem"];
      const lskLower = lsk.replace(/[,]/g, "").trim().toLowerCase();

      let typeDesc = "";
      if (!lsk && !rsk) {
        typeDesc = "Trage ein Verb in die Linke oder Rechte Satzklammer ein.";
      } else if (!vf && subjunktorList.includes(lskLower)) {
        typeDesc = "<strong>Verbletztstellung (VL – Eingeleiteter Nebensatz):</strong> Das Vorfeld ist leer, das Einleitungswort („" + escapeHtml(lsk) + "“) besetzt die Linke Satzklammer, alle Verben stehen in der Rechten Satzklammer.";
      } else if (!vf && lsk) {
        typeDesc = "<strong>Verberststellung (V1 – Entscheidungsfrage / Aufforderung):</strong> Das Vorfeld ist leer, der Satz beginnt mit dem gebeugten Verb in der Linken Satzklammer.";
      } else {
        typeDesc = "<strong>Verbzweitstellung (V2 – Aussagesatz / W-Frage):</strong> Das Vorfeld ist besetzt („" + escapeHtml(vf) + "“), direkt danach folgt das gebeugte Verb („" + escapeHtml(lsk) + "“) in der Linken Satzklammer.";
      }

      diagEl.innerHTML = `
        <div style="margin-bottom: 0.25rem;"><strong>Satz:</strong> „${escapeHtml(fullSentence)}“</div>
        <div>${typeDesc}</div>
      `;
    }

    presetSel.addEventListener("change", () => {
      const p = LABOR_PRESETS[Number(presetSel.value)];
      if (!p) return;
      vfEl.value = p.vf;
      lskEl.value = p.lsk;
      mfEl.value = p.mf;
      rskEl.value = p.rsk;
      nfEl.value = p.nf;
      updateDiagnosis();
    });

    [vfEl, lskEl, mfEl, rskEl, nfEl].forEach((el) => {
      el.addEventListener("input", updateDiagnosis);
    });

    const clearBtn = document.getElementById("btn-labor-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        vfEl.value = "";
        lskEl.value = "";
        mfEl.value = "";
        rskEl.value = "";
        nfEl.value = "";
        updateDiagnosis();
      });
    }

    const copyBtn = document.getElementById("btn-labor-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const md = [
          "| Vorfeld (VF) | Linke Satzklammer (LSK) | Mittelfeld (MF) | Rechte Satzklammer (RSK) | Nachfeld (NF) |",
          "| --- | --- | --- | --- | --- |",
          `| ${vfEl.value.trim() || "—"} | ${lskEl.value.trim() || "—"} | ${mfEl.value.trim() || "—"} | ${rskEl.value.trim() || "—"} | ${nfEl.value.trim() || "—"} |`
        ].join("\n");
        navigator.clipboard.writeText(md).then(() => {
          showToast("Feldermodell-Tabelle kopiert.");
        });
      });
    }

    updateDiagnosis();
  }

  /* ------------------------------------------------------------------------
     Interactive Exercise Card Rendering
     ------------------------------------------------------------------------ */
  function renderExerciseCard(ex, moduleId) {
    const lvMeta = getLevelMeta(ex.level);
    const isSolved = Boolean(state.solvedExercises[ex.id]);
    const inCart = state.worksheetCart.some((c) => c.id === ex.id);
    const trackBadges = (ex.tracks || [])
      .map((t) => `<span class="badge badge-track">${escapeHtml(t)}</span>`)
      .join(" ");

    let bodyHtml = "";

    if (ex.type === "token_classify") {
      bodyHtml += `<div class="sentence-box">„${escapeHtml(ex.sentence)}“</div>`;
      bodyHtml += `<div class="table-responsive"><table class="data-table"><thead><tr><th>Wort / Satzbaustein</th><th>Bestimmung</th></tr></thead><tbody>`;
      ex.tokens.forEach((tk, idx) => {
        const opts = tk.options
          .map((o) => {
            const sel = state.showAllSolutions && o === tk.answer ? "selected" : "";
            return `<option value="${escapeHtml(o)}" ${sel}>${escapeHtml(o)}</option>`;
          })
          .join("");
        bodyHtml += `
          <tr>
            <td><strong>„${escapeHtml(tk.word)}“</strong></td>
            <td>
              <select class="exercise-select ex-token-select" data-idx="${idx}" style="width: 100%; max-width: 420px;">
                <option value="">— Auswählen —</option>
                ${opts}
              </select>
            </td>
          </tr>
        `;
      });
      bodyHtml += `</tbody></table></div>`;
    } else if (ex.type === "cloze_task") {
      bodyHtml += `<div style="display: flex; flex-direction: column; gap: 0.75rem; margin: 0.85rem 0;">`;
      ex.items.forEach((it, idx) => {
        const opts = it.options
          .map((o) => {
            const sel = state.showAllSolutions && o === it.answer ? "selected" : "";
            return `<option value="${escapeHtml(o)}" ${sel}>${escapeHtml(o)}</option>`;
          })
          .join("");
        bodyHtml += `
          <div class="sentence-box" style="margin-bottom: 0; font-size: 0.98rem;">
            ${escapeHtml(it.textBefore)}
            <select class="exercise-select ex-cloze-select" data-idx="${idx}" style="margin: 0 0.35rem;">
              <option value="">— Auswahl —</option>
              ${opts}
            </select>
            ${escapeHtml(it.textAfter)}
          </div>
        `;
      });
      bodyHtml += `</div>`;
    } else if (ex.type === "choice_task") {
      bodyHtml += `<div class="mc-options">`;
      ex.options.forEach((opt, idx) => {
        const isCorrectAns = opt === ex.answer;
        const preClass = state.showAllSolutions && isCorrectAns ? "correct selected" : "";
        bodyHtml += `
          <button type="button" class="mc-option-btn ${preClass}" data-idx="${idx}" data-val="${escapeHtml(opt)}">
            ${escapeHtml(opt)}
          </button>
        `;
      });
      bodyHtml += `</div>`;
    } else if (ex.type === "feldermodell_task") {
      bodyHtml += `<div class="sentence-box">„${escapeHtml(ex.sentence)}“</div>`;
      const fieldMeta = [
        { key: "vf", label: "1. Vorfeld (VF)", cls: "col-vf" },
        { key: "lsk", label: "2. Linke Klammer (LSK)", cls: "col-lsk" },
        { key: "mf", label: "3. Mittelfeld (MF)", cls: "col-mf" },
        { key: "rsk", label: "4. Rechte Klammer (RSK)", cls: "col-rsk" },
        { key: "nf", label: "5. Nachfeld (NF)", cls: "col-nf" }
      ];
      bodyHtml += `<div class="felder-builder-row">`;
      fieldMeta.forEach((fm) => {
        const fObj = ex.fields[fm.key];
        const opts = fObj.options
          .map((o) => {
            const sel = state.showAllSolutions && o === fObj.answer ? "selected" : "";
            return `<option value="${escapeHtml(o)}" ${sel}>${escapeHtml(o)}</option>`;
          })
          .join("");
        bodyHtml += `
          <div class="felder-slot ${fm.cls}">
            <div class="felder-slot-header">${fm.label}</div>
            <select class="exercise-select ex-field-select" data-field="${fm.key}" style="width: 100%; font-size: 0.85rem;">
              <option value="">— Wählen —</option>
              ${opts}
            </select>
          </div>
        `;
      });
      bodyHtml += `</div>`;

      const stOpts = ex.sentenceTypeOptions
        .map((o) => {
          const sel = state.showAllSolutions && o === ex.sentenceTypeAnswer ? "selected" : "";
          return `<option value="${escapeHtml(o)}" ${sel}>${escapeHtml(o)}</option>`;
        })
        .join("");

      bodyHtml += `
        <div style="margin-top: 0.65rem; display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
          <strong>Stellungstyp des Satzes:</strong>
          <select class="exercise-select ex-sentencetype-select" style="min-width: 260px;">
            <option value="">— Satztyp auswählen —</option>
            ${stOpts}
          </select>
        </div>
      `;
    } else if (ex.type === "morphology_task") {
      bodyHtml += `<div style="display: flex; flex-direction: column; gap: 0.75rem; margin: 0.85rem 0;">`;
      ex.items.forEach((it, idx) => {
        const opts = it.options
          .map((o) => {
            const sel = state.showAllSolutions && o === it.answer ? "selected" : "";
            return `<option value="${escapeHtml(o)}" ${sel}>${escapeHtml(o)}</option>`;
          })
          .join("");
        bodyHtml += `
          <div class="sentence-box" style="margin-bottom: 0; font-size: 0.96rem;">
            <div style="font-weight: 700; color: var(--primary); margin-bottom: 0.25rem;">${escapeHtml(it.stem)}</div>
            <div style="margin-bottom: 0.45rem;">${escapeHtml(it.task)}</div>
            <select class="exercise-select ex-morph-select" data-idx="${idx}" style="width: 100%; max-width: 520px;">
              <option value="">— Bedeutung / Bildung wählen —</option>
              ${opts}
            </select>
          </div>
        `;
      });
      bodyHtml += `</div>`;
    }

    return `
      <div class="exercise-card ${isSolved ? "solved" : ""}" id="ex-${escapeHtml(ex.id)}" data-ex-id="${escapeHtml(ex.id)}" data-module="${escapeHtml(moduleId)}" data-level="${ex.level}">
        <div class="card-header">
          <div>
            <div class="teacher-only-flex" style="gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge ${lvMeta.badgeClass}">${escapeHtml(lvMeta.short)}</span>
              ${trackBadges}
            </div>
            <h2 class="card-title">Übung: ${escapeHtml(ex.title)}</h2>
          </div>
          <div class="card-actions no-print">
            ${
              isSolved
                ? `<span style="font-size: 0.8rem; font-weight: 600; color: var(--success);">Gelöst</span>`
                : ""
            }
            <div class="teacher-only-flex" style="gap: 0.4rem;">
              <button type="button" class="btn btn-sm btn-copy-item" data-type="exercise" data-id="${escapeHtml(ex.id)}" data-module="${escapeHtml(moduleId)}">
                Kopieren
              </button>
              <button type="button" class="btn btn-sm ${inCart ? "btn-primary" : ""} btn-cart-toggle" data-type="exercise" data-id="${escapeHtml(ex.id)}" data-module="${escapeHtml(moduleId)}">
                ${inCart ? "Im Arbeitsblatt" : "+ Arbeitsblatt"}
              </button>
            </div>
          </div>
        </div>

        <p class="exercise-prompt">${escapeHtml(ex.prompt).replace(/\n/g, "<br>")}</p>
        ${bodyHtml}

        <div class="no-print" style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1.15rem;">
          <button type="button" class="btn btn-primary btn-check-exercise">Überprüfen</button>
          <button type="button" class="btn btn-hint-exercise">Tipp anzeigen</button>
          <button type="button" class="btn btn-solve-exercise">Lösung zeigen</button>
        </div>

        <div class="feedback-box hint ex-hint-box">
          <strong>Tipp / Probe:</strong> ${escapeHtml(ex.hint)}
        </div>
        <div class="feedback-box ex-result-box ${state.showAllSolutions ? "visible success" : ""}">
          ${state.showAllSolutions ? `<strong>Erklärung:</strong> ${escapeHtml(ex.explanation)}` : ""}
        </div>
      </div>
    `;
  }

  function bindExerciseEvents(container) {
    container.querySelectorAll(".exercise-card").forEach((card) => {
      const exId = card.getAttribute("data-ex-id");
      const modId = card.getAttribute("data-module");
      const exLevel = Number(card.getAttribute("data-level") || 1);
      const mod = window.SK_DATA.modules[modId];
      if (!mod || !Array.isArray(mod.exercises)) return;
      const ex = mod.exercises.find((e) => e.id === exId);
      if (!ex) return;

      if (ex.type === "choice_task") {
        const btns = card.querySelectorAll(".mc-option-btn");
        btns.forEach((b) => {
          b.addEventListener("click", () => {
            btns.forEach((other) => other.classList.remove("selected", "correct", "wrong"));
            b.classList.add("selected");
          });
        });
      }

      const hintBtn = card.querySelector(".btn-hint-exercise");
      const hintBox = card.querySelector(".ex-hint-box");
      if (hintBtn && hintBox) {
        hintBtn.addEventListener("click", () => {
          hintBox.classList.toggle("visible");
        });
      }

      const solveBtn = card.querySelector(".btn-solve-exercise");
      const resBox = card.querySelector(".ex-result-box");
      if (solveBtn && resBox) {
        solveBtn.addEventListener("click", () => {
          if (ex.type === "token_classify") {
            card.querySelectorAll(".ex-token-select").forEach((sel) => {
              const idx = Number(sel.getAttribute("data-idx"));
              sel.value = ex.tokens[idx].answer;
              sel.style.borderColor = "var(--success)";
            });
          } else if (ex.type === "cloze_task") {
            card.querySelectorAll(".ex-cloze-select").forEach((sel) => {
              const idx = Number(sel.getAttribute("data-idx"));
              sel.value = ex.items[idx].answer;
              sel.style.borderColor = "var(--success)";
            });
          } else if (ex.type === "choice_task") {
            card.querySelectorAll(".mc-option-btn").forEach((b) => {
              b.classList.remove("selected", "wrong");
              if (b.getAttribute("data-val") === ex.answer) {
                b.classList.add("correct", "selected");
              }
            });
          } else if (ex.type === "feldermodell_task") {
            card.querySelectorAll(".ex-field-select").forEach((sel) => {
              const fk = sel.getAttribute("data-field");
              sel.value = ex.fields[fk].answer;
              sel.style.borderColor = "var(--success)";
            });
            const stSel = card.querySelector(".ex-sentencetype-select");
            if (stSel) {
              stSel.value = ex.sentenceTypeAnswer;
              stSel.style.borderColor = "var(--success)";
            }
          } else if (ex.type === "morphology_task") {
            card.querySelectorAll(".ex-morph-select").forEach((sel) => {
              const idx = Number(sel.getAttribute("data-idx"));
              sel.value = ex.items[idx].answer;
              sel.style.borderColor = "var(--success)";
            });
          }

          resBox.className = "feedback-box ex-result-box visible success";
          resBox.innerHTML = `<strong>Musterlösung & Erklärung:</strong> ${escapeHtml(ex.explanation)}`;
        });
      }

      const checkBtn = card.querySelector(".btn-check-exercise");
      if (checkBtn && resBox) {
        checkBtn.addEventListener("click", () => {
          let allCorrect = true;
          let correctCount = 0;
          let totalCount = 0;

          if (ex.type === "token_classify") {
            totalCount = ex.tokens.length;
            card.querySelectorAll(".ex-token-select").forEach((sel) => {
              const idx = Number(sel.getAttribute("data-idx"));
              const isRight = sel.value === ex.tokens[idx].answer;
              sel.style.borderColor = isRight ? "var(--success)" : "var(--danger)";
              if (isRight) correctCount++;
              else allCorrect = false;
            });
          } else if (ex.type === "cloze_task") {
            totalCount = ex.items.length;
            card.querySelectorAll(".ex-cloze-select").forEach((sel) => {
              const idx = Number(sel.getAttribute("data-idx"));
              const isRight = sel.value === ex.items[idx].answer;
              sel.style.borderColor = isRight ? "var(--success)" : "var(--danger)";
              if (isRight) correctCount++;
              else allCorrect = false;
            });
          } else if (ex.type === "choice_task") {
            totalCount = 1;
            const selectedBtn = card.querySelector(".mc-option-btn.selected");
            if (!selectedBtn) {
              allCorrect = false;
            } else {
              const val = selectedBtn.getAttribute("data-val");
              if (val === ex.answer) {
                selectedBtn.classList.add("correct");
                correctCount = 1;
              } else {
                selectedBtn.classList.add("wrong");
                allCorrect = false;
              }
            }
          } else if (ex.type === "feldermodell_task") {
            totalCount = 6;
            card.querySelectorAll(".ex-field-select").forEach((sel) => {
              const fk = sel.getAttribute("data-field");
              const isRight = sel.value === ex.fields[fk].answer;
              sel.style.borderColor = isRight ? "var(--success)" : "var(--danger)";
              if (isRight) correctCount++;
              else allCorrect = false;
            });
            const stSel = card.querySelector(".ex-sentencetype-select");
            if (stSel) {
              const isStRight = stSel.value === ex.sentenceTypeAnswer;
              stSel.style.borderColor = isStRight ? "var(--success)" : "var(--danger)";
              if (isStRight) correctCount++;
              else allCorrect = false;
            }
          } else if (ex.type === "morphology_task") {
            totalCount = ex.items.length;
            card.querySelectorAll(".ex-morph-select").forEach((sel) => {
              const idx = Number(sel.getAttribute("data-idx"));
              const isRight = sel.value === ex.items[idx].answer;
              sel.style.borderColor = isRight ? "var(--success)" : "var(--danger)";
              if (isRight) correctCount++;
              else allCorrect = false;
            });
          }

          if (allCorrect) {
            state.solvedExercises[ex.id] = true;
            saveState();
            card.classList.add("solved");
            resBox.className = "feedback-box ex-result-box visible success";

            let nextStageHtml = "";
            if (exLevel < 4 && state.selectedLevel !== "all") {
              const nextLvMeta = getLevelMeta(exLevel + 1);
              nextStageHtml = `
                <div class="next-stage-banner no-print">
                  <span>Stufe ${exLevel} erfolgreich abgeschlossen.</span>
                  <button type="button" class="btn btn-sm btn-success btn-advance-level" data-next-level="${exLevel + 1}">
                    Weiter zu ${escapeHtml(nextLvMeta.short)}
                  </button>
                </div>
              `;
            }

            resBox.innerHTML = `<strong>Richtig gelöst (${correctCount}/${totalCount}).</strong><br>${escapeHtml(ex.explanation)}${nextStageHtml}`;

            const advBtn = resBox.querySelector(".btn-advance-level");
            if (advBtn) {
              advBtn.addEventListener("click", () => {
                state.selectedLevel = advBtn.getAttribute("data-next-level");
                saveState();
                renderAll();
                window.scrollTo({ top: 0, behavior: "smooth" });
              });
            }

            renderSidebar();
          } else {
            resBox.className = "feedback-box ex-result-box visible error";
            resBox.innerHTML = `<strong>Noch nicht ganz (${correctCount} von ${totalCount} richtig).</strong> Überprüfe die rot markierten Felder oder klicke auf „Tipp anzeigen“.`;
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Aufsatztrainer Card Rendering (Focused Master-Detail & Progressive Disclosure)
     ------------------------------------------------------------------------ */
  function renderGenreCard(g) {
    const lvMeta = getLevelMeta(g.level);
    const inCart = state.worksheetCart.some((c) => c.id === g.id);

    const rulesHtml = g.rules
      .map((r) => `<li style="margin-bottom: 0.4rem;">${escapeHtml(r).replace(/\n/g, "<br>")}</li>`)
      .join("");

    const structRows = g.structureTable.rows
      .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
      .join("");

    const styleHtml = (g.styleComparisons || [])
      .map(
        (sc) => `
        <div>
          <div style="font-weight: 600; font-size: 0.9rem; margin-bottom: 0.4rem;">${escapeHtml(sc.aspect)}</div>
          <div class="style-comparison-grid">
            <div class="style-col-weak">
              <span class="style-col-label">Alltagssprachlich / Fehlerhaft</span>
              <div>„${escapeHtml(sc.weak).replace(/\n/g, "<br>")}“</div>
            </div>
            <div class="style-col-strong">
              <span class="style-col-label">Zielformulierung</span>
              <div>„${escapeHtml(sc.strong).replace(/\n/g, "<br>")}“</div>
            </div>
          </div>
          <div style="font-size: 0.86rem; color: var(--text-secondary); margin-top: 0.35rem;">
            <strong>Erklärung:</strong> ${escapeHtml(sc.reason)}
          </div>
        </div>
      `
      )
      .join("");

    const checklistHtml = (g.checklist || [])
      .map((itemText, idx) => {
        const chkId = `${g.id}-chk-${idx}`;
        const isChecked = Boolean(state.checkedChecklists[chkId]);
        return `
          <label class="checklist-item">
            <input type="checkbox" class="genre-checklist-cb" data-chk-id="${escapeHtml(chkId)}" ${isChecked ? "checked" : ""}>
            <span>${escapeHtml(itemText)}</span>
          </label>
        `;
      })
      .join("");

    return `
      <div class="card" id="genre-${escapeHtml(g.id)}">
        <div class="card-header">
          <div>
            <div class="teacher-only-flex" style="gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge ${lvMeta.badgeClass}">${escapeHtml(lvMeta.short)}</span>
              <span class="badge badge-track">${escapeHtml(g.badgeTrack)}</span>
            </div>
            <h2 class="card-title">${escapeHtml(g.title)}</h2>
          </div>
          <div class="card-actions teacher-only-flex no-print">
            <button type="button" class="btn btn-sm btn-copy-item" data-type="genre" data-id="${escapeHtml(g.id)}" data-module="aufsatztrainer">
              Kopieren
            </button>
            <button type="button" class="btn btn-sm ${inCart ? "btn-primary" : ""} btn-cart-toggle" data-type="genre" data-id="${escapeHtml(g.id)}" data-module="aufsatztrainer">
              ${inCart ? "Im Arbeitsblatt" : "+ Arbeitsblatt"}
            </button>
          </div>
        </div>

        <!-- Layer 1: Steckbrief & Grundregeln -->
        <div class="rule-box">
          <strong>Zeitform (Tempus):</strong> ${escapeHtml(g.profile.tempus)}<br>
          <strong>Sprachstil:</strong> ${escapeHtml(g.profile.stil)}
        </div>

        <div style="margin: 1rem 0 1.25rem;">
          <h3 style="font-size: 0.98rem; font-weight: 700; margin-bottom: 0.45rem;">Grundregeln</h3>
          <ul style="margin-left: 1.25rem; font-size: 0.94rem;">
            ${rulesHtml}
          </ul>
        </div>

        <!-- Layer 2 (Progressive Disclosure): Bauplan, Stil-Vergleich, Checkliste -->
        <details class="disclosure-panel" open>
          <summary>Bauplan & Formulierungshilfen (Einleitung – Hauptteil – Schluss)</summary>
          <div class="disclosure-body">
            <div class="table-responsive" style="margin: 0;">
              <table class="data-table">
                <thead>
                  <tr>${g.structureTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>${structRows}</tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="disclosure-panel" ${state.teacherMode ? "open" : ""}>
          <summary>Stil-Gegenüberstellung: Schwach vs. Stark</summary>
          <div class="disclosure-body">
            ${styleHtml}
          </div>
        </details>

        <details class="disclosure-panel" open>
          <summary>Checkliste zur Selbstkontrolle</summary>
          <div class="disclosure-body">
            ${checklistHtml}
          </div>
        </details>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Module Page Rendering (Low Cognitive Load, Focused per Level)
     ------------------------------------------------------------------------ */
  function renderModulePage(moduleId) {
    const mod = window.SK_DATA.modules[moduleId];
    if (!mod) {
      renderDashboard();
      return;
    }

    const isAufsatz = moduleId === "aufsatztrainer";
    const isFelder = moduleId === "feldermodell";

    const filteredTheory = (mod.theory || []).filter(matchesFilters);
    const filteredGenres = state.showAllGenres
      ? mod.genres || []
      : (mod.genres || []).filter(matchesFilters);
    const filteredExercises = (mod.exercises || []).filter(matchesFilters);

    let html = `
      <div class="module-header">
        <div>
          <h1 class="module-title">${escapeHtml(mod.title)}</h1>
          <p class="module-desc">${escapeHtml(mod.description)}</p>
        </div>
        <div class="teacher-only no-print">
          <button type="button" class="btn btn-primary btn-sm" id="btn-module-worksheet">
            Arbeitsblatt für diese Auswahl erstellen
          </button>
        </div>
      </div>

      <!-- Clean Sub-Tabs without distracting counters -->
      <div class="module-tabs no-print">
        <button type="button" class="module-tab ${state.currentTab === "all" ? "active" : ""}" data-tab="all">
          Erklärung & Übung
        </button>
        <button type="button" class="module-tab ${state.currentTab === "theory" ? "active" : ""}" data-tab="theory">
          ${isAufsatz ? "Textarten & Checklisten" : "Nur Erklärung"}
        </button>
        <button type="button" class="module-tab ${state.currentTab === "exercises" ? "active" : ""}" data-tab="exercises">
          ${isAufsatz ? "Wissens-Check" : "Nur Übung"}
        </button>
        ${
          isFelder
            ? `<button type="button" class="module-tab ${state.currentTab === "labor" ? "active" : ""}" data-tab="labor">
                Feldermodell-Labor
              </button>`
            : ""
        }
      </div>
    `;

    if (isFelder && state.currentTab === "labor") {
      html += renderFelderLabor();
    } else if (isAufsatz && (state.currentTab === "all" || state.currentTab === "theory")) {
      // Focused Master-Detail Selector for Aufsatztrainer so only 1 Genre is shown at a time in Student View
      if (filteredGenres.length > 0) {
        const validSelected = filteredGenres.find((g) => g.id === state.selectedGenreId) || filteredGenres[0];
        state.selectedGenreId = validSelected.id;

        html += `
          <div class="no-print" style="margin-bottom: 1.25rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">
              <span style="font-size: 0.82rem; font-weight: 600; color: var(--text-secondary);">Wähle eine Textart:</span>
              <button type="button" class="btn-teacher-toggle" id="btn-toggle-all-genres" style="font-size: 0.78rem; padding: 0.2rem 0.5rem;">
                ${state.showAllGenres ? "Nur aktuelle Stufe zeigen" : "Alle " + (mod.genres || []).length + " Themen anzeigen"}
              </button>
            </div>
            <div class="genre-selector-bar">
              ${filteredGenres
                .map(
                  (g) => `
                  <button type="button" class="genre-pill-btn ${g.id === state.selectedGenreId ? "active" : ""}" data-genre-id="${escapeHtml(g.id)}">
                    ${escapeHtml(g.title.replace(/^\d+\.\s*/, ""))}
                  </button>
                `
                )
                .join("")}
            </div>
          </div>
        `;

        html += renderGenreCard(validSelected);
      }

      if (state.currentTab === "all") {
        filteredExercises.forEach((ex) => {
          html += renderExerciseCard(ex, moduleId);
        });
      }
    } else {
      // Standard Grammar & Sprachbildung Modules
      if (state.currentTab === "all" || state.currentTab === "theory") {
        filteredTheory.forEach((th) => {
          html += renderTheoryCard(th, moduleId);
        });
      }
      if (isFelder && state.currentTab === "all") {
        html += `
          <details class="disclosure-panel no-print" style="margin-bottom: 1.5rem;">
            <summary>Eigenen Satz im Feldermodell-Labor testen</summary>
            <div class="disclosure-body" style="padding: 1rem 0 0;">
              ${renderFelderLabor()}
            </div>
          </details>
        `;
      }
      if (state.currentTab === "all" || state.currentTab === "exercises") {
        filteredExercises.forEach((ex) => {
          html += renderExerciseCard(ex, moduleId);
        });
      }
    }

    const container = document.getElementById("main-content");
    container.innerHTML = html;

    // Sub-tab clicks
    container.querySelectorAll(".module-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        state.currentTab = tabBtn.getAttribute("data-tab");
        renderModulePage(moduleId);
      });
    });

    // Genre selector pills in Aufsatztrainer
    container.querySelectorAll(".genre-pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedGenreId = btn.getAttribute("data-genre-id");
        renderModulePage(moduleId);
      });
    });

    const toggleAllGenresBtn = document.getElementById("btn-toggle-all-genres");
    if (toggleAllGenresBtn) {
      toggleAllGenresBtn.addEventListener("click", () => {
        state.showAllGenres = !state.showAllGenres;
        renderModulePage(moduleId);
      });
    }

    // Worksheet button
    const wsBtn = document.getElementById("btn-module-worksheet");
    if (wsBtn && window.SK_TEACHER) {
      wsBtn.addEventListener("click", () => {
        window.SK_TEACHER.openWorksheetForModule(moduleId);
      });
    }

    // Checklist persistence
    container.querySelectorAll(".genre-checklist-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        const chkId = cb.getAttribute("data-chk-id");
        if (cb.checked) state.checkedChecklists[chkId] = true;
        else delete state.checkedChecklists[chkId];
        saveState();
      });
    });

    // Teacher copy & cart buttons
    container.querySelectorAll(".btn-copy-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.SK_TEACHER) {
          window.SK_TEACHER.copySingleItem(
            btn.getAttribute("data-type"),
            btn.getAttribute("data-id"),
            btn.getAttribute("data-module")
          );
        }
      });
    });

    container.querySelectorAll(".btn-cart-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const itemType = btn.getAttribute("data-type");
        const itemId = btn.getAttribute("data-id");
        const modId = btn.getAttribute("data-module");
        toggleCartItem(itemType, itemId, modId);
      });
    });

    if (isFelder) {
      bindFelderLaborEvents();
    }

    bindExerciseEvents(container);
  }

  function toggleCartItem(type, id, moduleId) {
    const idx = state.worksheetCart.findIndex((c) => c.id === id);
    if (idx >= 0) {
      state.worksheetCart.splice(idx, 1);
      showToast("Aus dem Arbeitsblatt entfernt.");
    } else {
      state.worksheetCart.push({ type, id, moduleId });
      showToast("Zum Arbeitsblatt hinzugefügt.");
    }
    saveState();
    renderAll();
  }

  /* ------------------------------------------------------------------------
     Master Render & Global Event Initialization
     ------------------------------------------------------------------------ */
  function renderAll() {
    syncTopbarControls();
    renderSidebar();
    if (state.currentModule === "dashboard") {
      renderDashboard();
    } else {
      renderModulePage(state.currentModule);
    }
  }

  function initGlobalEvents() {
    document.querySelectorAll(".level-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedLevel = btn.getAttribute("data-level");
        saveState();
        renderAll();
      });
    });

    const teacherBtn = document.getElementById("btn-toggle-teacher");
    if (teacherBtn) {
      teacherBtn.addEventListener("click", () => {
        state.teacherMode = !state.teacherMode;
        if (!state.teacherMode) {
          // Return to clean single-level focus when leaving teacher mode
          if (state.selectedLevel === "all") state.selectedLevel = "1";
          state.selectedTrack = "all";
          state.showAllSolutions = false;
        }
        saveState();
        renderAll();
      });
    }

    const presBtn = document.getElementById("btn-toggle-presentation");
    if (presBtn) {
      presBtn.addEventListener("click", () => {
        state.presentationMode = !state.presentationMode;
        renderAll();
      });
    }

    const solBtn = document.getElementById("btn-toggle-all-solutions");
    if (solBtn) {
      solBtn.addEventListener("click", () => {
        state.showAllSolutions = !state.showAllSolutions;
        renderAll();
      });
    }

    document.querySelectorAll(".track-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const tr = pill.getAttribute("data-track");
        state.selectedTrack = tr;
        if (tr !== "all" && window.SK_DATA.meta.tracks[tr]) {
          // Show all levels belonging to this track
          state.selectedLevel = "all";
        }
        saveState();
        renderAll();
      });
    });

    const openWsBtn = document.getElementById("btn-open-worksheet-modal");
    if (openWsBtn) {
      openWsBtn.addEventListener("click", () => {
        if (window.SK_TEACHER) {
          window.SK_TEACHER.openWorksheetModal();
        }
      });
    }

    const sbExportBtn = document.getElementById("sidebar-export-btn");
    if (sbExportBtn) sbExportBtn.addEventListener("click", exportProgressJSON);

    const sbImportInput = document.getElementById("sidebar-import-input");
    const sbImportBtn = document.getElementById("sidebar-import-btn");
    if (sbImportBtn && sbImportInput) {
      sbImportBtn.addEventListener("click", () => sbImportInput.click());
      sbImportInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          importProgressJSON(e.target.files[0]);
          e.target.value = "";
        }
      });
    }
  }

  function init() {
    loadState();
    initGlobalEvents();
    renderAll();
  }

  return {
    state,
    init,
    renderAll,
    showToast,
    escapeHtml,
    getLevelMeta,
    matchesFilters,
    saveState
  };
})();
