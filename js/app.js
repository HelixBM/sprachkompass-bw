/* ==========================================================================
   SprachKompass BW – Hauptanwendung, Übungs-Engines & LocalStorage-System
   ========================================================================== */

window.SK_APP = (function () {
  const STORAGE_KEY = "sprachkompass_bw_state_v1";

  const state = {
    currentModule: "dashboard",
    currentTab: "all",        // "all" | "theory" | "exercises" | "labor"
    selectedLevel: "all",     // "all" | "1" | "2" | "3" | "4"
    selectedContext: "all",   // "all" | "alltag" | "pflege"
    selectedTrack: "all",     // "all" | "VABO" | "AVDual" | "2BFS" | "BG"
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
          if (parsed.selectedLevel) state.selectedLevel = String(parsed.selectedLevel);
          if (parsed.selectedContext) state.selectedContext = parsed.selectedContext;
          if (parsed.selectedTrack) state.selectedTrack = parsed.selectedTrack;
          if (typeof parsed.teacherMode === "boolean") state.teacherMode = parsed.teacherMode;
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
        selectedContext: state.selectedContext,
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
      app: "SprachKompass BW",
      exportedAt: new Date().toISOString(),
      solvedExercises: state.solvedExercises,
      checkedChecklists: state.checkedChecklists,
      worksheetCart: state.worksheetCart
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sprachkompass-bw-lernstand.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Lernstand als JSON-Datei heruntergeladen.");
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
        showToast("Ungültige JSON-Datei.");
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!confirm("Möchtest du deinen gespeicherten Übungsfortschritt und die abgehakten Checklisten wirklich zurücksetzen?")) {
      return;
    }
    state.solvedExercises = {};
    state.checkedChecklists = {};
    saveState();
    renderAll();
    showToast("Fortschritt wurde zurückgesetzt.");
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
    }, 3200);
  }

  function getLevelMeta(levelNum) {
    return window.SK_DATA.meta.levels[String(levelNum)] || window.SK_DATA.meta.levels["1"];
  }

  function matchesFilters(item) {
    // 1. Level filter
    if (state.selectedLevel !== "all" && String(item.level) !== String(state.selectedLevel)) {
      return false;
    }
    // 2. Context filter
    if (state.selectedContext !== "all" && item.context && item.context !== "all" && item.context !== state.selectedContext) {
      return false;
    }
    // 3. Track filter (when active)
    if (state.selectedTrack !== "all" && Array.isArray(item.tracks)) {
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
        let pillHtml = "";
        if (m.id !== "dashboard") {
          const stats = getModuleStats(m.id);
          pillHtml = `<span class="nav-progress-pill" title="${stats.solved} von ${stats.total} Übungen gelöst">${stats.solved}/${stats.total}</span>`;
        }
        html += `
          <button type="button" class="nav-item ${isActive ? "active" : ""}" data-module="${escapeHtml(m.id)}">
            <span class="nav-item-left">
              <span class="nav-code">${escapeHtml(m.code)}</span>
              <span>${escapeHtml(m.title)}</span>
            </span>
            ${pillHtml}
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
    // Body mode classes
    document.body.classList.toggle("teacher-mode", state.teacherMode);
    document.body.classList.toggle("presentation-mode", state.presentationMode);

    // Level buttons
    document.querySelectorAll(".level-btn").forEach((btn) => {
      const lv = btn.getAttribute("data-level");
      btn.classList.toggle("active", lv === String(state.selectedLevel));
    });

    // Context select
    const ctxSelect = document.getElementById("context-filter-select");
    if (ctxSelect) ctxSelect.value = state.selectedContext;

    // Teacher mode button
    const teacherBtn = document.getElementById("btn-toggle-teacher");
    if (teacherBtn) {
      teacherBtn.classList.toggle("active", state.teacherMode);
      teacherBtn.textContent = state.teacherMode
        ? "Lehrermodus: Aktiv"
        : "Lehrermodus";
    }

    // Presentation mode button
    const presBtn = document.getElementById("btn-toggle-presentation");
    if (presBtn) {
      presBtn.classList.toggle("btn-primary", state.presentationMode);
      presBtn.textContent = state.presentationMode
        ? "Tafelmodus: Aktiv (Groß)"
        : "Tafel-/Beamer-Modus";
    }

    // Show all solutions button
    const solBtn = document.getElementById("btn-toggle-all-solutions");
    if (solBtn) {
      solBtn.classList.toggle("btn-success", state.showAllSolutions);
      solBtn.textContent = state.showAllSolutions
        ? "Alle Lösungen: Eingeblendet"
        : "Alle Lösungen einblenden";
    }

    // Track filter pills
    document.querySelectorAll(".track-pill").forEach((pill) => {
      const tr = pill.getAttribute("data-track");
      pill.classList.toggle("active", tr === state.selectedTrack);
    });

    // Worksheet cart count badge
    const cartCountEl = document.getElementById("worksheet-cart-count");
    if (cartCountEl) {
      cartCountEl.textContent = String(state.worksheetCart.length);
    }
  }

  /* ------------------------------------------------------------------------
     Dashboard Rendering (Startseite & Bildungsgang-Kompass)
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const overall = getAllStats();
    const percent = overall.total > 0 ? Math.round((overall.solved / overall.total) * 100) : 0;

    let html = `
      <div class="module-header">
        <div>
          <div class="module-kicker">Berufliches Schulzentrum Baden-Württemberg • Durchgängige Sprachbildung</div>
          <h1 class="module-title">SprachKompass BW – Grammatik, Fachsprache & Aufsatztrainer</h1>
          <p class="module-desc">
            Interaktives Lern-, Nachschlage- und Arbeitsblatt-System für Schülerinnen und Schüler sowie Lehrkräfte.
            Wähle oben deine <strong>Niveaustufe (Stufe 1: Basis bis Stufe 4: Experte)</strong> oder aktiviere den
            <strong>Lehrermodus</strong>, um Inhalte direkt nach Bildungsgang (VABO, AVDual, 2BFS, BG) zu filtern, am Beamer zu präsentieren oder als Arbeitsblatt (mit/ohne Lösungen) zu drucken.
          </p>
          <div class="module-meta-badges">
            <span class="badge badge-level-1">Stufe 1: Basis</span>
            <span class="badge badge-level-2">Stufe 2: Aufbau</span>
            <span class="badge badge-level-3">Stufe 3: Vertiefung</span>
            <span class="badge badge-level-4">Stufe 4: Experte</span>
            <span class="badge badge-context-alltag">Alltag & Berufsorientierung</span>
            <span class="badge badge-context-pflege">Gesundheit, Pflege, Ernährung & Soziales</span>
          </div>
        </div>
        <div style="min-width: 240px; background: var(--bg-surface-alt); padding: 1rem 1.15rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted);">Übungsfortschritt</div>
          <div style="font-size: 1.65rem; font-weight: 800; color: var(--primary); margin: 0.2rem 0;">${overall.solved} / ${overall.total} <span style="font-size: 0.95rem; font-weight: 600; color: var(--text-secondary);">(${percent}%)</span></div>
          <div style="height: 8px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 0.45rem 0 0.7rem;">
            <div style="height: 100%; width: ${percent}%; background: var(--primary); transition: width 0.3s;"></div>
          </div>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-sm" id="dash-export-btn">Speichern (JSON)</button>
            <button type="button" class="btn btn-sm" id="dash-reset-btn">Zurücksetzen</button>
          </div>
        </div>
      </div>

      <!-- Bildungsgang-Kompass (BW) -->
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Bildungsgang-Kompass (Baden-Württemberg)</h2>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.2rem;">
              Klicke auf einen Bildungsgang, um die empfohlenen Niveaustufen und Prüfungsformate direkt vorzufiltern – oder wähle frei eine der vier neutralen Niveaustufen.
            </p>
          </div>
        </div>
        <div class="grid-2">
    `;

    ["VABO", "AVDual", "2BFS", "BG"].forEach((trKey) => {
      const tr = window.SK_DATA.meta.tracks[trKey];
      const isSelected = state.selectedTrack === tr.id;
      const lvBadges = tr.defaultLevels
        .map((lv) => `<span class="badge badge-level-${lv}">${escapeHtml(getLevelMeta(lv).short)}</span>`)
        .join(" ");
      html += `
        <div class="card" style="margin-bottom: 0; border-color: ${isSelected ? "var(--accent-teacher)" : "var(--border-color)"}; background: ${isSelected ? "var(--accent-teacher-light)" : "var(--bg-surface-alt)"};">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; margin-bottom: 0.45rem;">
            <strong style="font-size: 1.05rem;">${escapeHtml(tr.fullName)}</strong>
            <span class="badge badge-track">${escapeHtml(tr.label)}</span>
          </div>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.65rem;">
            ${escapeHtml(tr.examInfo)}
          </p>
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
            <div>${lvBadges}</div>
            <button type="button" class="btn btn-sm ${isSelected ? "btn-teacher active" : "btn-primary"} dash-track-select" data-track="${escapeHtml(tr.id)}">
              ${isSelected ? "Filter aktiv (Alle zeigen)" : "Nach " + escapeHtml(tr.label) + " filtern"}
            </button>
          </div>
        </div>
      `;
    });

    html += `
        </div>
      </div>

      <!-- Alle 9 Fachmodule + Aufsatztrainer im Schnellzugriff -->
      <h2 style="font-size: 1.25rem; font-weight: 800; margin: 1.5rem 0 0.85rem;">Alle Module im Überblick</h2>
      <div class="grid-3">
    `;

    window.SK_DATA.meta.pillars.forEach((pillar) => {
      pillar.modules.forEach((m) => {
        if (m.id === "dashboard") return;
        const stats = getModuleStats(m.id);
        html += `
          <div class="card" style="margin-bottom: 0; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                <span style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; color: var(--primary);">${escapeHtml(m.kicker)}</span>
                <span class="badge badge-track">${stats.solved}/${stats.total} Übungen</span>
              </div>
              <h3 style="font-size: 1.12rem; font-weight: 700; margin-bottom: 0.45rem;">[${escapeHtml(m.code)}] ${escapeHtml(m.title)}</h3>
              <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1rem;">${escapeHtml(m.shortDesc)}</p>
            </div>
            <div style="display: flex; gap: 0.45rem;">
              <button type="button" class="btn btn-primary btn-sm dash-open-module" data-module="${escapeHtml(m.id)}" style="flex: 1;">
                Modul öffnen
              </button>
              <button type="button" class="btn btn-sm dash-print-module" data-module="${escapeHtml(m.id)}" title="Arbeitsblatt für dieses Modul erstellen">
                Arbeitsblatt
              </button>
            </div>
          </div>
        `;
      });
    });

    html += `</div>`;

    const container = document.getElementById("main-content");
    container.innerHTML = html;

    // Bind Dashboard Events
    const expBtn = document.getElementById("dash-export-btn");
    if (expBtn) expBtn.addEventListener("click", exportProgressJSON);

    const resBtn = document.getElementById("dash-reset-btn");
    if (resBtn) resBtn.addEventListener("click", resetProgress);

    container.querySelectorAll(".dash-track-select").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tr = btn.getAttribute("data-track");
        state.selectedTrack = state.selectedTrack === tr ? "all" : tr;
        saveState();
        renderAll();
        showToast(
          state.selectedTrack === "all"
            ? "Alle Bildungsgänge werden angezeigt."
            : `Filter aktiv: ${window.SK_DATA.meta.tracks[tr].label}`
        );
      });
    });

    container.querySelectorAll(".dash-open-module").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentModule = btn.getAttribute("data-module");
        state.currentTab = "all";
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll(".dash-print-module").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modId = btn.getAttribute("data-module");
        if (window.SK_TEACHER) {
          window.SK_TEACHER.openWorksheetForModule(modId);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Theory Card & Feldermodell Visualizer Rendering
     ------------------------------------------------------------------------ */
  function renderTheoryCard(th, moduleId) {
    const lvMeta = getLevelMeta(th.level);
    const inCart = state.worksheetCart.some((c) => c.id === th.id);
    const trackBadges = (th.tracks || [])
      .map((t) => `<span class="badge badge-track">${escapeHtml(t)}</span>`)
      .join(" ");

    let ctxBadge = "";
    if (th.context === "pflege") {
      ctxBadge = `<span class="badge badge-context-pflege">Gesundheit / Ernährung / Soziales</span>`;
    } else if (th.context === "alltag") {
      ctxBadge = `<span class="badge badge-context-alltag">Alltag & Beruf</span>`;
    }

    let innerHtml = `
      <div class="rule-box">
        <strong>Grundregel:</strong> ${escapeHtml(th.rule).replace(/\n/g, "<br>")}
      </div>
    `;

    if (th.probe) {
      innerHtml += `
        <div class="probe-box">
          <strong>Bestimmungs-Probe & Merkhilfe:</strong><br>
          ${escapeHtml(th.probe).replace(/\n/g, "<br>")}
        </div>
      `;
    }

    // Table if present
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

    // Topological Field Model visual demos if present
    if (Array.isArray(th.felderDemos)) {
      innerHtml += `
        <div class="table-responsive">
          <table class="felder-table">
            <thead>
              <tr>
                <th style="background:#f1f5f9; color:#334155; width: 18%;">Satztyp / Beispiel</th>
                <th class="col-vf" style="width: 18%;">Vorfeld (VF)<br><small>max. 1 Satzglied</small></th>
                <th class="col-lsk" style="width: 14%;">Linke Satzklammer (LSK)<br><small>Finites Verb / Subjunktor</small></th>
                <th class="col-mf" style="width: 24%;">Mittelfeld (MF)<br><small>Satzglieder (TeKaMoLo)</small></th>
                <th class="col-rsk" style="width: 13%;">Rechte Satzklammer (RSK)<br><small>Verbteil / Infinitiv</small></th>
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

    // Style comparison if present
    if (th.styleComparison) {
      innerHtml += `
        <div class="style-comparison-grid">
          <div class="style-col-weak">
            <span class="style-col-label">Negativbeispiel: ${escapeHtml(th.styleComparison.weakTitle)}</span>
            <div>${escapeHtml(th.styleComparison.weakText)}</div>
          </div>
          <div class="style-col-strong">
            <span class="style-col-label">Zielformulierung: ${escapeHtml(th.styleComparison.strongTitle)}</span>
            <div>${escapeHtml(th.styleComparison.strongText)}</div>
          </div>
        </div>
      `;
    }

    // Examples if present
    if (Array.isArray(th.examples) && th.examples.length > 0) {
      const filteredEx = th.examples.filter(
        (e) => state.selectedContext === "all" || !e.context || e.context === state.selectedContext
      );
      if (filteredEx.length > 0) {
        innerHtml += `<div style="margin-top: 0.75rem; font-size: 0.92rem;"><strong>Kontext-Beispiele:</strong><ul style="margin: 0.35rem 0 0 1.25rem;">`;
        filteredEx.forEach((e) => {
          const label = e.context === "pflege" ? "Gesundheit/Ernährung/Soziales" : "Alltag/Beruf";
          innerHtml += `<li style="margin-bottom: 0.25rem;"><span class="badge ${e.context === "pflege" ? "badge-context-pflege" : "badge-context-alltag"}" style="margin-right:0.4rem;">${label}</span> ${escapeHtml(e.text)}</li>`;
        });
        innerHtml += `</ul></div>`;
      }
    }

    return `
      <div class="card card-level-${th.level}" id="card-${escapeHtml(th.id)}">
        <div class="card-header">
          <div>
            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge ${lvMeta.badgeClass}">${escapeHtml(lvMeta.short)}</span>
              ${trackBadges}
              ${ctxBadge}
              <span class="badge" style="background:#f1f5f9; color:#475569;">Merkblatt / Erklärung</span>
            </div>
            <h3 class="card-title">${escapeHtml(th.title)}</h3>
          </div>
          <div class="card-actions no-print">
            <button type="button" class="btn btn-sm btn-copy-item" data-type="theory" data-id="${escapeHtml(th.id)}" data-module="${escapeHtml(moduleId)}" title="Erklärung als Text/Markdown für Word, Moodle oder IServ kopieren">
              Baustein kopieren
            </button>
            <button type="button" class="btn btn-sm ${inCart ? "btn-teacher active" : ""} btn-cart-toggle" data-type="theory" data-id="${escapeHtml(th.id)}" data-module="${escapeHtml(moduleId)}">
              ${inCart ? "Im Arbeitsblatt" : "+ Zum Arbeitsblatt"}
            </button>
          </div>
        </div>
        ${innerHtml}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Interactive Feldermodell-Labor (Satzbaukasten & Umstellproben-Tester)
     ------------------------------------------------------------------------ */
  const LABOR_PRESETS = [
    {
      label: "Stufe 1 (V2): Aussagesatz mit Perfekt-Satzklammer",
      vf: "Die neue Schülerin",
      lsk: "hat",
      mf: "heute in der Lehrküche eine Gemüsesuppe",
      rsk: "gekocht.",
      nf: ""
    },
    {
      label: "Stufe 2 (V2 Umstellprobe): Zeitangabe im Vorfeld",
      vf: "Vor der Medikamentengabe",
      lsk: "kontrolliert",
      mf: "die Pflegefachkraft sorgfältig den Blutdruck",
      rsk: "nach.",
      nf: ""
    },
    {
      label: "Stufe 2 (V1): Entscheidungsfrage (Vorfeld leer!)",
      vf: "",
      lsk: "Darf",
      mf: "der Patient nach dem Eingriff schon Wasser",
      rsk: "trinken?",
      nf: ""
    },
    {
      label: "Stufe 3 (VL): Eingeleiteter Nebensatz (LSK durch Subjunktor besetzt)",
      vf: "",
      lsk: "weil",
      mf: "wasserlösliche Vitamine beim langen Kochen leicht",
      rsk: "zerstört werden.",
      nf: ""
    },
    {
      label: "Stufe 4 (Satzgefüge): Nebensatz im Vorfeld + Infinitivsatz im Nachfeld",
      vf: "Obwohl die Bewohnerin unter Schluckbeschwerden leidet,",
      lsk: "nimmt",
      mf: "sie die angedickte Flüssigkeit selbstständig",
      rsk: "auf,",
      nf: "um einer Dehydration vorzubeugen."
    }
  ];

  function renderFelderLabor() {
    let optionsHtml = LABOR_PRESETS.map(
      (p, idx) => `<option value="${idx}">${escapeHtml(p.label)}</option>`
    ).join("");

    const p0 = LABOR_PRESETS[0];

    return `
      <div class="card" style="border-left: 5px solid var(--primary);">
        <div class="card-header">
          <div>
            <span class="badge badge-level-2">Interaktives Feldermodell-Labor (Tafel & Selbstlernen)</span>
            <h3 class="card-title" style="margin-top: 0.35rem;">Eigene Sätze & Umstellproben im 5-Felder-Modell testen</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">
              Wähle einen Beispielsatz oder trage eigene Satzteile in die 5 Felder ein. Mit <strong>„Als Tabelle kopieren“</strong> kannst du die Satzanalyse direkt in Arbeitsblätter übernehmen.
            </p>
          </div>
        </div>

        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; align-items: center; margin-bottom: 1rem;">
          <label for="labor-preset-select" style="font-weight: 600; font-size: 0.88rem;">Beispielsatz laden:</label>
          <select id="labor-preset-select" class="control-select" style="flex: 1; min-width: 260px;">
            ${optionsHtml}
          </select>
          <button type="button" class="btn btn-sm" id="btn-labor-clear">Felder leeren</button>
          <button type="button" class="btn btn-sm btn-primary" id="btn-labor-copy">Als Tabelle kopieren</button>
        </div>

        <div class="felder-builder-row">
          <div class="felder-slot col-vf">
            <div class="felder-slot-header">1. Vorfeld (VF)<br><small>max. 1 Satzglied</small></div>
            <input type="text" id="labor-vf" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.vf)}" placeholder="z. B. Heute / Die Ärztin">
          </div>
          <div class="felder-slot col-lsk">
            <div class="felder-slot-header">2. Linke Klammer (LSK)<br><small>Finites Verb / Subjunktor</small></div>
            <input type="text" id="labor-lsk" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.lsk)}" placeholder="z. B. hat / weil">
          </div>
          <div class="felder-slot col-mf">
            <div class="felder-slot-header">3. Mittelfeld (MF)<br><small>Satzglieder (TeKaMoLo)</small></div>
            <input type="text" id="labor-mf" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.mf)}" placeholder="z. B. dem Patienten Blut">
          </div>
          <div class="felder-slot col-rsk">
            <div class="felder-slot-header">4. Rechte Klammer (RSK)<br><small>Infinitiv / Partizip / Präfix</small></div>
            <input type="text" id="labor-rsk" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.rsk)}" placeholder="z. B. abgenommen.">
          </div>
          <div class="felder-slot col-nf">
            <div class="felder-slot-header">5. Nachfeld (NF)<br><small>Nebensatz / Vergleich</small></div>
            <input type="text" id="labor-nf" class="exercise-input" style="width:100%;" value="${escapeHtml(p0.nf)}" placeholder="z. B. um zu helfen.">
          </div>
        </div>

        <div id="labor-live-diagnosis" class="rule-box" style="margin-top: 0.75rem;"></div>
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
      const rsk = rskEl.value.trim();
      const nf = nfEl.value.trim();

      const fullSentence = [vf, lsk, mf, rsk, nf].filter(Boolean).join(" ");
      const subjunktorList = ["weil", "dass", "obwohl", "wenn", "als", "damit", "sodass", "ob", "während", "bevor", "nachdem", "falls", "sofern", "indem"];
      const lskLower = lsk.replace(/[,]/g, "").trim().toLowerCase();

      let typeDesc = "";
      if (!lsk && !rsk) {
        typeDesc = "Bitte trage mindestens ein Verb in die Linke oder Rechte Satzklammer ein.";
      } else if (!vf && subjunktorList.includes(lskLower)) {
        typeDesc = "<strong>Verbletztstellung (VL – Eingeleiteter Nebensatz):</strong> Das Vorfeld ist leer, der Subjunktor („" + escapeHtml(lsk) + "“) besetzt die Linke Satzklammer, und alle Verben stehen am Ende in der Rechten Satzklammer.";
      } else if (!vf && lsk) {
        typeDesc = "<strong>Verberststellung (V1 – Entscheidungsfrage / Aufforderung):</strong> Das Vorfeld ist leer, der Satz startet direkt mit dem gebeugten Verb in der Linken Satzklammer.";
      } else {
        typeDesc = "<strong>Verbzweitstellung (V2 – Aussagesatz / W-Frage):</strong> Das Vorfeld ist besetzt („" + escapeHtml(vf) + "“), gefolgt vom gebeugten Verb („" + escapeHtml(lsk) + "“) in der Linken Satzklammer.";
      }

      diagEl.innerHTML = `
        <div style="margin-bottom: 0.35rem;"><strong>Gebauter Gesamtsatz:</strong> „${escapeHtml(fullSentence)}“</div>
        <div><strong>Automatische Satzbau-Diagnose:</strong> ${typeDesc}</div>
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
          showToast("Feldermodell-Tabelle in die Zwischenablage kopiert.");
        });
      });
    }

    updateDiagnosis();
  }

  /* ------------------------------------------------------------------------
     Interactive Exercise Rendering
     ------------------------------------------------------------------------ */
  function renderExerciseCard(ex, moduleId) {
    const lvMeta = getLevelMeta(ex.level);
    const isSolved = Boolean(state.solvedExercises[ex.id]);
    const inCart = state.worksheetCart.some((c) => c.id === ex.id);
    const trackBadges = (ex.tracks || [])
      .map((t) => `<span class="badge badge-track">${escapeHtml(t)}</span>`)
      .join(" ");

    let ctxBadge = "";
    if (ex.context === "pflege") {
      ctxBadge = `<span class="badge badge-context-pflege">Gesundheit / Ernährung / Soziales</span>`;
    } else if (ex.context === "alltag") {
      ctxBadge = `<span class="badge badge-context-alltag">Alltag & Beruf</span>`;
    }

    let bodyHtml = "";

    // 1. TOKEN CLASSIFY
    if (ex.type === "token_classify") {
      bodyHtml += `<div class="sentence-box">„${escapeHtml(ex.sentence)}“</div>`;
      bodyHtml += `<div class="table-responsive"><table class="data-table"><thead><tr><th>Wort / Satzbaustein</th><th>Deine Bestimmung</th></tr></thead><tbody>`;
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
                <option value="">— Bitte auswählen —</option>
                ${opts}
              </select>
            </td>
          </tr>
        `;
      });
      bodyHtml += `</tbody></table></div>`;
    }

    // 2. CLOZE TASK
    else if (ex.type === "cloze_task") {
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
    }

    // 3. CHOICE TASK
    else if (ex.type === "choice_task") {
      bodyHtml += `<div class="mc-options" style="grid-template-columns: 1fr;">`;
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
    }

    // 4. FELDERMODELL TASK
    else if (ex.type === "feldermodell_task") {
      bodyHtml += `<div class="sentence-box"><strong>Zu analysierender Satz:</strong> „${escapeHtml(ex.sentence)}“</div>`;
      const fieldMeta = [
        { key: "vf", label: "1. Vorfeld (VF)", cls: "col-vf" },
        { key: "lsk", label: "2. Linke Satzklammer (LSK)", cls: "col-lsk" },
        { key: "mf", label: "3. Mittelfeld (MF)", cls: "col-mf" },
        { key: "rsk", label: "4. Rechte Satzklammer (RSK)", cls: "col-rsk" },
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
              <option value="">— Feld wählen —</option>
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
          <strong>Stellungstyp des Satzes bestimmen:</strong>
          <select class="exercise-select ex-sentencetype-select" style="min-width: 280px;">
            <option value="">— Satztyp auswählen —</option>
            ${stOpts}
          </select>
        </div>
      `;
    }

    // 5. MORPHOLOGY TASK
    else if (ex.type === "morphology_task") {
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
            <div style="font-weight: 700; color: var(--primary); margin-bottom: 0.25rem;">Baustein / Fachbegriff: ${escapeHtml(it.stem)}</div>
            <div style="margin-bottom: 0.45rem;">${escapeHtml(it.task)}</div>
            <select class="exercise-select ex-morph-select" data-idx="${idx}" style="width: 100%; max-width: 540px;">
              <option value="">— Bedeutung / Bildung wählen —</option>
              ${opts}
            </select>
          </div>
        `;
      });
      bodyHtml += `</div>`;
    }

    return `
      <div class="exercise-card card-level-${ex.level} ${isSolved ? "solved" : ""}" id="ex-${escapeHtml(ex.id)}" data-ex-id="${escapeHtml(ex.id)}" data-module="${escapeHtml(moduleId)}">
        <div class="card-header">
          <div>
            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge ${lvMeta.badgeClass}">${escapeHtml(lvMeta.short)}</span>
              ${trackBadges}
              ${ctxBadge}
              <span class="badge" style="background:#eef2ff; color:#3730a3;">Interaktive Übung</span>
              ${isSolved ? `<span class="badge" style="background:var(--success-bg); color:var(--success); border:1px solid var(--success-border);">Gelöst</span>` : ""}
            </div>
            <h3 class="card-title">${escapeHtml(ex.title)}</h3>
          </div>
          <div class="card-actions no-print">
            <button type="button" class="btn btn-sm btn-copy-item" data-type="exercise" data-id="${escapeHtml(ex.id)}" data-module="${escapeHtml(moduleId)}">
              Aufgabe kopieren
            </button>
            <button type="button" class="btn btn-sm ${inCart ? "btn-teacher active" : ""} btn-cart-toggle" data-type="exercise" data-id="${escapeHtml(ex.id)}" data-module="${escapeHtml(moduleId)}">
              ${inCart ? "Im Arbeitsblatt" : "+ Zum Arbeitsblatt"}
            </button>
          </div>
        </div>

        <p class="exercise-prompt">${escapeHtml(ex.prompt).replace(/\n/g, "<br>")}</p>
        ${bodyHtml}

        <div class="no-print" style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1rem;">
          <button type="button" class="btn btn-primary btn-check-exercise">Antwort prüfen</button>
          <button type="button" class="btn btn-hint-exercise">Tipp / Probe anzeigen</button>
          <button type="button" class="btn btn-solve-exercise">Lösung einblenden</button>
        </div>

        <div class="feedback-box hint ex-hint-box">
          <strong>Hilfestellung / Probe:</strong> ${escapeHtml(ex.hint)}
        </div>
        <div class="feedback-box ex-result-box ${state.showAllSolutions ? "visible success" : ""}">
          ${state.showAllSolutions ? `<strong>Musterlösung & Erklärung:</strong> ${escapeHtml(ex.explanation)}` : ""}
        </div>
      </div>
    `;
  }

  function bindExerciseEvents(container) {
    container.querySelectorAll(".exercise-card").forEach((card) => {
      const exId = card.getAttribute("data-ex-id");
      const modId = card.getAttribute("data-module");
      const mod = window.SK_DATA.modules[modId];
      if (!mod || !Array.isArray(mod.exercises)) return;
      const ex = mod.exercises.find((e) => e.id === exId);
      if (!ex) return;

      // Choice button selection
      if (ex.type === "choice_task") {
        const btns = card.querySelectorAll(".mc-option-btn");
        btns.forEach((b) => {
          b.addEventListener("click", () => {
            btns.forEach((other) => other.classList.remove("selected", "correct", "wrong"));
            b.classList.add("selected");
          });
        });
      }

      // Hint toggle
      const hintBtn = card.querySelector(".btn-hint-exercise");
      const hintBox = card.querySelector(".ex-hint-box");
      if (hintBtn && hintBox) {
        hintBtn.addEventListener("click", () => {
          hintBox.classList.toggle("visible");
        });
      }

      // Reveal Solution button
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

      // Check Exercise button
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
            resBox.innerHTML = `<strong>Vollkommen richtig (${correctCount}/${totalCount}).</strong><br>${escapeHtml(ex.explanation)}`;
            renderSidebar();
          } else {
            resBox.className = "feedback-box ex-result-box visible error";
            resBox.innerHTML = `<strong>Noch nicht ganz (${correctCount} von ${totalCount} richtig).</strong> Überprüfe die rot markierten Felder oder nutze den Button „Tipp / Probe anzeigen“.`;
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Aufsatztrainer Static Genre Cards Rendering
     ------------------------------------------------------------------------ */
  function renderGenreCard(g) {
    const lvMeta = getLevelMeta(g.level);
    const inCart = state.worksheetCart.some((c) => c.id === g.id);

    const rulesHtml = g.rules
      .map((r) => `<li style="margin-bottom: 0.35rem;">${escapeHtml(r).replace(/\n/g, "<br>")}</li>`)
      .join("");

    const structRows = g.structureTable.rows
      .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
      .join("");

    const styleHtml = (g.styleComparisons || [])
      .map(
        (sc) => `
        <div style="margin-top: 0.9rem;">
          <div style="font-weight: 700; font-size: 0.92rem; margin-bottom: 0.35rem;">Stil-Gegenüberstellung: ${escapeHtml(sc.aspect)}</div>
          <div class="style-comparison-grid">
            <div class="style-col-weak">
              <span class="style-col-label">Schwach / Alltagssprachlich / Fehlerhaft</span>
              <div>„${escapeHtml(sc.weak).replace(/\n/g, "<br>")}“</div>
            </div>
            <div class="style-col-strong">
              <span class="style-col-label">Stark / Prüfungs- & Bildungssprachlich</span>
              <div>„${escapeHtml(sc.strong).replace(/\n/g, "<br>")}“</div>
            </div>
          </div>
          <div style="font-size: 0.86rem; color: var(--text-secondary); background: var(--bg-surface-alt); padding: 0.5rem 0.75rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
            <strong>Warum ist die rechte Variante besser?</strong> ${escapeHtml(sc.reason)}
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
      <div class="card card-level-${g.level}" id="genre-${escapeHtml(g.id)}">
        <div class="card-header">
          <div>
            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge ${lvMeta.badgeClass}">${escapeHtml(lvMeta.short)}</span>
              <span class="badge badge-track">${escapeHtml(g.badgeTrack)}</span>
              <span class="badge" style="background:#fef3c7; color:#92400e;">Prüfungsleitfaden & Checkliste</span>
            </div>
            <h3 class="card-title">${escapeHtml(g.title)}</h3>
          </div>
          <div class="card-actions no-print">
            <button type="button" class="btn btn-sm btn-copy-item" data-type="genre" data-id="${escapeHtml(g.id)}" data-module="aufsatztrainer">
              Leitfaden kopieren
            </button>
            <button type="button" class="btn btn-sm ${inCart ? "btn-teacher active" : ""} btn-cart-toggle" data-type="genre" data-id="${escapeHtml(g.id)}" data-module="aufsatztrainer">
              ${inCart ? "Im Arbeitsblatt" : "+ Zum Arbeitsblatt"}
            </button>
          </div>
        </div>

        <div class="rule-box">
          <strong>Prüfungsanforderung (BW):</strong> ${escapeHtml(g.examRelevance)}<br>
          <strong>Verbindliche Zeitform (Tempus):</strong> ${escapeHtml(g.profile.tempus)}<br>
          <strong>Sprachstil & Register:</strong> ${escapeHtml(g.profile.stil)}
        </div>

        <div style="margin: 0.9rem 0;">
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.4rem;">Grundregeln & Merkmale dieser Textart</h4>
          <ul style="margin-left: 1.25rem; font-size: 0.94rem;">
            ${rulesHtml}
          </ul>
        </div>

        <div style="margin: 1rem 0;">
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.4rem;">Bauplan & Formulierungshilfen (Einleitung – Hauptteil – Schluss)</h4>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>${g.structureTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>${structRows}</tbody>
            </table>
          </div>
        </div>

        ${styleHtml}

        <div style="margin-top: 1.1rem; padding-top: 0.9rem; border-top: 1px solid var(--border-color);">
          <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.4rem;">Prüfungs-Checkliste zur Selbstkontrolle (wird im Browser gespeichert & ist druckbar)</h4>
          <div>${checklistHtml}</div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Module Page Rendering
     ------------------------------------------------------------------------ */
  function renderModulePage(moduleId) {
    const mod = window.SK_DATA.modules[moduleId];
    if (!mod) {
      renderDashboard();
      return;
    }

    const stats = getModuleStats(moduleId);
    const isAufsatz = moduleId === "aufsatztrainer";
    const isFelder = moduleId === "feldermodell";

    const filteredTheory = (mod.theory || []).filter(matchesFilters);
    const filteredGenres = (mod.genres || []).filter(matchesFilters);
    const filteredExercises = (mod.exercises || []).filter(matchesFilters);

    const theoryCount = isAufsatz ? filteredGenres.length : filteredTheory.length;
    const exCount = filteredExercises.length;

    let html = `
      <div class="module-header">
        <div>
          <div class="module-kicker">${escapeHtml(mod.kicker)}</div>
          <h1 class="module-title">${escapeHtml(mod.title)}</h1>
          <p class="module-desc">${escapeHtml(mod.description)}</p>
        </div>
        <div class="no-print" style="display: flex; flex-direction: column; gap: 0.45rem; align-items: flex-end;">
          <button type="button" class="btn btn-primary" id="btn-module-worksheet">
            Aktuelle Auswahl als Arbeitsblatt / PDF (${theoryCount + exCount})
          </button>
          <span style="font-size: 0.8rem; color: var(--text-muted);">
            Gelöste Übungen in diesem Modul: <strong>${stats.solved} / ${stats.total}</strong>
          </span>
        </div>
      </div>

      <!-- Sub-Tabs -->
      <div class="module-tabs no-print">
        <button type="button" class="module-tab ${state.currentTab === "all" ? "active" : ""}" data-tab="all">
          Verzahnte Ansicht (${theoryCount + exCount})
        </button>
        <button type="button" class="module-tab ${state.currentTab === "theory" ? "active" : ""}" data-tab="theory">
          ${isAufsatz ? "Textarten, Grundregeln & Checklisten" : "Erklär- & Merkblätter"} (${theoryCount})
        </button>
        <button type="button" class="module-tab ${state.currentTab === "exercises" ? "active" : ""}" data-tab="exercises">
          ${isAufsatz ? "Grundregeln-Check" : "Interaktive Übungen"} (${exCount})
        </button>
        ${
          isFelder
            ? `<button type="button" class="module-tab ${state.currentTab === "labor" ? "active" : ""}" data-tab="labor">
                Interaktives Feldermodell-Labor
              </button>`
            : ""
        }
      </div>
    `;

    // Render Labor if in feldermodell
    if (isFelder && (state.currentTab === "labor" || state.currentTab === "all")) {
      html += renderFelderLabor();
    }

    // If filter yields nothing, offer 1-click reset of filter
    if (theoryCount === 0 && exCount === 0 && state.currentTab !== "labor") {
      html += `
        <div class="card" style="text-align: center; padding: 2.5rem 1.5rem;">
          <h3 style="margin-bottom: 0.5rem;">Keine Einträge für diese Filterkombination gefunden</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1rem;">
            Setze den Niveaustufen-, Fachkontext- oder Bildungsgang-Filter zurück, um alle Inhalte dieses Moduls zu sehen.
          </p>
          <button type="button" class="btn btn-primary" id="btn-reset-filters">Alle Filter zurücksetzen</button>
        </div>
      `;
    } else {
      // Interleaved by level when "all" tab is active, or separated by tab
      if (state.currentTab === "all") {
        [1, 2, 3, 4].forEach((lv) => {
          if (state.selectedLevel !== "all" && String(state.selectedLevel) !== String(lv)) return;

          const lvTheory = filteredTheory.filter((t) => t.level === lv);
          const lvGenres = filteredGenres.filter((g) => g.level === lv);
          const lvEx = filteredExercises.filter((e) => e.level === lv);

          if (lvTheory.length === 0 && lvGenres.length === 0 && lvEx.length === 0) return;

          const lvMeta = getLevelMeta(lv);
          html += `
            <div style="margin: 1.5rem 0 0.75rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--border-color); padding-bottom: 0.45rem;">
              <h2 style="font-size: 1.2rem; font-weight: 800; display: flex; align-items: center; gap: 0.5rem;">
                <span class="badge ${lvMeta.badgeClass}" style="font-size: 0.85rem;">${escapeHtml(lvMeta.short)}</span>
                <span>${escapeHtml(lvMeta.name.split("–")[1] || lvMeta.name)}</span>
              </h2>
              <span style="font-size: 0.8rem; color: var(--text-muted);">Empfohlen für: ${lvMeta.recommendedTracks.join(", ")}</span>
            </div>
          `;

          lvTheory.forEach((th) => {
            html += renderTheoryCard(th, moduleId);
          });
          lvGenres.forEach((g) => {
            html += renderGenreCard(g);
          });
          lvEx.forEach((ex) => {
            html += renderExerciseCard(ex, moduleId);
          });
        });
      } else if (state.currentTab === "theory") {
        filteredTheory.forEach((th) => {
          html += renderTheoryCard(th, moduleId);
        });
        filteredGenres.forEach((g) => {
          html += renderGenreCard(g);
        });
      } else if (state.currentTab === "exercises") {
        filteredExercises.forEach((ex) => {
          html += renderExerciseCard(ex, moduleId);
        });
      }
    }

    const container = document.getElementById("main-content");
    container.innerHTML = html;

    // Bind Sub-tab clicks
    container.querySelectorAll(".module-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        state.currentTab = tabBtn.getAttribute("data-tab");
        renderModulePage(moduleId);
      });
    });

    // Bind reset filter button
    const resetFilterBtn = document.getElementById("btn-reset-filters");
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", () => {
        state.selectedLevel = "all";
        state.selectedContext = "all";
        state.selectedTrack = "all";
        saveState();
        renderAll();
      });
    }

    // Bind worksheet button for current module
    const wsBtn = document.getElementById("btn-module-worksheet");
    if (wsBtn && window.SK_TEACHER) {
      wsBtn.addEventListener("click", () => {
        window.SK_TEACHER.openWorksheetForModule(moduleId);
      });
    }

    // Bind checklist checkboxes (Aufsatztrainer)
    container.querySelectorAll(".genre-checklist-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        const chkId = cb.getAttribute("data-chk-id");
        if (cb.checked) state.checkedChecklists[chkId] = true;
        else delete state.checkedChecklists[chkId];
        saveState();
      });
    });

    // Bind copy & cart buttons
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
      showToast("Baustein aus dem Arbeitsblatt-Sammelkorb entfernt.");
    } else {
      state.worksheetCart.push({ type, id, moduleId });
      showToast("Baustein zum Arbeitsblatt-Sammelkorb hinzugefügt.");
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
    // Level Selector buttons
    document.querySelectorAll(".level-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedLevel = btn.getAttribute("data-level");
        saveState();
        renderAll();
      });
    });

    // Context filter dropdown
    const ctxSelect = document.getElementById("context-filter-select");
    if (ctxSelect) {
      ctxSelect.addEventListener("change", () => {
        state.selectedContext = ctxSelect.value;
        saveState();
        renderAll();
      });
    }

    // Teacher Mode toggle
    const teacherBtn = document.getElementById("btn-toggle-teacher");
    if (teacherBtn) {
      teacherBtn.addEventListener("click", () => {
        state.teacherMode = !state.teacherMode;
        saveState();
        renderAll();
      });
    }

    // Presentation / Tafelmodus toggle
    const presBtn = document.getElementById("btn-toggle-presentation");
    if (presBtn) {
      presBtn.addEventListener("click", () => {
        state.presentationMode = !state.presentationMode;
        renderAll();
        showToast(
          state.presentationMode
            ? "Tafel-/Beamer-Modus aktiviert (Große Schrift für den Unterricht)."
            : "Tafel-/Beamer-Modus beendet."
        );
      });
    }

    // Show all solutions toggle
    const solBtn = document.getElementById("btn-toggle-all-solutions");
    if (solBtn) {
      solBtn.addEventListener("click", () => {
        state.showAllSolutions = !state.showAllSolutions;
        renderAll();
      });
    }

    // Track filter pills in teacher toolbar
    document.querySelectorAll(".track-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.selectedTrack = pill.getAttribute("data-track");
        saveState();
        renderAll();
      });
    });

    // Open Worksheet Modal button
    const openWsBtn = document.getElementById("btn-open-worksheet-modal");
    if (openWsBtn) {
      openWsBtn.addEventListener("click", () => {
        if (window.SK_TEACHER) {
          window.SK_TEACHER.openWorksheetModal();
        }
      });
    }

    // Sidebar footer JSON export / import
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
