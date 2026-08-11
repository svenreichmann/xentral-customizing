// Admin-Backend: editierbare Pflege von "Kostenpflichtig", "Preis" sowie
// optional "Titel", "Autor", "Funktionsbeschreibung", "Mehrwert für den
// Kunden" und "Sales Pitch" (Einzeiler + Text) je Eintrag.
// Basis-Inhalte (ID/Titel/Typ/Richtung + Standardtexte) kommen aus
// flows-meta.json, der Bearbeitungsstand (inkl. Overrides) aus
// flow-state.json. Gespeichert wird über den bestehenden Endpunkt
// save-flow-state.php (per Admin-Session abgesichert).
//
// Alle Textfelder sind bewusst optional: ein leeres Feld entfernt einen
// vorhandenen Override wieder, die Anzeige fällt dann zurück auf den festen
// Standardwert aus xentral.js. "Autor" hat dabei gar keinen Standardwert,
// sondern wird ausschließlich hier gepflegt (ersetzt die frühere
// Kundennamen-Anzeige in der Spalte "Titel/Autor").
//
// Schlüssel in flow-state.json ist die stabile ID (1-basierte Position im
// flows-Array, identisch mit flows-meta.json), nicht mehr der Titel, weil der
// Titel jetzt selbst überschreibbar ist. Ältere, noch titel-basierte
// Einträge werden beim Laden automatisch einmalig im Speicher auf die ID
// umgemappt (siehe normalizeServerState), damit kein Bearbeitungsstand beim
// Umstieg verloren geht.

const FLOWS_META_FILE = "../flows-meta.json";
const STATE_FILE = "../flow-state.json";
const SAVE_ENDPOINT = "../save-flow-state.php";

let flowsMeta = [];
let serverState = {};

function escapeAttr(text) {
  return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function escapeHtml(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function truncateWords(text, limit) {
  const words = text.trim().split(/\s+/);
  if (words.length <= limit) return text;
  return words.slice(0, limit).join(" ") + " …";
}

function padId(id) {
  return String(id).padStart(5, "0");
}

// Ältere Einträge, die noch unter dem alten titel-basierten Schlüssel
// gespeichert sind, werden hier einmalig (nur im Speicher) auf die ID
// umgemappt, damit vorhandene Kostenpflichtig-/Preis-/Text-Overrides nach
// dem Umstieg auf ID-Schlüssel nicht verloren gehen.
function normalizeServerState(raw, list) {
  const normalized = {};
  list.forEach(f => {
    const key = String(f.id);
    if (raw[key]) {
      normalized[key] = raw[key];
    } else if (raw[f.title]) {
      normalized[key] = raw[f.title];
    }
  });
  return normalized;
}

function getPrice(f) {
  const state = serverState[String(f.id)];
  return (state && state.price) || "";
}

function isChargeable(f) {
  const state = serverState[String(f.id)];
  return !!(state && state.chargeable);
}

// Liefert den Override aus flow-state.json, falls vorhanden und nicht leer,
// sonst den festen Standardwert aus flows-meta.json (= xentral.js).
function effectiveText(f, field) {
  const state = serverState[String(f.id)];
  if (state && typeof state[field] === "string" && state[field].trim() !== "") {
    return state[field];
  }
  return f[field] || "";
}

function getTitle(f) {
  return effectiveText(f, "title") || f.title;
}

// Autor hat keinen festen Standardwert in flows-meta.json, sondern wird
// ausschließlich hier im Admin-Backend gepflegt.
function getAuthor(f) {
  return effectiveText(f, "author") || "";
}

// Kurzvorschau für die Tabellenspalte: Tags entfernen, auf Wortanzahl kürzen.
function previewText(html, limit) {
  const plain = String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return escapeHtml(truncateWords(plain, limit));
}

function typeCell(f) {
  const type = f.type || "json";
  if (type === "sql") return `<span class="type-tag">SQL Bericht</span>`;
  if (type === "php") return `<span class="type-tag">Customizing</span>`;
  return `<span class="type-tag">Flow</span><br><span class="direction-tag">${escapeHtml(f.direction || "")}</span>`;
}

function showSaveStatus(ok, elId) {
  const el = document.getElementById(elId || "saveStatus");
  if (!el) return;
  el.textContent = ok ? "Gespeichert" : "Fehler beim Speichern";
  el.className = "save-status show " + (ok ? "ok" : "error");
  setTimeout(() => { el.className = "save-status " + (ok ? "ok" : "error"); }, 1800);
}

function currentRowState(row) {
  const checkbox = row.querySelector(".chargeable-checkbox");
  const priceInput = row.querySelector(".price-input");
  return {
    chargeable: checkbox ? checkbox.checked : false,
    price: priceInput ? priceInput.value.trim() : ""
  };
}

// Speichert einen Teil-Status (z. B. nur Kostenpflichtig+Preis, oder nur die
// Textfelder) und ergänzt ihn dabei automatisch um alles, was für diesen Flow
// bereits bekannt ist, damit ein Speichervorgang nie andere Felder überschreibt.
function saveFlowState(id, partialState, statusElId) {
  const key = String(id);
  const previous = serverState[key] || {};
  const merged = Object.assign({
    chargeable: previous.chargeable || false,
    price: previous.price || "",
    title: previous.title || "",
    author: previous.author || "",
    funktionsbeschreibung: previous.funktionsbeschreibung || "",
    mehrwert: previous.mehrwert || "",
    pitchOneLiner: previous.pitchOneLiner || "",
    pitchText: previous.pitchText || ""
  }, partialState);
  serverState[key] = merged;
  fetch(SAVE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.assign({ id: id }, merged))
  })
    .then(r => { if (!r.ok) throw new Error("save failed"); showSaveStatus(true, statusElId); })
    .catch(() => showSaveStatus(false, statusElId));
}

function onPriceChange(inputEl) {
  const row = inputEl.closest("tr");
  saveFlowState(inputEl.getAttribute("data-flow-id"), currentRowState(row));
}

function onChargeableChange(checkboxEl) {
  const row = checkboxEl.closest("tr");
  const priceWrap = row.querySelector(".price-wrap");
  if (priceWrap) priceWrap.style.display = checkboxEl.checked ? "flex" : "none";
  saveFlowState(checkboxEl.getAttribute("data-flow-id"), currentRowState(row));
}

// Auf- und Zuklappen der Textbearbeitung je Zeile.
function toggleAdminRow(id) {
  const row = document.querySelector(`tr.admin-row[data-id="${id}"]`);
  const detail = document.getElementById(`admin-detail-${id}`);
  if (!row || !detail) return;
  const isOpen = detail.classList.contains("open");
  detail.classList.toggle("open", !isOpen);
  row.classList.toggle("open", !isOpen);
}

// Minimaler, abhängigkeitsfreier WYSIWYG-Editor auf Basis von contenteditable
// + execCommand. onmousedown mit preventDefault sorgt dafür, dass der Klick
// auf einen Toolbar-Button nicht den Fokus (und damit die Textauswahl) aus dem
// Editor-Feld reißt, bevor der Befehl ausgeführt wird.
function rteToolbar() {
  return `
    <div class="rte-toolbar">
      <button type="button" onmousedown="event.preventDefault()" onclick="rteCommand(this)" data-cmd="bold" title="Fett"><b>F</b></button>
      <button type="button" onmousedown="event.preventDefault()" onclick="rteCommand(this)" data-cmd="italic" title="Kursiv"><i>K</i></button>
      <button type="button" onmousedown="event.preventDefault()" onclick="rteCommand(this)" data-cmd="insertUnorderedList" title="Aufzählung">•</button>
      <button type="button" onmousedown="event.preventDefault()" onclick="rteCommand(this)" data-cmd="insertOrderedList" title="Nummerierung">1.</button>
      <button type="button" onmousedown="event.preventDefault()" onclick="rteCommand(this)" data-cmd="removeFormat" title="Formatierung entfernen">✕</button>
    </div>`;
}

function rteCommand(btn) {
  document.execCommand(btn.getAttribute("data-cmd"), false, null);
}

// Erkennt, ob ein contenteditable-Feld "visuell leer" ist (z. B. nur <br>
// oder Leerraum enthält), damit ein geleertes Feld den Override sauber
// entfernt statt leeres Markup zu speichern.
function isEmptyRte(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent.replace(/ /g, " ").trim() === "";
}

function saveTextFields(id) {
  const f = flowsMeta.find(x => x.id === id);
  if (!f) return;
  const row = document.querySelector(`tr.admin-row[data-id="${id}"]`);
  const title = document.getElementById(`title-input-${id}`).value.trim();
  const author = document.getElementById(`author-input-${id}`).value.trim();
  const funk = document.getElementById(`rte-funk-${id}`).innerHTML.trim();
  const mehr = document.getElementById(`rte-mehr-${id}`).innerHTML.trim();
  const oneliner = document.getElementById(`pitch-oneliner-${id}`).value.trim();
  const pitch = document.getElementById(`rte-pitch-${id}`).innerHTML.trim();
  const rowState = row ? currentRowState(row) : { chargeable: isChargeable(f), price: getPrice(f) };
  // Ein Titel-Override, der exakt dem Standardtitel entspricht, ist kein
  // echter Override, sondern soll wieder als "Standard" gelten. Author hat
  // gar keinen Standardwert, daher zählt dort jeder nicht-leere Wert.
  const titleOverride = (title !== "" && title !== f.title) ? title : "";
  saveFlowState(id, {
    chargeable: rowState.chargeable,
    price: rowState.price,
    title: titleOverride,
    author: author,
    funktionsbeschreibung: isEmptyRte(funk) ? "" : funk,
    mehrwert: isEmptyRte(mehr) ? "" : mehr,
    pitchOneLiner: oneliner,
    pitchText: isEmptyRte(pitch) ? "" : pitch
  }, `save-status-detail-${id}`);
}

function renderRows(list) {
  const body = document.getElementById("adminBody");
  body.innerHTML = list.map(f => `
    <tr class="admin-row" data-id="${f.id}" onclick="toggleAdminRow(${f.id})">
      <td class="expand-cell"><span class="chevron">▶</span></td>
      <td class="id-cell">${padId(f.id)}</td>
      <td class="type-cell">${typeCell(f)}</td>
      <td class="flow-title-cell">${escapeHtml(getTitle(f))}<div class="customer-sub">${getAuthor(f) ? escapeHtml(getAuthor(f)) : '<span class="missing-text">–</span>'}</div></td>
      <td class="preview-cell">${previewText(effectiveText(f, "funktionsbeschreibung"), 18)}</td>
      <td class="chargeable-cell" onclick="event.stopPropagation()">
        <input type="checkbox" class="chargeable-checkbox" data-flow-id="${f.id}" ${isChargeable(f) ? "checked" : ""} onchange="onChargeableChange(this)">
      </td>
      <td class="price-cell" onclick="event.stopPropagation()">
        <span class="price-wrap" style="display:${isChargeable(f) ? "flex" : "none"}">
          <span class="price-prefix">€</span>
          <input type="text" inputmode="decimal" class="price-input" data-flow-id="${f.id}" value="${escapeAttr(getPrice(f))}" placeholder="–" onchange="onPriceChange(this)">
        </span>
      </td>
    </tr>
    <tr class="detail-row" id="admin-detail-${f.id}">
      <td colspan="7">
        <div class="admin-edit-grid">
          <div class="admin-edit-field">
            <p class="section-label">Titel</p>
            <input type="text" class="admin-text-input" id="title-input-${f.id}" value="${escapeAttr(getTitle(f))}">
          </div>
          <div class="admin-edit-field">
            <p class="section-label">Autor</p>
            <input type="text" class="admin-text-input" id="author-input-${f.id}" value="${escapeAttr(getAuthor(f))}">
          </div>
          <div class="admin-edit-field">
            <p class="section-label">Funktionsbeschreibung</p>
            ${rteToolbar()}
            <div class="rte-editor" id="rte-funk-${f.id}" contenteditable="true">${effectiveText(f, "funktionsbeschreibung")}</div>
          </div>
          <div class="admin-edit-field">
            <p class="section-label">Mehrwert für den Kunden</p>
            ${rteToolbar()}
            <div class="rte-editor" id="rte-mehr-${f.id}" contenteditable="true">${effectiveText(f, "mehrwert")}</div>
          </div>
          <div class="admin-edit-field">
            <p class="section-label">Sales Pitch</p>
            <label class="admin-edit-sublabel" for="pitch-oneliner-${f.id}">Einzeiler</label>
            <input type="text" class="admin-text-input" id="pitch-oneliner-${f.id}" value="${escapeAttr(effectiveText(f, "pitchOneLiner"))}">
            <label class="admin-edit-sublabel">Text</label>
            ${rteToolbar()}
            <div class="rte-editor" id="rte-pitch-${f.id}" contenteditable="true">${effectiveText(f, "pitchText")}</div>
          </div>
          <div class="admin-edit-actions">
            <button type="button" class="modal-submit admin-save-btn" onclick="event.stopPropagation(); saveTextFields(${f.id})">Speichern</button>
            <span class="save-status" id="save-status-detail-${f.id}"></span>
          </div>
        </div>
      </td>
    </tr>
  `).join("");
  const totalUnit = flowsMeta.length === 1 ? " Eintrag" : " Einträge";
  document.getElementById("count").textContent = list.length === flowsMeta.length
    ? list.length + totalUnit
    : list.length + " von " + flowsMeta.length + totalUnit;
}

// Freitext-Suche (1:1 vom Frontend übernommen): mehrere Suchbegriffe
// (getrennt durch Leerzeichen) werden als UND-Suche behandelt.
function searchableText(f) {
  return [
    getTitle(f),
    f.direction || "",
    getAuthor(f),
    typeCell(f).replace(/<[^>]+>/g, ""),
    effectiveText(f, "funktionsbeschreibung").replace(/<[^>]+>/g, "")
  ].join(" ").toLowerCase();
}

// Zustand der Spalten-Filter (1:1 vom Frontend übernommen, reduziert auf die
// im Admin-Bereich vorhandenen Spalten).
const columnFilters = {
  typ: "",
  titel: "",
  funktion: "",
  kostenpflichtig: "all",
  preis: "all"
};

function matchesColumnFilters(f) {
  if (columnFilters.typ) {
    const typText = typeCell(f).replace(/<[^>]+>/g, "").toLowerCase();
    if (!typText.includes(columnFilters.typ)) return false;
  }
  if (columnFilters.titel) {
    const titelText = (getTitle(f) + " " + getAuthor(f)).toLowerCase();
    if (!titelText.includes(columnFilters.titel)) return false;
  }
  if (columnFilters.funktion) {
    const funkText = effectiveText(f, "funktionsbeschreibung").replace(/<[^>]+>/g, "").toLowerCase();
    if (!funkText.includes(columnFilters.funktion)) return false;
  }
  if (columnFilters.kostenpflichtig === "yes" && !isChargeable(f)) return false;
  if (columnFilters.kostenpflichtig === "no" && isChargeable(f)) return false;
  if (columnFilters.preis === "yes" && !getPrice(f)) return false;
  if (columnFilters.preis === "no" && getPrice(f)) return false;
  return true;
}

function applyFilter() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const filtered = flowsMeta.filter(f => {
    if (!matchesColumnFilters(f)) return false;
    if (!terms.length) return true;
    const haystack = searchableText(f);
    return terms.every(term => haystack.includes(term));
  });
  renderRows(filtered);
}

function onColumnFilterChange() {
  columnFilters.typ = document.getElementById("filterTyp").value.trim().toLowerCase();
  columnFilters.titel = document.getElementById("filterTitel").value.trim().toLowerCase();
  columnFilters.funktion = document.getElementById("filterFunktion").value.trim().toLowerCase();
  columnFilters.kostenpflichtig = document.getElementById("filterKostenpflichtig").value;
  columnFilters.preis = document.getElementById("filterPreis").value;
  applyFilter();
}

function init() {
  Promise.all([
    fetch(FLOWS_META_FILE, { cache: "no-store" }).then(r => (r.ok ? r.json() : [])),
    fetch(STATE_FILE, { cache: "no-store" }).then(r => (r.ok ? r.json() : {}))
  ]).then(([meta, state]) => {
    flowsMeta = Array.isArray(meta) ? meta : [];
    const rawState = (state && typeof state === "object") ? state : {};
    serverState = normalizeServerState(rawState, flowsMeta);

    document.getElementById("search").addEventListener("input", applyFilter);
    ["filterTyp", "filterTitel", "filterFunktion"].forEach(id => {
      document.getElementById(id).addEventListener("input", onColumnFilterChange);
    });
    ["filterKostenpflichtig", "filterPreis"].forEach(id => {
      document.getElementById(id).addEventListener("change", onColumnFilterChange);
    });

    applyFilter();
  });
}

init();
