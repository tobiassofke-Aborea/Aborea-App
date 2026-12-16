(() => {
'use strict';

// ============ Konstanten ============
const W = 5670, H = 4016;
const TILE = 512;
const LEVELS = [
  { f: 1, cols: 12, rows: 8, w: 5670, h: 4016 },
  { f: 2, cols: 6, rows: 4, w: 2835, h: 2008 },
  { f: 4, cols: 3, rows: 2, w: 1418, h: 1004 },
];
const LS_DRAFT = 'aborea-map-draft-v1';
const LS_UI = 'aborea-map-ui-v3';

const ICONS = {
  stadt:   ['Stadt', 'M3 21V10l4-3 4 3v11 M11 21V6l3-3 3 3v15 M17 21v-8h4v8 M2 21h20'],
  burg:    ['Burg', 'M5 21V9h2.5v2h3V9h3v2h3V9H19v12 M3 21h18 M10 21v-4h4v4'],
  dorf:    ['Dorf', 'M3 11l9-7 9 7 M5 10v11h14V10 M10 21v-6h4v6'],
  taverne: ['Taverne', 'M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z M15 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2 M5 8c0-2 2-4 5-4s5 2 5 4'],
  tempel:  ['Tempel', 'M3 9l9-5 9 5z M5.5 9v9 M10 9v9 M14 9v9 M18.5 9v9 M3 21h18 M4 18h16'],
  hoehle:  ['Höhle', 'M3 20c0-9 4-15 9-15s9 6 9 15z M9 20v-5a3 3 0 0 1 6 0v5'],
  ruine:   ['Ruine', 'M3 21h18 M6 21V9l2.5-1v13 M11 21V5l3 2-1.5 2 1.5 2v10 M17.5 21v-6l2 1v5'],
  lager:   ['Lager', 'M3 20L12 4l9 16z M12 4v16 M8.5 20L12 14l3.5 6'],
  schatz:  ['Schatz', 'M3 10h18v10H3z M3 10a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4 M10 12h4v3h-4z'],
  gefahr:  ['Gefahr', 'M12 3a8 8 0 0 0-8 8c0 3 1.5 5 4 6v3h8v-3c2.5-1 4-3 4-6a8 8 0 0 0-8-8z M7.7 11a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0 M13.7 11a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0 M11 20v-2 M13 20v-2'],
  kampf:   ['Kampf', 'M5 5l11 11 M5 5v3 M5 5h3 M19 5L8 16 M19 5v3 M19 5h-3 M13.5 18.5l5-5 M10.5 18.5l-5-5 M16 16l3 3 M8 16l-3 3'],
  quest:   ['Auftrag', 'M12 4v10 M12 19v.5'],
  frage:   ['Geheimnis', 'M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.7V15 M12 19v.5'],
  hafen:   ['Hafen', 'M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M12 7v14 M8 10h8 M4 13a8 8 0 0 0 16 0 M4 13l2 1.5 M20 13l-2 1.5'],
  portal:  ['Portal', 'M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 11a1 1 0 1 0 1 1'],
  gruppe:  ['Heldengruppe', 'M6 21V3 M6 4h11l-2 4 2 4H6'],
  person:  ['Person', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0'],
  karte:   ['Regionalkarte', 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14'],
  stern:   ['Stern', 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'],
};
const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const FILLS = {
  flat: ['Fläche', []],
  wald: ['Wald', [['M15 6L24 24H6Z M44 32L52 48H36Z', 'fs'], ['M15 24v6 M44 48v5 M45 19v6', 's'], [circ(45, 13, 6.5), 'fs']]],
  huegel: ['Hügel', [['M4 40Q19 20 34 40 M30 16Q43 2 56 16', 's'], ['M17 33l3 3 M22 31l3 4 M42 11l3 3', 's']]],
  gebirge: ['Gebirge', [['M4 42L17 20L30 42 M26 34L38 12L52 38', 's'], ['M17 20l-3 8 M38 12l-3 9', 's']]],
  sumpf: ['Sumpf', [['M12 24l-3-8 M15 24v-10 M18 24l3-8 M44 20l-2-6 M46 20v-8 M48 20l2-6', 's'], ['M30 44h20 M34 49h12 M4 54h12 M6 32h10', 's']]],
  wueste: ['Wüste', [[circ(8, 10, 1.6) + circ(30, 22, 1.6) + circ(50, 8, 1.6) + circ(14, 44, 1.6) + circ(40, 52, 1.6) + circ(54, 34, 1.6), 'f'], ['M18 34q8-6 16 0', 's']]],
  schraffur: ['Schraffur', [['M0 30L30 0 M0 60L60 0 M30 60L60 30', 's']]],
};
// iOS-Systemfarben (dunkel)
/* Farben passend zum Charakterbogen: Erd- und Tintentöne, die auf der Pergamentkarte gut zu sehen sind */
const COLORS = ['#a3302a', '#c4621a', '#c9a227', '#3d6b35', '#2f7f86', '#2d5a87', '#6a3f8c', '#6b4c25', '#6c6253', '#2a231b'];
const TEXT_COLORS = ['#2b1d0e', '#f4ecd8', '#a3302a', '#2d5a87', '#c9a227', '#1c1c1e'];
const SIZES = [[0.8, 'S'], [1, 'M'], [1.35, 'L']];
const STYLES = [['solid', 'Linie'], ['dashed', 'Striche'], ['dotted', 'Punkte']];
const TRAVEL = [
  ['Zu Land', [
    ['fuss', 'Zu Fuß', 30, 4], ['fuss_eil', 'Gewaltmarsch', 45, 5], ['karren', 'Ochsenkarren', 20, 2.5],
    ['kutsche', 'Kutsche', 40, 6], ['pferd', 'Pferd', 50, 7], ['pferd_eil', 'Reiter in Eile', 70, 10],
    ['kurier', 'Kurier mit Pferdewechsel', 120, 12], ['stafette', 'Reiterstafette', 200, 15],
  ]],
  ['Zu Wasser', [
    ['ruderboot', 'Ruderboot', 30, 3], ['fluss_ab', 'Flussschiff abwärts', 120, 8], ['fluss_auf', 'Flussschiff aufwärts', 25, 2.5],
    ['kogge', 'Kogge', 120, 7], ['karavelle', 'Karavelle', 130, 7], ['galeere', 'Galeere', 110, 8],
    ['langschiff', 'Langschiff', 150, 10], ['linienschiff', 'Linienschiff', 110, 7], ['fregatte', 'Fregatte', 140, 9], ['schaluppe', 'Schaluppe', 190, 12],
  ]],
];
const TRAVEL_MAP = Object.fromEntries(TRAVEL.flatMap(g => g[1]).map(t => [t[0], t]));
const DEFAULT_SETTINGS = {
  kmPerPx: 500 / 294.3, kmPerDay: 30, travel: 'fuss',
  grid: { on: false, type: 'hex', sizeKm: 50, color: '#ffffff', opacity: 0.3 },
};
// UI-Symbole im Stil der SF Symbols
const UI = {
  plus: 'M12 5v14 M5 12h14',
  xmark: 'M7 7l10 10 M17 7L7 17',
  chev: 'M9 6l6 6-6 6',
  settings: 'M4 7h9 M17 7h3 M4 17h3 M11 17h9 M15 5v4 M9 15v4',
  ruler: 'M3 16L16 3l5 5L8 21z M7 12l2 2 M10 9l2 2 M13 6l2 2',
  undo: 'M9 14L4 9l5-5 M4 9h11a5 5 0 0 1 0 10h-3',
  pin: 'M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  text: 'M5 5h14 M12 5v14 M9 19h6',
  route: 'M5 19c4 0 3-7 7-7s3-7 7-7',
  area: 'M4 8l7-4 9 5-3 10-11-1z',
  rmap: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14',
};
const uiIcon = (k, extra = '') => `<svg class="i" viewBox="0 0 24 24" ${extra}><path d="${UI[k]}"/></svg>`;

// ============ Hilfsfunktionen ============
const $ = (s, r = document) => r.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 0) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const uid = () => 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r1 = v => Math.round(v * 10) / 10;
const coarse = matchMedia('(pointer: coarse)').matches;
const wide = () => innerWidth > 820;
function luma(hex) {
  const h = String(hex).replace('#', ''); if (h.length < 6) return 0.5;
  return (0.299 * parseInt(h.slice(0, 2), 16) + 0.587 * parseInt(h.slice(2, 4), 16) + 0.114 * parseInt(h.slice(4, 6), 16)) / 255;
}
function shade(hex, amt) {
  const h = String(hex).replace('#', ''); if (h.length < 6) return hex;
  return '#' + [0, 2, 4].map(i => clamp(Math.round(parseInt(h.slice(i, i + 2), 16) * (1 + amt)), 0, 255).toString(16).padStart(2, '0')).join('');
}
const fgFor = c => luma(c) > 0.7 ? '#1c1c1e' : '#fff';
const haloFor = c => luma(c) > 0.5 ? 'rgba(15,15,15,0.75)' : 'rgba(240,230,200,0.75)';
function merge(base, add) {
  for (const k in add) {
    if (add[k] && typeof add[k] === 'object' && !Array.isArray(add[k]) && base[k] && typeof base[k] === 'object') merge(base[k], add[k]);
    else base[k] = add[k];
  }
  return base;
}
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
/* Akzentfarbe der App (hell: Leder, dunkel: Gold) für Auswahl, Entwürfe und Messen */
const ACC = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6b4c25';
function iconSvg(name, color, sw = 2.2) {
  const ic = ICONS[name] || ICONS.stern;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${ic[1]}"/></svg>`;
}
function fillShapesSvg(fill, color) {
  const sc = shade(color, -0.35);
  return (FILLS[fill] || FILLS.flat)[1].map(([d, m]) =>
    `<path d="${d}" fill="${m.includes('f') ? color : 'none'}" stroke="${m.includes('s') ? sc : 'none'}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
}
function pathLenPx(pts, closed) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  if (closed && pts.length > 2) L += Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]);
  return L;
}
function travelOf(mode) {
  mode = mode || state.settings.travel;
  if (mode === 'custom' || !TRAVEL_MAP[mode]) return { label: 'Eigenes Tempo', kmd: state.settings.kmPerDay || 1, kmh: (state.settings.kmPerDay || 1) / 8 };
  const t = TRAVEL_MAP[mode]; return { label: t[1], kmd: t[2], kmh: t[3] };
}
const kmOf = px => px * state.settings.kmPerPx;
const kmText = km => `${fmt(km, km < 10 ? 1 : 0)} km`;
function travelTime(km, mode) {
  const t = travelOf(mode), d = km / t.kmd;
  if (d < 1) { const h = km / t.kmh; return h < 1 ? `${fmt(Math.max(5, Math.round(h * 60 / 5) * 5))} Min.` : `${fmt(h, 1)} Std.`; }
  return `${fmt(d, 1)} ${d === 1 ? 'Tag' : 'Tage'}`;
}
const distText = (px, mode) => `${kmText(kmOf(px))} · ${travelTime(kmOf(px), mode)}`;
function travelOptions(val, withDefault) {
  let h = withDefault ? `<option value="" ${!val ? 'selected' : ''}>Standard (${esc(travelOf().label)})</option>` : '';
  for (const [g, list] of TRAVEL) h += `<optgroup label="${g}">` + list.map(t => `<option value="${t[0]}" ${t[0] === val ? 'selected' : ''}>${esc(t[1])}</option>`).join('') + '</optgroup>';
  return h + `<option value="custom" ${val === 'custom' ? 'selected' : ''}>Eigenes Tempo</option>`;
}

// ============ Zustand ============
function normalize(s) {
  s = s || {};
  const st = merge(clone(DEFAULT_SETTINGS), s.settings || {}); delete st.fog;
  return { rev: s.rev || '0', savedAt: s.savedAt || 0, items: Array.isArray(s.items) ? s.items : [], settings: st };
}
function readEmbedded() { try { return JSON.parse(($('#map-state') || {}).textContent || '{}'); } catch (e) { return {}; } }
const embedded = normalize(readEmbedded());
let state = embedded, dirty = false, loadedDraft = false;
const draftLS = lsGet(LS_DRAFT);
if (draftLS && draftLS.dirty && draftLS.baseRev === embedded.rev && draftLS.data) { state = normalize(draftLS.data); dirty = true; loadedDraft = true; }
const ui = merge({ cam: null, opts: {} }, lsGet(LS_UI) || {});
const opts = merge({
  icon: 'stadt', color: '#a3302a', size: 1, textSize: 48, textColor: '#2b1d0e',
  pathColor: '#a3302a', pathStyle: 'dashed', areaColor: '#3d6b35', areaFill: 'wald',
}, ui.opts || {});

let rmNext = false;                      // nächstes Symbol bekommt gleich eine Regionalkarte
let mode = 'browse';                     // browse | pin | text | path | area | measure | calibrate
let selId = null, selVertex = null, sheetView = 'list';
let cam = { x: 0, y: 0, z: 0.2 };
let draft = null, measure = null, hoverMap = null, lastClick = null, lastTap = null;
let spaceDown = false, lsWarned = false;
let artifactCap = null;

// ============ Verlauf ============
const undoStack = [], redoStack = [];
const snap = () => ({ items: JSON.stringify(state.items), settings: JSON.stringify(state.settings) });
let lastSnap = snap();
function commit() {
  const s = snap();
  if (s.items === lastSnap.items && s.settings === lastSnap.settings) return;
  undoStack.push(lastSnap); if (undoStack.length > 60) undoStack.shift();
  redoStack.length = 0; lastSnap = s; markDirty();
}
function restore(s) {
  state.items = JSON.parse(s.items); state.settings = JSON.parse(s.settings); lastSnap = s;
  if (selId && !getItem(selId)) { selId = null; if (sheetView === 'detail') sheetView = 'list'; }
  selVertex = null; renderAll(); markDirty();
}
function undo() { if (!undoStack.length) return; redoStack.push(snap()); restore(undoStack.pop()); }
function redo() { if (!redoStack.length) return; undoStack.push(snap()); restore(redoStack.pop()); }
let lsTimer = null;
function markDirty() {
  dirty = true; updateChrome();
  clearTimeout(lsTimer);
  lsTimer = setTimeout(() => {
    if (!lsSet(LS_DRAFT, { baseRev: embedded.rev, dirty: true, data: stateForSave() }) && !lsWarned) { lsWarned = true; toast('Zwischenspeichern auf dem Gerät nicht möglich – bitte sichern.'); }
  }, 400);
}
const stateForSave = () => ({ rev: state.rev, savedAt: state.savedAt, items: state.items, settings: state.settings });
let uiTimer = null;
const saveUi = () => { clearTimeout(uiTimer); uiTimer = setTimeout(() => lsSet(LS_UI, { cam, opts }), 300); };
const getItem = id => state.items.find(i => i.id === id);
const selItem = () => (selId ? getItem(selId) : null);
const isVisible = () => true;

// ============ Aufbau ============
document.body.innerHTML = `
<main id="viewport">
  <div id="world">
    <div id="tiles"><img id="base" src="map-base.jpg" alt="" style="left:0;top:0;width:${W}px;height:${H}px"></div>
    <svg id="vec" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="pointer-events:none">
      <defs id="defs"></defs><defs id="patdefs"></defs>
      <g id="g-grid"></g><g id="g-areas"></g><g id="g-paths"></g><g id="g-texts"></g><g id="g-temp"></g>
    </svg>
  </div>
  <div id="pins"></div>
  <div id="handles"></div>
  <div id="hover-tip"></div>
</main>
<div id="controls">
  <div class="ctrl-group">
    <button id="c-settings" aria-label="Einstellungen">${uiIcon('settings')}</button>
    <button id="c-measure" aria-label="Entfernung messen">${uiIcon('ruler')}</button>
  </div>
  <div class="ctrl-group" id="undo"><button id="c-undo" aria-label="Widerrufen">${uiIcon('undo')}</button></div>
</div>
<div id="pills"><button id="savepill" class="pill">Sichern</button></div>
<div id="banner"></div>
<aside id="sheet"><div id="sheet-head"><div id="grabber"></div><div id="head-row"></div></div><div id="sheet-body"></div></aside>
<div id="menu-bg"></div><div id="menu"></div>
<div id="modal"><div class="box"></div></div>
<div id="toast"></div>
<div id="sab-probe" style="position:fixed;left:-99px;top:0;width:1px;height:env(safe-area-inset-bottom,0px);visibility:hidden"></div>
`;

const vp = $('#viewport'), world = $('#world'), pinsEl = $('#pins'), handlesEl = $('#handles'), tilesEl = $('#tiles');
const sheet = $('#sheet'), sheetHead = $('#sheet-head'), headRow = $('#head-row'), body = $('#sheet-body'), banner = $('#banner');
let rect = vp.getBoundingClientRect();

// Klicks, die der Browser nach einem schon verarbeiteten Fingertipp nachschiebt, verwerfen
let ghostUntil = 0;
document.addEventListener('click', e => { if (Date.now() < ghostUntil && e.pointerType !== 'mouse') { ghostUntil = 0; e.stopPropagation(); e.preventDefault(); } }, true);
function onTap(el, fn) {
  let lastTouch = 0;
  el.addEventListener('pointerup', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen') { lastTouch = Date.now(); ghostUntil = lastTouch + 800; fn(e); } });
  el.addEventListener('click', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen' || Date.now() - lastTouch < 900) return; fn(e); });
}

// ============ Kacheln ============
const tileEls = new Map();
let curLevel = -1, cleanupTimer = null, tileRaf = 0;
const pickLevel = () => clamp(Math.floor(Math.log2(1 / (cam.z * (window.devicePixelRatio || 1)))), 0, LEVELS.length - 1);
function updateTiles() {
  tileRaf = 0;
  const L = pickLevel(), lv = LEVELS[L], span = TILE * lv.f, margin = span * 0.5;
  const x0 = -cam.x / cam.z - margin, y0 = -cam.y / cam.z - margin;
  const x1 = x0 + rect.width / cam.z + 2 * margin, y1 = y0 + rect.height / cam.z + 2 * margin;
  const cx0 = clamp(Math.floor(x0 / span), 0, lv.cols - 1), cx1 = clamp(Math.floor(x1 / span), 0, lv.cols - 1);
  const cy0 = clamp(Math.floor(y0 / span), 0, lv.rows - 1), cy1 = clamp(Math.floor(y1 / span), 0, lv.rows - 1);
  const need = new Set();
  for (let ty = cy0; ty <= cy1; ty++) for (let tx = cx0; tx <= cx1; tx++) {
    const key = `${L}/${tx}_${ty}`; need.add(key);
    if (tileEls.has(key)) continue;
    const pw = Math.min(TILE + 1, lv.w - tx * TILE), ph = Math.min(TILE + 1, lv.h - ty * TILE);
    const im = document.createElement('img');
    im.decoding = 'async'; im.alt = '';
    im.style.cssText = `left:${tx * span}px;top:${ty * span}px;width:${pw * lv.f}px;height:${ph * lv.f}px;z-index:${10 - L};opacity:0`;
    im.onload = () => { im.style.opacity = 1; };
    im.src = `tiles/${key}.jpg`;
    tilesEl.appendChild(im); tileEls.set(key, im);
  }
  for (const [key, el] of tileEls) if (!need.has(key) && +key.split('/')[0] === L) { el.remove(); tileEls.delete(key); }
  if (L !== curLevel) {
    curLevel = L; clearTimeout(cleanupTimer);
    cleanupTimer = setTimeout(() => { for (const [key, el] of tileEls) if (+key.split('/')[0] !== curLevel) { el.remove(); tileEls.delete(key); } }, 1200);
  }
}
const scheduleTiles = () => { if (!tileRaf) tileRaf = requestAnimationFrame(updateTiles); };

// ============ Kartenansicht ============
const containZ = () => Math.min(rect.width / W, rect.height / H);
const minZ = () => containZ() * 0.7;
const toMap = p => ({ x: (p.x - cam.x) / cam.z, y: (p.y - cam.y) / cam.z });
const toScreen = (x, y) => ({ x: x * cam.z + cam.x, y: y * cam.z + cam.y });
const local = e => ({ x: e.clientX - rect.left, y: e.clientY - rect.top });
// sichtbarer Kartenbereich (ohne Sheet bzw. Seitenleiste)
function visibleArea() {
  if (wide()) { const l = sheet.getBoundingClientRect().right + 12; return { x0: l, y0: 0, x1: rect.width, y1: rect.height }; }
  return { x0: 0, y0: 0, x1: rect.width, y1: rect.height - sheetVisible() };
}
function fit() {
  const a = visibleArea(), w = a.x1 - a.x0, h = a.y1 - a.y0;
  const z = Math.min(w / W, h / H);
  cam = { z, x: a.x0 + (w - W * z) / 2, y: a.y0 + (h - H * z) / 2 };
  applyCam();
}
function initialView() {
  if (rect.height > rect.width) { const z = rect.height / H; cam = { z, x: (rect.width - W * z) / 2, y: 0 }; applyCam(); }
  else fit();
}
function zoomAt(px, py, f) {
  const z = clamp(cam.z * f, minZ(), 4), m = toMap({ x: px, y: py });
  cam.z = z; cam.x = px - m.x * z; cam.y = py - m.y * z; applyCam();
}
function centerOn(x, y) {
  if (cam.z < 0.5) cam.z = 0.6;
  const a = visibleArea();
  cam.x = (a.x0 + a.x1) / 2 - x * cam.z; cam.y = (a.y0 + a.y1) / 2 - y * cam.z; applyCam();
}
let gridPathEl = null;
function applyCam() {
  world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`;
  if (gridPathEl) gridPathEl.setAttribute('stroke-width', 1.2 / cam.z);
  positionOverlay(); scheduleTiles(); saveUi();
}

// ============ Sheet: Höhenstufen und Ziehen (Handy) ============
let detent = 'min', sheetOffset = 0;
const sab = () => $('#sab-probe').offsetHeight || 0;
function detentPx(d) {
  const full = sheet.offsetHeight;
  if (d === 'min') return Math.min(full, sheetHead.offsetHeight + sab());
  if (d === 'mid') return Math.min(full, Math.round(innerHeight * 0.5));
  return full;
}
const sheetVisible = () => wide() ? 0 : sheet.offsetHeight - sheetOffset;
function setDetent(d) {
  detent = d;
  if (wide()) { sheetOffset = 0; sheet.style.transform = ''; body.style.height = ''; body.style.flex = ''; return; }
  const vis = detentPx(d);
  sheetOffset = sheet.offsetHeight - vis;
  sheet.style.transform = `translateY(${sheetOffset}px)`;
  body.style.flex = '0 0 auto';
  body.style.height = Math.max(0, vis - sheetHead.offsetHeight) + 'px';
}
let sdrag = null;
sheetHead.addEventListener('pointerdown', e => {
  if (wide()) return;
  if (e.target.closest('input, select, textarea, button') && !e.target.closest('#grabber')) return;
  sdrag = { y0: e.clientY, off0: sheetOffset, moved: false, lastY: e.clientY, lastT: performance.now(), v: 0, grab: !!e.target.closest('#grabber') };
  try { sheetHead.setPointerCapture(e.pointerId); } catch (_) { }
});
sheetHead.addEventListener('pointermove', e => {
  if (!sdrag) return;
  const dy = e.clientY - sdrag.y0;
  if (!sdrag.moved && Math.abs(dy) < 6) return;
  if (!sdrag.moved) { sdrag.moved = true; sheet.classList.add('dragging'); body.style.height = Math.max(0, sheet.offsetHeight - sheetHead.offsetHeight) + 'px'; }
  const now = performance.now();
  sdrag.v = (e.clientY - sdrag.lastY) / Math.max(1, now - sdrag.lastT); sdrag.lastY = e.clientY; sdrag.lastT = now;
  sheetOffset = clamp(sdrag.off0 + dy, 0, sheet.offsetHeight - detentPx('min'));
  sheet.style.transform = `translateY(${sheetOffset}px)`;
});
function endSheetDrag() {
  if (!sdrag) return;
  const d = sdrag; sdrag = null; sheet.classList.remove('dragging');
  if (!d.moved) { if (d.grab) setDetent(detent === 'min' ? 'mid' : 'min'); return; }
  const order = ['max', 'mid', 'min'];
  const vis = sheet.offsetHeight - sheetOffset;
  let best = order.reduce((b, k) => Math.abs(detentPx(k) - vis) < Math.abs(detentPx(b) - vis) ? k : b, 'mid');
  if (d.v > 0.6) best = vis > detentPx('mid') ? 'mid' : 'min';
  else if (d.v < -0.6) best = vis < detentPx('mid') ? 'mid' : 'max';
  setDetent(best);
}
sheetHead.addEventListener('pointerup', endSheetDrag);
sheetHead.addEventListener('pointercancel', endSheetDrag);
function openSheet(d) { if (!wide() && (detentPx(d) > sheetVisible() || d === 'min')) setDetent(d); }

// ============ Karte zeichnen ============
function renderAll() { renderVec(); renderPins(); renderSheet(); updateChrome(); renderBanner(); }
const dashFor = (style, w) => style === 'dashed' ? `${w * 3} ${w * 2}` : style === 'dotted' ? `0.1 ${w * 2.2}` : 'none';
function textSvg(it, extra = '') {
  const lines = String(it.text || '').split('\n'), lh = 1.15, n = lines.length;
  const halo = it.halo !== false ? `stroke="${haloFor(it.color)}" stroke-width="${it.size * 0.14}" paint-order="stroke" stroke-linejoin="round"` : '';
  const tsp = lines.map((l, i) => `<tspan x="${it.x}" dy="${i === 0 ? -(n - 1) / 2 * lh : lh}em">${esc(l) || ' '}</tspan>`).join('');
  return `<text x="${it.x}" y="${it.y}" font-family="'IM Fell English SC', 'Palatino Linotype', Georgia, serif" font-weight="${it.bold === false ? 500 : 700}" font-size="${it.size}" fill="${it.color}" ${halo} text-anchor="middle" dominant-baseline="middle" letter-spacing="${it.size * 0.06}" transform="rotate(${it.rot || 0} ${it.x} ${it.y})" ${extra}>${tsp}</text>`;
}
function centroid(pts) { let x = 0, y = 0; pts.forEach(p => { x += p[0]; y += p[1]; }); return [x / pts.length, y / pts.length]; }
function renderVec() {
  const s = state.settings, g = s.grid;
  let defs = '', grid = '';
  if (g.on && g.sizeKm > 0) {
    const w = g.sizeKm / s.kmPerPx; let tw, th, d;
    if (g.type === 'hex') { const a = w / Math.sqrt(3); tw = w; th = 3 * a; d = `M${w / 2},0 L${w},${a / 2} L${w},${1.5 * a} L${w / 2},${2 * a} L0,${1.5 * a} L0,${a / 2} Z M${w / 2},${2 * a} L${w / 2},${3 * a}`; }
    else { tw = th = w; d = `M${w},0 L0,0 L0,${w}`; }
    defs = `<pattern id="gridpat" patternUnits="userSpaceOnUse" width="${tw}" height="${th}"><path id="gridpath" d="${d}" fill="none" stroke="${g.color}" stroke-opacity="${g.opacity}" stroke-width="${1.2 / cam.z}"/></pattern>`;
    grid = `<rect width="${W}" height="${H}" fill="url(#gridpat)"/>`;
  }
  $('#defs').innerHTML = defs; $('#g-grid').innerHTML = grid; gridPathEl = $('#gridpath');
  let areas = '', paths = '', texts = '', pats = '';
  for (const it of state.items) {
    if (!isVisible(it)) continue;
    const sel = it.id === selId;
    if (it.type === 'area' && it.pts.length > 2) {
      const pts = it.pts.map(p => p.join(',')).join(' ');
      if (it.fill && it.fill !== 'flat') {
        const ps = it.pscale || 1;
        pats += `<pattern id="pat-${it.id}" patternUnits="userSpaceOnUse" width="${60 * ps}" height="${60 * ps}"><g transform="scale(${ps})">${fillShapesSvg(it.fill, it.color)}</g></pattern>`;
      }
      areas += `<polygon points="${pts}" fill="${it.color}" fill-opacity="${it.opacity ?? 0.2}" style="pointer-events:none"/>`;
      if (it.fill && it.fill !== 'flat') areas += `<polygon points="${pts}" fill="url(#pat-${it.id})" style="pointer-events:none"/>`;
      areas += `<polygon data-id="${it.id}" points="${pts}" fill="transparent" stroke="${sel ? ACC() : it.color}" stroke-width="${sel ? 3 : 2}" vector-effect="non-scaling-stroke" style="pointer-events:visiblePainted;cursor:pointer"/>`;
      if (it.showLabel !== false && it.name) { const c = centroid(it.pts); areas += textSvg({ x: c[0], y: c[1], text: it.name, size: 44, color: '#f2f2f7', rot: 0 }, 'style="pointer-events:none"'); }
    } else if (it.type === 'path' && it.pts.length > 1) {
      const pts = it.pts.map(p => p.join(',')).join(' '), w = it.width || 3, da = dashFor(it.style, w);
      if (sel) paths += `<polyline points="${pts}" fill="none" stroke="${ACC()}" stroke-opacity=".45" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="pointer-events:none"/>`;
      paths += `<polyline points="${pts}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="${w + 2}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke-dasharray="${da}" style="pointer-events:none"/>`;
      paths += `<polyline points="${pts}" fill="none" stroke="${it.color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke-dasharray="${da}" style="pointer-events:none"/>`;
      paths += `<polyline data-id="${it.id}" points="${pts}" fill="none" stroke="transparent" stroke-width="${coarse ? 26 : 14}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="pointer-events:stroke;cursor:pointer"/>`;
    } else if (it.type === 'text') {
      if (!it.text && !sel) continue;
      const t = it.text ? it : { ...it, text: 'Text' };
      texts += textSvg(t, `data-id="${it.id}" style="pointer-events:bounding-box;cursor:pointer"${!it.text ? ' opacity="0.45"' : ''}${sel ? ' text-decoration="underline"' : ''}`);
    }
  }
  $('#patdefs').innerHTML = pats; $('#g-areas').innerHTML = areas; $('#g-paths').innerHTML = paths; $('#g-texts').innerHTML = texts;
  renderTemp();
}
function renderTemp() {
  let t = '';
  if (draft && draft.pts.length) {
    const pts = draft.pts.slice(); if (hoverMap && !coarse) pts.push([hoverMap.x, hoverMap.y]);
    const p = pts.map(q => q.join(',')).join(' ');
    if (draft.type === 'area') t += `<polygon points="${p}" fill="${opts.areaColor}" fill-opacity="0.25" stroke="${ACC()}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="6 5"/>`;
    else t += `<polyline points="${p}" fill="none" stroke="${opts.pathColor}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-dasharray="${dashFor(opts.pathStyle, 3)}" stroke-linecap="round"/>`;
    const r = (coarse ? 7 : 5) / cam.z;
    draft.pts.forEach((q, i) => { t += `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="${i === 0 ? ACC() : '#fff'}" stroke="${i === 0 ? '#fff' : ACC()}" stroke-width="2" vector-effect="non-scaling-stroke"/>`; });
  }
  if (measure) {
    t += `<line x1="${measure.a.x}" y1="${measure.a.y}" x2="${measure.b.x}" y2="${measure.b.y}" stroke="#000" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".5"/>`;
    t += `<line x1="${measure.a.x}" y1="${measure.a.y}" x2="${measure.b.x}" y2="${measure.b.y}" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="7 6" vector-effect="non-scaling-stroke"/>`;
    for (const q of [measure.a, measure.b]) t += `<circle cx="${q.x}" cy="${q.y}" r="${5 / cam.z}" fill="${ACC()}" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  }
  $('#g-temp').innerHTML = t;
  updateBannerSub();
}
let pinEls = [];
function renderPins() {
  let h = '';
  for (const it of state.items) {
    if (it.type !== 'pin' || !isVisible(it)) continue;
    const d = Math.round(28 * (it.size || 1));
    const lab = it.showLabel !== false && it.name ? `<div class="plabel" style="top:${d / 2 + 3}px;font-size:${Math.round(11 + 2 * (it.size || 1))}px">${esc(it.name)}</div>` : '';
    const rm = it.rmap ? `<span class="rmdot" title="Regionalkarte">${uiIcon('rmap')}</span>` : '';
    h += `<div class="pin${it.id === selId ? ' sel' : ''}" data-id="${it.id}"><div class="badge" style="width:${d}px;height:${d}px;background:${it.color}">${iconSvg(it.icon, fgFor(it.color))}${rm}</div>${lab}</div>`;
  }
  pinsEl.innerHTML = h;
  pinEls = [...pinsEl.children].map(el => [el, getItem(el.dataset.id)]);
  renderHandles(); positionOverlay();
}
function renderHandles() {
  const it = selItem(); let h = '';
  if (it && it.pts && isVisible(it) && !draft && mode === 'browse') it.pts.forEach((p, i) => { h += `<div class="handle${i === selVertex ? ' on' : ''}" data-h="${i}"></div>`; });
  handlesEl.innerHTML = h;
}
function positionOverlay() {
  for (const [el, it] of pinEls) { if (!it) continue; const s = toScreen(it.x, it.y); el.style.transform = `translate(${s.x}px,${s.y}px)`; }
  const it = selItem();
  if (it && it.pts && handlesEl.children.length) [...handlesEl.children].forEach((el, i) => {
    const p = it.pts[i]; if (!p) return; const s = toScreen(p[0], p[1]); el.style.left = s.x + 'px'; el.style.top = s.y + 'px';
  });
}

// ============ Modi und Banner ============
function setMode(m) {
  if (m !== 'pin') rmNext = false;
  if (draft && m !== mode) draft = null;
  if (m !== 'measure' && m !== 'calibrate') measure = null;
  mode = m; lastClick = null;
  if (m !== 'browse') { if (selId) deselect(); if (sheetView === 'settings') sheetView = 'list'; renderSheet(); if (!wide()) setDetent('min'); }
  closeMenu();
  vp.style.cursor = m === 'browse' ? '' : 'crosshair';
  renderVec(); renderHandles(); renderBanner(); updateChrome();
}
const verb = coarse ? 'Tippe' : 'Klicke';
function renderBanner() {
  let h = '';
  const b = (a, l, cls = '') => `<button class="btn ${cls}" data-b="${a}">${l}</button>`;
  if (mode === 'pin') h = `<div class="b-title">${rmNext ? 'Regionalkarte hinzufügen' : 'Symbol hinzufügen'}</div><div class="b-sub">${verb} auf die Stelle in der Karte.</div><div class="b-row"><span class="grow"></span>${b('cancel', 'Abbrechen')}</div>`;
  else if (mode === 'text') h = `<div class="b-title">Text hinzufügen</div><div class="b-sub">${verb} auf die Stelle in der Karte.</div><div class="b-row"><span class="grow"></span>${b('cancel', 'Abbrechen')}</div>`;
  else if (mode === 'path' || mode === 'area') {
    h = `<div class="b-title">${draft && draft.editId ? 'Route verlängern' : mode === 'path' ? 'Route zeichnen' : 'Gebiet zeichnen'}</div><div class="b-sub" id="b-sub"></div>
      <div class="b-row">${b('back', 'Zurück', 'plain')}<span class="grow"></span>${b('cancel', 'Abbrechen')}${b('done', 'Fertig', 'primary')}</div>`;
  } else if (mode === 'measure') {
    h = `<div class="b-title">Entfernung messen</div><div class="b-sub" id="b-sub"></div>
      <div class="b-row"><select class="selbtn grow" data-b="travel">${travelOptions(state.settings.travel)}</select>${b('done', 'Fertig', 'primary')}</div>`;
  } else if (mode === 'calibrate') {
    h = `<div class="b-title">Maßstab kalibrieren</div><div class="b-sub">Ziehe eine Linie über die Maßstabsleiste unten rechts (0 bis 500 km).</div><div class="b-row"><span class="grow"></span>${b('cancel', 'Abbrechen')}</div>`;
  }
  banner.innerHTML = h; banner.classList.toggle('show', !!h); document.body.classList.toggle('has-banner', !!h);
  updateBannerSub();
}
function updateBannerSub() {
  const sub = $('#b-sub'); if (!sub) return;
  if (mode === 'measure') {
    sub.textContent = measure ? `${kmText(kmOf(Math.hypot(measure.b.x - measure.a.x, measure.b.y - measure.a.y)))} · ${travelTime(kmOf(Math.hypot(measure.b.x - measure.a.x, measure.b.y - measure.a.y)))}` : (coarse ? 'Mit einem Finger über die Karte ziehen.' : 'Über die Karte ziehen.');
  } else if (mode === 'path') {
    const n = draft ? draft.pts.length : 0;
    sub.textContent = n < 1 ? `${verb} auf den Startpunkt.` : n < 2 ? `${verb} auf den nächsten Punkt.` : distText(pathLenPx(draft.pts));
  } else if (mode === 'area') {
    const n = draft ? draft.pts.length : 0;
    sub.textContent = n < 3 ? `${verb} auf die Eckpunkte (noch ${3 - n}).` : `${n} Eckpunkte`;
  }
  const back = banner.querySelector('[data-b=back]'); if (back) back.disabled = !(draft && draft.pts.length);
  const done = banner.querySelector('[data-b=done]'); if (done && mode !== 'measure') done.disabled = !(draft && draft.pts.length >= (mode === 'area' ? 3 : 2));
}
onTap(banner, e => {
  const b = e.target.closest('button[data-b]'); if (!b || b.disabled) return;
  const a = b.dataset.b;
  if (a === 'cancel') setMode('browse');
  else if (a === 'back' && draft) { draft.pts.pop(); renderTemp(); }
  else if (a === 'done') { if (mode === 'measure') setMode('browse'); else finishDraft(); }
});
banner.addEventListener('change', e => {
  if (e.target.dataset.b === 'travel') { state.settings.travel = e.target.value; commit(); updateBannerSub(); if (e.target.value === 'custom') openSettings(); }
});

// ============ Objekte ============
function addItem(it) { state.items.push(it); commit(); select(it.id); }
function removeEmptyText(id) {
  const it = getItem(id);
  if (it && it.type === 'text' && !String(it.text || '').trim()) { state.items = state.items.filter(i => i !== it); commit(); }
}
function deselect() {
  const prev = selId; selId = null; selVertex = null;
  if (prev) removeEmptyText(prev);
  if (sheetView === 'detail') sheetView = 'list';
}
function select(id, d) {
  if (selId && selId !== id) removeEmptyText(selId);
  selId = id; selVertex = null;
  sheetView = id ? 'detail' : 'list';
  renderVec(); renderPins(); renderSheet();
  if (id) openSheet(d || 'mid');
}
function deleteSel() {
  const it = selItem(); if (!it) return;
  const name = { pin: 'Symbol', text: 'Text', path: 'Route', area: 'Gebiet' }[it.type];
  state.items = state.items.filter(i => i.id !== it.id); selId = null; selVertex = null; sheetView = 'list';
  commit(); renderAll(); if (!wide()) setDetent('min');
  toast(`${name} gelöscht`, 5000, 'Widerrufen', undo);
}
function finishDraft() {
  if (!draft) return;
  if (draft.pts.length < (draft.type === 'area' ? 3 : 2)) return;
  const d = draft; draft = null;
  if (d.editId && getItem(d.editId)) { getItem(d.editId).pts = d.pts; mode = 'browse'; vp.style.cursor = ''; commit(); renderBanner(); select(d.editId); return; }
  const it = d.type === 'area'
    ? { id: uid(), type: 'area', pts: d.pts, name: '', note: '', color: opts.areaColor, fill: opts.areaFill, opacity: opts.areaFill === 'flat' ? 0.3 : 0.15, pscale: 1, showLabel: true }
    : { id: uid(), type: 'path', pts: d.pts, name: '', note: '', color: opts.pathColor, style: opts.pathStyle, width: 3, mode: '' };
  mode = 'browse'; vp.style.cursor = ''; renderBanner(); addItem(it);
}
function deleteVertex() {
  const it = selItem(); if (!it || selVertex == null) return;
  if (it.pts.length <= (it.type === 'area' ? 3 : 2)) { toast('Weniger Punkte gehen nicht.'); return; }
  it.pts.splice(selVertex, 1); selVertex = null; commit(); renderVec(); renderHandles(); positionOverlay(); renderSheet();
}

// ============ Sheet-Inhalte ============
const TYPE_NAME = { pin: 'Symbol', text: 'Text', path: 'Route', area: 'Gebiet' };
function leadFor(it) {
  if (it.type === 'pin') return `<span class="lead" style="background:${it.color}">${iconSvg(it.icon, fgFor(it.color), 2.4)}</span>`;
  if (it.type === 'text') return `<span class="lead sq" style="background:var(--muted);color:var(--card)">${uiIcon('text', 'style="width:17px;height:17px"')}</span>`;
  return `<span class="lead sq" style="background:${it.color};color:${fgFor(it.color)}">${uiIcon(it.type === 'path' ? 'route' : 'area', 'style="width:17px;height:17px"')}</span>`;
}
function subFor(it) {
  if (it.rmap) return 'Regionalkarte' + (it.note ? ' · ' + esc(it.note.split('\n')[0]) : '');
  if (it.note) return esc(it.note.split('\n')[0]);
  if (it.type === 'pin') return esc((ICONS[it.icon] || ICONS.stern)[0]);
  if (it.type === 'path') return distText(pathLenPx(it.pts), it.mode);
  if (it.type === 'area') return esc(FILLS[it.fill || 'flat'][0]);
  return 'Text';
}
const titleFor = it => it.type === 'text' ? (it.text || 'Text').split('\n')[0] : (it.name || `${TYPE_NAME[it.type]} ohne Namen`);
function listHtml() {
  if (!state.items.length) return `<div class="empty"><b>Noch nichts auf der Karte</b>Tippe auf <span style="color:var(--blue)">+</span>, um Orte, Texte, Routen oder Gebiete hinzuzufügen.</div>`;
  let h = '';
  for (const [type, label] of [['pin', 'Orte'], ['path', 'Routen'], ['area', 'Gebiete'], ['text', 'Texte']]) {
    const items = state.items.filter(i => i.type === type)
      .sort((a, b) => titleFor(a).localeCompare(titleFor(b), 'de'));
    if (!items.length) continue;
    h += `<div class="sec"><div class="sec-title">${label}</div><div class="group">` + items.map(it =>
      `<button class="row ico tap" data-goto="${it.id}">${leadFor(it)}<span class="lbl"><div class="t">${esc(titleFor(it))}</div><div class="s">${subFor(it)}</div></span>${uiIcon('chev', 'class="i chev"')}</button>`).join('') + `</div></div>`;
  }
  return h;
}
const sw = (key, val, list, attr = 'f') => `<div class="swatches">${list.map(c => `<button data-${attr}="${key}" data-v="${c}" class="${String(c).toLowerCase() === String(val).toLowerCase() ? 'on' : ''}" style="background:${c}" aria-label="Farbe"></button>`).join('')}</div>`;
const segc = (key, val, options, attr = 'f') => `<div class="segc">${options.map(([v, l]) => `<button data-${attr}="${key}" data-v="${v}" class="${String(v) === String(val) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
const sec = (title, inner, foot = '') => `<div class="sec">${title ? `<div class="sec-title">${title}</div>` : ''}<div class="group">${inner}</div>${foot ? `<div class="sec-foot">${foot}</div>` : ''}</div>`;
const switchRow = (key, label, on, attr = 'f') => `<label class="row"><span class="lbl">${label}</span><input type="checkbox" class="switch" data-${attr}="${key}" ${on ? 'checked' : ''}></label>`;
function detailHtml(it) {
  let h = '';
  if (it.type === 'text') {
    h += sec('', `<div class="row"><textarea data-f="text" rows="2" placeholder="Text eingeben" style="min-height:60px">${esc(it.text)}</textarea></div>`);
    h += sec('Darstellung',
      `<div class="row"><span class="lbl" style="flex:0 0 74px">Größe</span><input type="range" class="slider" data-f="size" min="16" max="240" step="1" value="${it.size}"></div>` +
      `<div class="row"><span class="lbl" style="flex:0 0 74px">Drehung</span><input type="range" class="slider" data-f="rot" min="-90" max="90" step="1" value="${it.rot || 0}"></div>`);
    h += sec('Farbe', sw('color', it.color, TEXT_COLORS));
  } else {
    h += sec('', `<div class="row"><input type="text" data-f="name" value="${esc(it.name)}" placeholder="Name"></div><div class="row"><textarea data-f="note" placeholder="Notizen">${esc(it.note)}</textarea></div>`);
  }
  if (it.type === 'pin' || it.type === 'area') h += rmapSec(it);
  if (it.type === 'pin') {
    h += sec('Symbol', `<div class="icongrid">${Object.entries(ICONS).map(([k, v]) => `<button data-f="icon" data-v="${k}" class="${k === it.icon ? 'on' : ''}" aria-label="${v[0]}">${iconSvg(k, 'currentColor', 2)}</button>`).join('')}</div>`);
    h += sec('Farbe', sw('color', it.color, COLORS));
    h += sec('Größe', `<div class="padrow">${segc('size', it.size, SIZES)}</div>`);
    h += sec('', switchRow('showLabel', 'Name auf der Karte', it.showLabel !== false));
  }
  if (it.type === 'path') {
    const km = kmOf(pathLenPx(it.pts));
    h += sec('Reise',
      `<div class="row"><span class="lbl">Länge</span><span class="val">${kmText(km)}</span></div>` +
      `<div class="row"><span class="lbl">Unterwegs</span><select class="inline" data-f="mode">${travelOptions(it.mode || '', true)}</select></div>` +
      `<div class="row"><span class="lbl">Reisezeit</span><span class="val">${travelTime(km, it.mode)}</span></div>`);
    h += sec('Linie', `<div class="padrow">${segc('style', it.style || 'solid', STYLES)}</div>`);
    h += sec('Farbe', sw('color', it.color, COLORS));
  }
  if (it.type === 'area') {
    h += sec('Füllung', `<div class="fillgrid">${Object.entries(FILLS).map(([k, v]) => `<button data-f="fill" data-v="${k}" class="${k === (it.fill || 'flat') ? 'on' : ''}"><svg viewBox="0 0 60 40"><rect width="60" height="40" fill="${it.color}" fill-opacity="0.35"/><g transform="translate(0,-10)">${fillShapesSvg(k, it.color)}</g></svg>${v[0]}</button>`).join('')}</div>`);
    h += sec('Farbe', sw('color', it.color, COLORS));
    h += sec('', switchRow('showLabel', 'Name auf der Karte', it.showLabel !== false));
  }
  if (it.pts) {
    let rows = '';
    if (it.type === 'path') rows += `<button class="row action tap" data-a="extend">Route verlängern</button>`;
    if (selVertex != null) rows += `<button class="row action tap" data-a="delvertex" style="color:var(--red)">Markierten Punkt löschen</button>`;
    if (rows) h += sec('', rows, `${verb} auf einen Punkt, um ihn zu markieren. Ziehen verschiebt ihn.`);
    else h += `<div class="sec-foot" style="margin-top:8px">Punkte ziehen, um die Form zu ändern. ${verb} auf einen Punkt, um ihn zu markieren.</div>`;
  }
  h += sec('', `<button class="row danger tap" data-a="delete">${TYPE_NAME[it.type]} löschen</button>`);
  return h;
}
function settingsHtml() {
  const s = state.settings;
  let h = '';
  if (artifactCap) {
    h += sec('Sichern', `<div class="row"><span class="lbl">${dirty ? 'Nicht gesicherte Änderungen' : 'Alles gesichert'}</span>${dirty ? '<button class="btn primary" data-a="save">Sichern</button>' : `<span class="val">${state.savedAt ? new Date(state.savedAt).toLocaleDateString('de-DE') : ''}</span>`}</div>`,
      'Gesicherte Änderungen sind auf allen Geräten da. Bis dahin bleiben sie auf diesem Gerät gespeichert.');
  }
  else h += sec('Speichern', `<div class="row"><span class="lbl">Auf diesem Gerät</span><span class="val">automatisch</span></div>`, 'Was du einzeichnest, bleibt auf diesem Gerät gespeichert.');
  h += sec('Reisen',
    `<div class="row"><span class="lbl">Fortbewegung</span><select class="inline" data-s="travel">${travelOptions(s.travel)}</select></div>` +
    (s.travel === 'custom' ? `<div class="row"><span class="lbl">Eigenes Tempo</span><input type="number" inputmode="numeric" min="1" step="1" data-s="kmPerDay" value="${s.kmPerDay}"><span class="unit">km/Tag</span></div>` : `<div class="row"><span class="lbl">Tagesetappe</span><span class="val">${travelOf().kmd} km</span></div>`),
    'Gilt fürs Messen und für alle Routen ohne eigene Fortbewegung.');
  h += sec('Raster',
    switchRow('grid.on', 'Raster anzeigen', s.grid.on, 's') +
    (s.grid.on ? `<div class="padrow">${segc('grid.type', s.grid.type, [['hex', 'Hexfelder'], ['square', 'Quadrate']], 's')}</div><div class="row"><span class="lbl">Feldgröße</span><input type="number" inputmode="numeric" min="1" step="1" data-s="grid.sizeKm" value="${s.grid.sizeKm}"><span class="unit">km</span></div>` : ''));
  h += sec('Maßstab',
    `<div class="row"><span class="lbl">100 Pixel entsprechen</span><span class="val">${fmt(100 * s.kmPerPx, 1)} km</span></div>` +
    `<button class="row action tap" data-a="calibrate">Neu kalibrieren</button>` +
    (Math.abs(s.kmPerPx - DEFAULT_SETTINGS.kmPerPx) > 1e-9 ? `<button class="row action tap" data-a="scalereset">Auf Kartenmaßstab zurücksetzen</button>` : ''));
  h += `<div class="sec-foot" style="margin-top:22px">Karte: © 2018 ABOREA.de Düsseldorf. ABOREA ist eine eingetragene Marke und Spielwelt von Sebastian Witzmann.</div>`;
  return h;
}
function renderHead() {
  if (sheetView === 'detail' && selItem()) {
    const it = selItem();
    headRow.innerHTML = `<div class="head-row"><div class="head-title">${esc(it.type === 'text' ? 'Text' : (it.name || TYPE_NAME[it.type]))}</div><button class="roundbtn gray" data-h="close" aria-label="Schließen">${uiIcon('xmark')}</button></div>`;
  } else if (sheetView === 'settings') {
    headRow.innerHTML = `<div class="head-row"><div class="head-title">Karte</div><button class="textbtn" data-h="close">Fertig</button></div>`;
  } else {
    headRow.innerHTML = `<div class="head-row"><div class="head-title">Auf der Karte</div><button class="roundbtn blue" data-h="add" aria-label="Hinzufügen">${uiIcon('plus')}</button></div>`;
  }
}
function renderSheet() {
  if (sheetView === 'detail' && !selItem()) sheetView = 'list';
  renderHead();
  const st = body.scrollTop;
  body.innerHTML = sheetView === 'detail' ? detailHtml(selItem()) : sheetView === 'settings' ? settingsHtml() : listHtml();
  body.scrollTop = st; rmThumbs();
  if (!wide() && !sdrag) setDetent(detent);
}
function openSettings() { if (selId) deselect(); sheetView = 'settings'; renderVec(); renderPins(); renderSheet(); openSheet('max'); }

// Kopfzeile des Sheets
onTap(headRow, e => {
  const b = e.target.closest('[data-h]'); if (!b) return;
  if (b.dataset.h === 'add') openMenu(b);
  else if (b.dataset.h === 'close') {
    if (sheetView === 'settings') { sheetView = 'list'; renderSheet(); if (!wide()) setDetent('min'); }
    else { deselect(); renderVec(); renderPins(); renderSheet(); if (!wide()) setDetent('min'); }
  }
});

// Plus-Menü
function openMenu(anchor) {
  const r = anchor.getBoundingClientRect(), m = $('#menu');
  m.innerHTML = [['pin', 'Symbol'], ['rmap', 'Regionalkarte'], ['text', 'Text'], ['path', 'Route'], ['area', 'Gebiet']].map(([k, l]) => `<button data-m="${k}">${l}${uiIcon(k === 'path' ? 'route' : k)}</button>`).join('');
  m.classList.add('show'); $('#menu-bg').classList.add('show');
  m.style.left = clamp(r.right - 250, 8, innerWidth - 258) + 'px';
  if (r.top > innerHeight / 2) { m.style.top = ''; m.style.bottom = (innerHeight - r.top + 8) + 'px'; }
  else { m.style.bottom = ''; m.style.top = (r.bottom + 8) + 'px'; }
}
function closeMenu() { $('#menu').classList.remove('show'); $('#menu-bg').classList.remove('show'); }
onTap($('#menu-bg'), closeMenu);
onTap($('#menu'), e => { const b = e.target.closest('[data-m]'); if (!b) return; closeMenu(); rmNext = b.dataset.m === 'rmap'; setMode(rmNext ? 'pin' : b.dataset.m); });

// Eingaben im Sheet-Inhalt
function setPath(obj, path, v) { const k = path.split('.'); let o = obj; while (k.length > 1) o = o[k.shift()]; o[k[0]] = v; }
function parse(el, raw) {
  if (el.type === 'checkbox') return el.checked;
  if (el.type === 'range' || el.type === 'number') return Number(raw);
  if (raw === 'true' || raw === 'false') return raw === 'true';
  if (/^-?\d+(\.\d+)?$/.test(raw) && el.dataset.f === 'size') return Number(raw);
  return raw;
}
function rememberOpt(it, key, v) {
  const map = { pin: { icon: 'icon', color: 'color', size: 'size' }, text: { color: 'textColor', size: 'textSize' }, path: { color: 'pathColor', style: 'pathStyle' }, area: { color: 'areaColor', fill: 'areaFill' } };
  const k = (map[it.type] || {})[key]; if (k) { opts[k] = v; saveUi(); }
}
function applyField(el, raw, final) {
  if (el.dataset.f) {
    const it = selItem(); if (!it) return;
    const key = el.dataset.f, v = parse(el, raw);
    it[key] = v; rememberOpt(it, key, v);
    if (key === 'fill') it.opacity = v === 'flat' ? 0.3 : 0.15;
    renderVec(); renderPins();
    if (key === 'name' && sheetView === 'detail') renderHead();
    if (final) commit(); else markDirty();
  } else if (el.dataset.s) {
    setPath(state.settings, el.dataset.s, parse(el, raw));
    renderVec();
    if (final) commit(); else markDirty();
  }
}
body.addEventListener('input', e => {
  const el = e.target;
  if (el.type === 'checkbox' || el.tagName === 'SELECT') return;
  applyField(el, el.value, false);
});
body.addEventListener('change', e => {
  const el = e.target;
  applyField(el, el.value, true);
  if (el.type === 'checkbox' || el.tagName === 'SELECT' || el.type === 'number') renderSheet();
});
body.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.goto) {
    const it = getItem(b.dataset.goto); if (!it) return;
    let x = it.x, y = it.y;
    if (it.pts) { const xs = it.pts.map(p => p[0]), ys = it.pts.map(p => p[1]); x = (Math.min(...xs) + Math.max(...xs)) / 2; y = (Math.min(...ys) + Math.max(...ys)) / 2; }
    select(it.id, 'mid'); centerOn(x, y); return;
  }
  if (b.dataset.v !== undefined && (b.dataset.f || b.dataset.s)) { applyField(b, b.dataset.v, true); renderSheet(); return; }
  const a = b.dataset.a;
  if (a === 'delete') deleteSel();
  else if (a === 'delvertex') deleteVertex();
  else if (a === 'extend') { const it = selItem(); if (!it) return; const id = it.id; setMode('path'); draft = { type: 'path', pts: getItem(id).pts.slice(), editId: id }; renderTemp(); renderBanner(); }
  else if (a === 'save') save();
  else if (a === 'rmadd') rmPick();
  else if (a === 'rmopen') { const it = selItem(); if (it && it.rmap) rmOpen(it); }
  else if (a === 'rmdel') { const it = selItem(); if (!it) return; delete it.rmap; commit(); renderPins(); renderSheet(); toast('Regionalkarte entfernt', 4000, 'Widerrufen', undo); }
  else if (a === 'calibrate') { sheetView = 'list'; renderSheet(); setMode('calibrate'); }
  else if (a === 'scalereset') { state.settings.kmPerPx = DEFAULT_SETTINGS.kmPerPx; commit(); renderVec(); renderSheet(); }
});

// Schwebende Knöpfe
onTap($('#c-settings'), () => { if (sheetView === 'settings') { sheetView = 'list'; renderSheet(); if (!wide()) setDetent('min'); } else openSettings(); });
onTap($('#c-measure'), () => setMode(mode === 'measure' ? 'browse' : 'measure'));
onTap($('#c-undo'), undo);
onTap($('#savepill'), save);
function updateChrome() {
  $('#c-measure').classList.toggle('on', mode === 'measure');
  $('#c-settings').classList.toggle('on', sheetView === 'settings');
  $('#undo').classList.toggle('show', undoStack.length > 0 && mode === 'browse');
  $('#savepill').classList.toggle('show', !!artifactCap && dirty);
  if (sheetView === 'settings' && document.activeElement && !body.contains(document.activeElement)) body.innerHTML = settingsHtml();
}

// ============ Gesten auf der Karte ============
const pointers = new Map();
let gest = null;
vp.addEventListener('contextmenu', e => e.preventDefault());
vp.addEventListener('wheel', e => {
  e.preventDefault();
  const p = local(e);
  if (e.ctrlKey || e.deltaMode === 1 || Math.abs(e.deltaY) >= 40 || Math.abs(e.deltaX) < 1) {
    const dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
    zoomAt(p.x, p.y, Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0016)));
  } else { cam.x -= e.deltaX; cam.y -= e.deltaY; applyCam(); }
}, { passive: false });

vp.addEventListener('pointerdown', e => {
  if ($('#modal').classList.contains('open')) return;
  e.preventDefault();   // verhindert, dass die Karte den Fokus aus Textfeldern stiehlt
  rect = vp.getBoundingClientRect();
  const p = local(e);
  pointers.set(e.pointerId, p);
  try { vp.setPointerCapture(e.pointerId); } catch (_) { }
  $('#hover-tip').style.display = 'none';
  if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) document.activeElement.blur();
  if (pointers.size === 2) {
    if (gest && gest.type === 'measure') { measure = null; renderTemp(); }
    if (gest && (gest.type === 'move' || gest.type === 'vertex') && gest.moved) commit();
    const [a, b] = [...pointers.values()], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    gest = { type: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: cam.z, m: toMap(mid) };
    return;
  }
  if (pointers.size > 2) return;
  const m = toMap(p);
  if (e.button === 1 || e.button === 2 || spaceDown) { gest = { type: 'pan', p0: p, v0: { ...cam }, moved: true }; return; }
  if (mode === 'measure' || mode === 'calibrate') { measure = { a: m, b: m }; gest = { type: 'measure' }; renderTemp(); return; }
  const thr = e.pointerType === 'touch' ? 10 : 5;
  if (mode === 'browse') {
    const hEl = e.target.closest('.handle');
    if (hEl && selItem()) {
      const i = +hEl.dataset.h, now = performance.now();
      if (!coarse && lastClick && lastClick.h === i && now - lastClick.t < 380) { lastClick = null; selVertex = i; deleteVertex(); return; }
      lastClick = { h: i, t: now };
      gest = { type: 'vertex', i, moved: false, p0: p, thr }; return;
    }
    const tEl = e.target.closest('[data-id]');
    if (tEl) {
      const it = getItem(tEl.dataset.id);
      if (it && it.id === selId) { gest = { type: 'move', p0: p, m0: m, orig: clone(it), moved: false, thr }; return; }
      if (it) { gest = { type: 'maybe', p0: p, v0: { ...cam }, m, moved: false, thr, item: it.id }; return; }
    }
  }
  gest = { type: 'maybe', p0: p, v0: { ...cam }, m, moved: false, thr };
});
vp.addEventListener('pointermove', e => {
  const p = local(e);
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, p);
  const m = toMap(p); hoverMap = m;
  if (!gest) {
    if (draft && !coarse) renderTemp();
    if (e.pointerType !== 'mouse') return;
    const tEl = e.target.closest && e.target.closest('[data-id]'), tip = $('#hover-tip');
    const it = tEl && getItem(tEl.dataset.id);
    if (it && it.type !== 'text' && (it.name || it.note)) {
      let t = esc(it.name || '');
      if (it.type === 'path') t += (t ? ' · ' : '') + distText(pathLenPx(it.pts), it.mode);
      if (it.note) t += `<div style="color:var(--label2);margin-top:2px">${esc(it.note.split('\n')[0].slice(0, 90))}</div>`;
      tip.innerHTML = t; tip.style.display = 'block'; tip.style.left = (p.x + 14) + 'px'; tip.style.top = (p.y + 14) + 'px';
    } else tip.style.display = 'none';
    return;
  }
  if (gest.type === 'pinch') {
    if (pointers.size < 2) return;
    const [a, b] = [...pointers.values()], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    cam.z = clamp(gest.z0 * Math.hypot(a.x - b.x, a.y - b.y) / gest.d0, minZ(), 4);
    cam.x = mid.x - gest.m.x * cam.z; cam.y = mid.y - gest.m.y * cam.z; applyCam(); return;
  }
  if (gest.type === 'maybe' || gest.type === 'pan') {
    const dx = p.x - gest.p0.x, dy = p.y - gest.p0.y;
    if (!gest.moved && Math.hypot(dx, dy) > (gest.thr || 5)) gest.moved = true;
    if (gest.moved) { cam.x = gest.v0.x + dx; cam.y = gest.v0.y + dy; applyCam(); }
    return;
  }
  if (gest.type === 'move') {
    if (!gest.moved && Math.hypot(p.x - gest.p0.x, p.y - gest.p0.y) < gest.thr) return;
    gest.moved = true;
    const it = selItem(), dx = m.x - gest.m0.x, dy = m.y - gest.m0.y;
    if (it.pts) it.pts = gest.orig.pts.map(q => [r1(q[0] + dx), r1(q[1] + dy)]); else { it.x = r1(gest.orig.x + dx); it.y = r1(gest.orig.y + dy); }
    if (it.type === 'pin') positionOverlay(); else { renderVec(); positionOverlay(); }
    return;
  }
  if (gest.type === 'vertex') {
    if (!gest.moved && Math.hypot(p.x - gest.p0.x, p.y - gest.p0.y) < gest.thr) return;
    gest.moved = true; selItem().pts[gest.i] = [r1(m.x), r1(m.y)]; renderVec(); positionOverlay(); return;
  }
  if (gest.type === 'measure') { measure.b = m; renderTemp(); }
});
function endPointer(e) {
  const p = local(e);
  pointers.delete(e.pointerId);
  if (!gest) return;
  if (gest.type === 'pinch') { gest = pointers.size ? { type: 'dead' } : null; return; }
  if (gest.type === 'dead') { if (!pointers.size) gest = null; return; }
  const g = gest; gest = null;
  if (g.type === 'maybe' && !g.moved && e.type === 'pointerup') { const gi = g.item && getItem(g.item); if (gi && gi.rmap && mode === 'browse') rmOpen(gi); else if (g.item) select(g.item); else clickAt(g.m, p); }
  else if (g.type === 'move') { if (g.moved) { commit(); if (selItem() && selItem().type === 'path') renderSheet(); } else if (e.type === 'pointerup' && selItem() && selItem().rmap && selItem().type === 'pin') rmOpen(selItem()); }
  else if (g.type === 'vertex') {
    if (g.moved) { commit(); renderSheet(); }
    else { selVertex = selVertex === g.i ? null : g.i; renderHandles(); positionOverlay(); renderSheet(); openSheet('mid'); }
  }
  else if (g.type === 'measure' && mode === 'calibrate') calibrateEnd();
}
vp.addEventListener('pointerup', endPointer);
vp.addEventListener('pointercancel', endPointer);
vp.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { $('#hover-tip').style.display = 'none'; if (!gest && draft) { hoverMap = null; renderTemp(); } } });

function clickAt(m, p) {
  const x = r1(m.x), y = r1(m.y), now = performance.now();
  if (mode === 'browse') {
    if (lastTap && now - lastTap.t < 320 && Math.hypot(p.x - lastTap.p.x, p.y - lastTap.p.y) < 30) { lastTap = null; zoomAt(p.x, p.y, 2); return; }
    lastTap = { t: now, p };
    if (selId) { deselect(); renderVec(); renderPins(); renderSheet(); if (!wide()) setDetent('min'); }
    else if (sheetView === 'settings') { sheetView = 'list'; renderSheet(); if (!wide()) setDetent('min'); }
    else if (!wide() && detent !== 'min') setDetent('min');
    return;
  }
  if (x < 0 || y < 0 || x > W || y > H) return;
  if (mode === 'pin') {
    mode = 'browse'; vp.style.cursor = ''; renderBanner();
    const withMap = rmNext; rmNext = false;
    addItem({ id: uid(), type: 'pin', x, y, icon: withMap ? 'karte' : opts.icon, color: opts.color, size: opts.size, name: '', note: '', showLabel: true });
    if (withMap) { rmPick(); return; }   // gleich das Bild wählen
    if (!coarse) { const f = body.querySelector('[data-f=name]'); if (f) f.focus(); }
    return;
  }
  if (mode === 'text') {
    mode = 'browse'; vp.style.cursor = ''; renderBanner();
    addItem({ id: uid(), type: 'text', x, y, text: '', size: opts.textSize, color: opts.textColor, rot: 0, halo: true, bold: true });
    const f = body.querySelector('[data-f=text]'); if (f) f.focus();      // Tastatur direkt öffnen
    return;
  }
  if (mode === 'path' || mode === 'area') {
    if (!draft) draft = { type: mode, pts: [] };
    if (!coarse && lastClick && lastClick.d && now - lastClick.t < 380 && Math.hypot(p.x - lastClick.p.x, p.y - lastClick.p.y) < 10) { lastClick = null; finishDraft(); return; }
    lastClick = { t: now, p, d: true };
    if (draft.type === 'area' && draft.pts.length >= 3) {
      const f = toScreen(draft.pts[0][0], draft.pts[0][1]);
      if (Math.hypot(f.x - p.x, f.y - p.y) < (coarse ? 22 : 12)) { finishDraft(); return; }
    }
    draft.pts.push([x, y]); renderTemp();
  }
}
async function calibrateEnd() {
  const len = Math.hypot(measure.b.x - measure.a.x, measure.b.y - measure.a.y);
  if (len < 5) { measure = null; renderTemp(); return; }
  const r = await dialog({ title: 'Maßstab kalibrieren', msg: 'Wie viele Kilometer ist die gezogene Strecke lang?', field: `<input class="field" type="number" inputmode="decimal" id="dlg-km" value="500" min="0.1" step="any">`, buttons: [['cancel', 'Abbrechen'], ['ok', 'Übernehmen', 'bold']], focus: '#dlg-km' });
  if (r.value === 'ok') {
    const km = Number(r.el.querySelector('#dlg-km').value);
    if (km > 0) { state.settings.kmPerPx = km / len; commit(); renderVec(); toast(`Maßstab gesetzt: 100 px ≙ ${fmt(100 * state.settings.kmPerPx, 1)} km`); }
  }
  setMode('browse');
}

// ============ Tastatur (Computer) ============
window.addEventListener('keydown', e => {
  if ($('#modal').classList.contains('open')) return;
  const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
  if (mod && k === 's') { e.preventDefault(); save(); return; }
  if (inField) { if (e.key === 'Escape') document.activeElement.blur(); return; }
  if (mod && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && k === 'y') { e.preventDefault(); redo(); return; }
  if (mod || e.altKey) return;
  if (e.key === ' ') { spaceDown = true; e.preventDefault(); return; }
  if (e.key === 'Escape') { if ($('#menu').classList.contains('show')) closeMenu(); else if (mode !== 'browse') setMode('browse'); else if (selId) { deselect(); renderVec(); renderPins(); renderSheet(); } return; }
  if (e.key === 'Enter' && draft) { finishDraft(); return; }
  if ((e.key === 'Backspace' || e.key === 'Delete') && draft) { e.preventDefault(); draft.pts.pop(); renderTemp(); return; }
  if ((e.key === 'Delete' || e.key === 'Backspace') && selId) { e.preventDefault(); if (selVertex != null) deleteVertex(); else deleteSel(); return; }
  if (e.key === '+' || e.key === '=') { zoomAt(rect.width / 2, rect.height / 2, 1.4); return; }
  if (e.key === '-') { zoomAt(rect.width / 2, rect.height / 2, 1 / 1.4); return; }
  if (e.key === '0') { fit(); return; }
  const km = { s: 'pin', t: 'text', r: 'path', g: 'area', m: 'measure' }[k];
  if (km) setMode(mode === km ? 'browse' : km);
});
window.addEventListener('keyup', e => { if (e.key === ' ') spaceDown = false; });
let resizeT = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    const old = rect; rect = vp.getBoundingClientRect();
    cam.x += (rect.width - old.width) / 2; cam.y += (rect.height - old.height) / 2;
    setDetent(detent); applyCam();
  }, 80);
});

// ============ Dialog und Hinweis ============
let toastTimer = null;
function toast(msg, ms = 3000, action, fn) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action)}</button>` : ''}`;
  t.classList.add('show');
  if (action) onTap(t.querySelector('button'), () => { t.classList.remove('show'); fn(); });
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}
function dialog({ title, msg = '', field = '', buttons, stack = false, focus }) {
  return new Promise(res => {
    const m = $('#modal'), box = m.querySelector('.box');
    box.innerHTML = `<div class="content"><h4>${esc(title)}</h4>${msg ? `<p>${esc(msg)}</p>` : ''}${field}</div><div class="btns${stack || buttons.length > 2 ? ' stack' : ''}">${buttons.map(([v, l, cls]) => `<button data-v="${v}" class="${cls || ''}">${esc(l)}</button>`).join('')}</div>`;
    m.classList.add('open');
    const done = v => { m.classList.remove('open'); document.removeEventListener('keydown', key, true); res({ value: v, el: box }); };
    const key = ev => {
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); done('cancel'); }
      if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); const pb = box.querySelector('button.bold'); done(pb ? pb.dataset.v : 'ok'); }
    };
    document.addEventListener('keydown', key, true);
    box.querySelectorAll('[data-v]').forEach(b => onTap(b, () => done(b.dataset.v)));
    if (focus && !coarse) setTimeout(() => { const f = box.querySelector(focus); if (f) { f.focus(); f.select && f.select(); } }, 30);
  });
}

// ============ Sichern, Export, Import ============
function buildHtml(s) {
  const json = JSON.stringify(s).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#000000">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>Aborea – Weltkarte</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="app.css">
</head>
<body>
<script id="map-state" type="application/json">${json}</script>
<script src="app.js"></script>
</body>
</html>
`;
}
async function save() {
  if (!artifactCap) { toast('Deine Änderungen sind auf diesem Gerät gespeichert.'); return; }
  if (!dirty) { toast('Alles gesichert.'); return; }
  const s = { ...stateForSave(), rev: uid(), savedAt: Date.now() };
  $('#savepill').textContent = 'Sichert …';
  try {
    await artifactCap.publish(buildHtml(s));
    dirty = false; state.rev = s.rev; state.savedAt = s.savedAt;
    lsSet(LS_DRAFT, { baseRev: s.rev, dirty: false, data: null });
    toast('Gesichert');
  } catch (err) {
    const code = err && err.code;
    if (code === 'conflict') toast('Die Karte wurde anderswo gesichert und wird neu geladen.');
    else if (code === 'not_writer' || code === 'not_granted') toast('Du hast nur Lesezugriff auf diese Karte.', 5000);
    else toast('Sichern hat nicht geklappt. Deine Änderungen bleiben auf diesem Gerät.', 5000);
  }
  $('#savepill').textContent = 'Sichern'; updateChrome();
}
// ============ Regionalkarten ============
/* Ein Ort oder Gebiet kann ein Bild einer Regionalkarte tragen. Das Bild liegt in IndexedDB auf diesem Gerät
   (zu groß für localStorage); im Item steht nur der Verweis it.rmap = { k: Schlüssel, n: Dateiname, w, h }. */
const RM_DB = 'aborea-karte', RM_STORE = 'regionalkarten', RM_MAX = 6000;
let rmDbP = null;
function rmDb() {
  if (!rmDbP) rmDbP = new Promise((res, rej) => { const r = indexedDB.open(RM_DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(RM_STORE); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  return rmDbP;
}
async function rmTx(mode, fn) { const db = await rmDb(); return new Promise((res, rej) => { const t = db.transaction(RM_STORE, mode), st = t.objectStore(RM_STORE); const r = fn(st); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); }
const rmPut = (k, blob) => rmTx('readwrite', st => st.put(blob, k));
const rmGet = k => rmTx('readonly', st => st.get(k));
const rmDel = k => rmTx('readwrite', st => st.delete(k));
const rmKeys = () => rmTx('readonly', st => st.getAllKeys());
const rmUrls = new Map();
async function rmUrl(k) { if (rmUrls.has(k)) return rmUrls.get(k); const b = await rmGet(k); if (!b) return null; const u = URL.createObjectURL(b); rmUrls.set(k, u); return u; }
function rmapSec(it) {
  if (!it.rmap) return sec('Regionalkarte', `<button class="row action tap" data-a="rmadd">Regionalkarte laden</button>`, 'Ein Bild, z. B. JPG oder PNG. Es bleibt auf diesem Gerät. Danach öffnet ein Klick auf den Ort direkt die Regionalkarte.');
  const r = it.rmap;
  return sec('Regionalkarte',
    `<button class="row ico tap" data-a="rmopen"><span class="lead sq rmthumb" data-rmk="${esc(r.k)}"></span><span class="lbl"><div class="t">Regionalkarte öffnen</div><div class="s">${esc(r.n || 'Bild')}${r.w ? ` · ${r.w} × ${r.h} px` : ''}</div></span>${uiIcon('chev', 'class="i chev"')}</button>` +
    `<button class="row action tap" data-a="rmadd">Anderes Bild laden</button><button class="row danger tap" data-a="rmdel">Regionalkarte entfernen</button>`);
}
function rmThumbs() { document.querySelectorAll('.rmthumb[data-rmk]').forEach(async el => { const u = await rmUrl(el.dataset.rmk).catch(() => null); if (u) el.style.backgroundImage = `url("${u}")`; else el.classList.add('missing'); }); }
let rmFileEl = null;
function rmPick() {
  const it = selItem(); if (!it) return;
  if (!rmFileEl) { rmFileEl = document.createElement('input'); rmFileEl.type = 'file'; rmFileEl.accept = 'image/*'; rmFileEl.hidden = true; document.body.appendChild(rmFileEl); }
  rmFileEl.value = ''; rmFileEl.onchange = () => { const f = rmFileEl.files && rmFileEl.files[0]; if (f) rmLoad(it.id, f); };
  rmFileEl.click();
}
async function rmLoad(id, file) {
  toast('Regionalkarte wird geladen …', 2000);
  try {
    const bmp = await createImageBitmap(file);
    let w = bmp.width, h = bmp.height, blob = file;
    if (Math.max(w, h) > RM_MAX) {   // sehr große Bilder verkleinern, damit das Gerät sie flüssig zeigt
      const f = RM_MAX / Math.max(w, h); w = Math.round(w * f); h = Math.round(h * f);
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(bmp, 0, 0, w, h);
      blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9));
    }
    if (bmp.close) bmp.close();
    const k = 'rm' + uid();
    await rmPut(k, blob);
    const it = getItem(id); if (!it) return;
    it.rmap = { k, n: file.name.replace(/\.[^.]+$/, ''), w, h };
    commit(); renderPins(); renderSheet(); toast('Regionalkarte gespeichert');
  } catch (e) { toast('Das Bild konnte nicht geladen werden.', 4000); }
}
/* Betrachter: ganzes Fenster, ziehen, zoomen (Mausrad, zwei Finger, Doppeltippen).
   Öffnet sich als Kreis von der angetippten Stelle aus und schließt sich wieder dorthin.
   Über den Rand hinaus gibt das Bild gedämpft nach und federt beim Loslassen zurück. */
let rmv = null, rmPt = null;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('pointerdown', e => { rmPt = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);
const rmCircle = (p, r) => `circle(${r}px at ${p.x}px ${p.y}px)`;
const rmFar = p => Math.hypot(Math.max(p.x, innerWidth - p.x), Math.max(p.y, innerHeight - p.y));
async function rmOpen(it) {
  const u = await rmUrl(it.rmap.k).catch(() => null);
  if (!u) { toast('Das Bild ist auf diesem Gerät nicht vorhanden. Lade es neu.', 5000); return; }
  let el = $('#rmview');
  if (!el) { el = document.createElement('div'); el.id = 'rmview'; document.body.appendChild(el); }
  el.innerHTML = `<div class="rmbar"><div class="rmt">${esc(it.name || it.rmap.n || 'Regionalkarte')}</div><button class="rmed" data-rmed>Bearbeiten</button><button class="rmx" data-rmx aria-label="Schließen">${uiIcon('xmark')}</button></div><div class="rmstage"><img alt="" draggable="false"></div><div class="rmhint">${coarse ? 'Mit zwei Fingern zoomen, doppelt tippen für nah oder ganz' : 'Mausrad zoomt, Doppelklick für nah oder ganz'}</div>`;
  const img = el.querySelector('img'), stage = el.querySelector('.rmstage');
  rmv = { el, img, stage, s: 1, x: 0, y: 0, min: 1, w: it.rmap.w, h: it.rmap.h, ptr: new Map(), last: 0 };
  img.onload = () => { rmv.w = img.naturalWidth; rmv.h = img.naturalHeight; rmFit(); };
  img.src = u; el.classList.add('open'); el._tok = (el._tok || 0) + 1;
  rmv.o = rmPt && Date.now() - rmPt.t < 1500 ? { x: rmPt.x, y: rmPt.y } : { x: innerWidth / 2, y: innerHeight / 2 };
  if (!calm() && el.animate) el.animate({ clipPath: [rmCircle(rmv.o, 0), rmCircle(rmv.o, rmFar(rmv.o))] }, { duration: 430, easing: 'cubic-bezier(.3,.6,.2,1)' });
  el.querySelector('[data-rmx]').onclick = () => rmClose(true);
  el.querySelector('[data-rmed]').onclick = () => { rmClose(); select(it.id, 'mid'); };
  stage.onwheel = e => { e.preventDefault(); rmStill(); const r = stage.getBoundingClientRect(); rmZoom(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.0015)); clearTimeout(rmv.wt); rmv.wt = setTimeout(rmSettle, 220); };
  stage.onpointerdown = e => { stage.setPointerCapture(e.pointerId); rmv.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); rmStill();
    const now = Date.now(); if (rmv.ptr.size === 1 && now - rmv.last < 300) { const r = stage.getBoundingClientRect(); rmAnim(() => rmToggle(e.clientX - r.left, e.clientY - r.top)); } rmv.last = now; rmv.rx = rmv.x; rmv.ry = rmv.y; };
  stage.onpointermove = e => { const p = rmv.ptr.get(e.pointerId); if (!p) return; const r = stage.getBoundingClientRect();
    if (rmv.ptr.size === 1) { rmv.rx += e.clientX - p.x; rmv.ry += e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      const b = rmBounds(); rmv.x = rmRub(rmv.rx, b.x, r.width); rmv.y = rmRub(rmv.ry, b.y, r.height); rmApply(); return; }
    const [a, b] = [...rmv.ptr.values()], d0 = Math.hypot(a.x - b.x, a.y - b.y); p.x = e.clientX; p.y = e.clientY;
    const [c, d] = [...rmv.ptr.values()], d1 = Math.hypot(c.x - d.x, c.y - d.y);
    if (d0 > 0) rmZoom((c.x + d.x) / 2 - r.left, (c.y + d.y) / 2 - r.top, d1 / d0); };
  stage.onpointerup = stage.onpointercancel = e => { rmv.ptr.delete(e.pointerId); rmv.rx = rmv.x; rmv.ry = rmv.y; if (!rmv.ptr.size) rmSettle(); };
}
/* Erlaubter Bereich: größer als das Fenster = bis an die Kante schieben, kleiner = mittig */
function rmBounds() { const r = rmv.stage.getBoundingClientRect(), iw = rmv.w * rmv.s, ih = rmv.h * rmv.s;
  return { x: iw > r.width ? [r.width - iw, 0] : [(r.width - iw) / 2, (r.width - iw) / 2], y: ih > r.height ? [r.height - ih, 0] : [(r.height - ih) / 2, (r.height - ih) / 2] }; }
const rmBand = (d, dim) => (1 - 1 / (d * 0.55 / dim + 1)) * dim;
const rmRub = (v, [lo, hi], dim) => v < lo ? lo - rmBand(lo - v, dim) : v > hi ? hi + rmBand(v - hi, dim) : v;
function rmAnim(fn) { if (calm()) { fn(); return; } rmv.img.style.transition = 'transform .4s cubic-bezier(.2,.9,.3,1)'; fn(); clearTimeout(rmv.at); rmv.at = setTimeout(() => { if (rmv) rmv.img.style.transition = ''; }, 420); }
function rmStill() { if (!rmv) return; clearTimeout(rmv.at); clearTimeout(rmv.wt); rmv.img.style.transition = ''; }
function rmSettle() { if (!rmv || rmv.ptr.size) return; if (rmv.s < rmv.min) { rmAnim(rmFit); return; }
  const b = rmBounds(), x = clamp(rmv.x, b.x[0], b.x[1]), y = clamp(rmv.y, b.y[0], b.y[1]);
  if (Math.abs(x - rmv.x) < 0.5 && Math.abs(y - rmv.y) < 0.5) return; rmAnim(() => { rmv.x = rmv.rx = x; rmv.y = rmv.ry = y; rmApply(); }); }
function rmFit() { const r = rmv.stage.getBoundingClientRect(); rmv.min = Math.min(r.width / rmv.w, r.height / rmv.h); rmv.s = rmv.min; rmv.x = (r.width - rmv.w * rmv.s) / 2; rmv.y = (r.height - rmv.h * rmv.s) / 2; rmApply(); }
function rmZoom(px, py, f) { const s = clamp(rmv.s * f, rmv.min * 0.8, Math.max(rmv.min * 12, 3)); rmv.x = px - (px - rmv.x) * s / rmv.s; rmv.y = py - (py - rmv.y) * s / rmv.s; rmv.s = s; rmApply(); }
function rmToggle(px, py) { if (rmv.s > rmv.min * 1.3) rmFit(); else rmZoom(px, py, Math.max(2.5, 1 / rmv.min) * rmv.min / rmv.s); }
function rmApply() { rmv.img.style.width = rmv.w + 'px'; rmv.img.style.height = rmv.h + 'px'; rmv.img.style.transform = `translate(${rmv.x}px,${rmv.y}px) scale(${rmv.s})`; }
function rmClose(anim) { const el = $('#rmview'), o = rmv && rmv.o; rmStill(); rmv = null; if (!el) return;
  const end = () => { el.classList.remove('open'); el.innerHTML = ''; };
  if (!anim || !o || calm() || !el.animate) { end(); return; }
  const tok = el._tok, an = el.animate({ clipPath: [rmCircle(o, rmFar(o)), rmCircle(o, 0)] }, { duration: 320, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' });
  an.onfinish = () => { if (el._tok === tok) end(); an.cancel(); }; }
window.addEventListener('keydown', e => { if (rmv && e.key === 'Escape') { e.stopPropagation(); rmClose(true); } }, true);
window.addEventListener('resize', () => { if (rmv) rmFit(); });
/* Bilder, auf die kein Ort mehr zeigt, nach einer Weile aufräumen (Widerrufen bleibt bis dahin möglich) */
setTimeout(async () => { try { const used = new Set(state.items.filter(i => i.rmap).map(i => i.rmap.k)); const d = lsGet(LS_DRAFT); if (d && d.data) d.data.items.forEach(i => i.rmap && used.add(i.rmap.k)); embedded.items.forEach(i => i.rmap && used.add(i.rmap.k));
  for (const k of await rmKeys()) if (!used.has(k)) await rmDel(k); } catch (e) {} }, 15000);

// ============ Start ============
rect = vp.getBoundingClientRect();
renderSheet(); setDetent('min');
if (ui.cam && ui.cam.z) { cam = ui.cam; applyCam(); } else initialView();
renderAll();
if (loadedDraft) toast('Nicht gesicherte Änderungen wiederhergestellt', 4000);
if (document.fonts) document.fonts.ready.then(() => { renderVec(); setDetent(detent); });
/* Eingebettet im Charakterbogen: Änderungen bleiben auf dem Gerät. Die Funktion „Sichern“ der eigenständigen
   Karten-Seite ist hier bewusst aus, damit sie nie die Seite des Charakterbogens überschreiben kann. */
const flushDraft = () => { if (dirty) lsSet(LS_DRAFT, { baseRev: embedded.rev, dirty: true, data: stateForSave() }); };
window.addEventListener('beforeunload', flushDraft);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushDraft(); });
})();
