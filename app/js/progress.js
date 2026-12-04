/* ForgeDeck — progression du joueur.
   Stockage local au téléphone, répétition espacée, XP et niveau par domaine, série de jours.
   Toute la persistance passe par Store : changer de stockage (IndexedDB, synchro) ne touche que ce fichier. */
(() => {
"use strict";

/* ------------------------------------------------------------- stockage */
const KEY = "forgedeck.progression";
const VERSION = 1;

const blank = () => ({
  version: VERSION,
  cards: {},                 // id -> { box, due, seen, wins, last }
  xp: {},                    // domaine -> XP
  streak: { count: 0, last: null },
  settings: { size: 10, off: {}, drafts: true },
  review: {}                 // id -> { hash, avis: "ok" | "corriger", note, date }
});

let data = blank();

const Store = {
  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      data = merge(raw);
    } catch { data = blank(); }
    // Demande au navigateur de ne pas effacer les données en cas de manque de place.
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    return data;
  },
  save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch { return false; }
  },
  get: () => data,
  reset(domaine, deck) {
    if (!domaine) data = blank();
    else {
      for (const c of deck) if (c.domaine === domaine) delete data.cards[c.id];
      delete data.xp[domaine];
    }
    Store.save();
  },
  export() {
    return JSON.stringify({ ...data, exported: new Date().toISOString() }, null, 1);
  },
  import(text) {
    const raw = JSON.parse(text);
    if (!raw || raw.version !== VERSION || typeof raw.cards !== "object") throw new Error("fichier de progression non reconnu");
    data = merge(raw);
    Store.save();
  }
};

function merge(raw) {
  const b = blank();
  if (!raw || typeof raw !== "object") return b;
  return {
    ...b, ...raw,
    streak: { ...b.streak, ...(raw.streak || {}) },
    review: { ...(raw.review || {}) },
    settings: { ...b.settings, ...(raw.settings || {}), off: { ...((raw.settings || {}).off || {}) } }
  };
}

/* --------------------------------------------------------------- dates */
const pad = n => String(n).padStart(2, "0");
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => isoDay(new Date());
const addDays = (day, n) => { const d = new Date(day + "T12:00:00"); d.setDate(d.getDate() + n); return isoDay(d); };

/* ------------------------------------------------- répétition espacée */
// Boîtes de Leitner. Bonne réponse : boîte suivante. Erreur : retour en boîte 0 (revient demain).
const INTERVALS = [1, 3, 7, 16, 35, 90, 180];
const MASTERED_BOX = 3;   // revue espacée de 16 jours ou plus

function review(id, ok) {
  const t = today();
  const r = data.cards[id] || { box: -1, seen: 0, wins: 0 };
  r.seen++;
  if (ok) { r.wins++; r.box = r.box < 0 ? 1 : Math.min(r.box + 1, INTERVALS.length - 1); }
  else r.box = 0;
  r.due = addDays(t, INTERVALS[r.box]);
  r.last = t;
  data.cards[id] = r;
  bumpStreak(t);
}

function bumpStreak(t) {
  const s = data.streak;
  if (s.last === t) return;
  s.count = s.last === addDays(t, -1) ? s.count + 1 : 1;
  s.last = t;
}
function streak() {
  const s = data.streak, t = today();
  return s.last === t || s.last === addDays(t, -1) ? s.count : 0;
}

/* ----------------------------------------------------- XP et niveaux */
// Seuils : niveau n atteint à 25·n·(n−1) XP → 0, 50, 150, 300, 500, 750…
const xpFor = n => 25 * n * (n - 1);
function level(xp = 0) {
  const n = Math.floor((1 + Math.sqrt(1 + 0.16 * xp)) / 2);
  const lo = xpFor(n), hi = xpFor(n + 1);
  return { n, xp, into: xp - lo, need: hi - lo, pct: Math.round(100 * (xp - lo) / (hi - lo)) };
}
function addXp(domaine, n) {
  const before = level(data.xp[domaine]).n;
  data.xp[domaine] = (data.xp[domaine] || 0) + n;
  return level(data.xp[domaine]).n > before;   // true si changement de niveau
}

/* ------------------------------------------------------- statistiques */
function stats(cards) {
  const t = today();
  let due = 0, fresh = 0, mastered = 0;
  for (const c of cards) {
    const r = data.cards[c.id];
    if (!r) fresh++;
    else {
      if (r.due <= t) due++;
      if (r.box >= MASTERED_BOX) mastered++;
    }
  }
  return { total: cards.length, due, fresh, mastered };
}

/* ------------------------------------------------------------- relecture */
// Un avis ne vaut que pour la version de la carte relue (empreinte « hash » du fichier).
const reviewOf = c => { const r = data.review[c.id]; return r && r.hash === c.hash ? r : null; };
function setReview(c, avis, note = "") {
  data.review[c.id] = { hash: c.hash, avis, note: note.trim(), date: today() };
}
function clearReview(id) { delete data.review[id]; }
function exportReviews(deck) {
  const byId = Object.fromEntries(deck.map(c => [c.id, c]));
  const avis = Object.entries(data.review)
    .filter(([id, r]) => byId[id] && byId[id].hash === r.hash)
    .map(([id, r]) => ({ id, ...r }));
  return { forgedeck_relecture: 1, date: new Date().toISOString(), avis };
}
// Cartes à relire : brouillons sans avis pour leur version actuelle.
const toReview = deck => deck.filter(c => c.statut === "brouillon" && !reviewOf(c));

/* -------------------------------------------------- construire une session */
// Nouvelles cartes : le domaine le plus en retard sur son poids passe d'abord.
// « Retard » = cartes déjà découvertes dans ce domaine, rapportées à son poids.
function pickFresh(fresh, weights, n, deck) {
  const piles = {};
  for (const c of fresh) (piles[c.domaine] ||= []).push(c);
  const count = {};
  for (const c of deck) if (data.cards[c.id]) count[c.domaine] = (count[c.domaine] || 0) + 1;
  const out = [];
  while (out.length < n && Object.values(piles).some(p => p.length)) {
    let best = null, bestScore = Infinity;
    for (const [d, p] of Object.entries(piles)) {
      if (!p.length) continue;
      const w = (weights && weights[d]) || 1;
      const score = ((count[d] || 0) + 1) / w;
      if (score < bestScore) { bestScore = score; best = d; }
    }
    out.push(piles[best].shift());
    count[best] = (count[best] || 0) + 1;
  }
  return out;
}

function buildSession(deck, { domaine = null, size = data.settings.size, weights = null } = {}) {
  const t = today();
  const pool = deck.filter(c =>
    (domaine ? c.domaine === domaine : !data.settings.off[c.domaine]) &&
    (data.settings.drafts || c.statut === "relu"));
  const due = pool.filter(c => data.cards[c.id] && data.cards[c.id].due <= t)
    .sort((a, b) => data.cards[a.id].due.localeCompare(data.cards[b.id].due));
  const fresh = pool.filter(c => !data.cards[c.id]);
  let pick = [...due.slice(0, size), ...pickFresh(fresh, weights, Math.max(0, size - due.length), deck)];
  let libre = false;
  if (!pick.length && pool.length) {
    // Rien à revoir : session libre avec les cartes dont la revue est la plus proche.
    libre = true;
    pick = [...pool].sort((a, b) => data.cards[a.id].due.localeCompare(data.cards[b.id].due)).slice(0, size);
  }
  return { cards: interleave(pick), libre };
}

// Alterne les domaines pour ne pas enchaîner deux cartes du même thème.
function interleave(cards) {
  const piles = {};
  for (const c of cards) (piles[c.domaine] ||= []).push(c);
  const p = Object.values(piles), out = [];
  while (p.some(x => x.length)) for (const x of p) if (x.length) out.push(x.shift());
  return out;
}

window.Progress = { Store, review, streak, level, addXp, stats, buildSession, interleave, today, MASTERED_BOX, INTERVALS,
  reviewOf, setReview, clearReview, exportReviews, toReview };
})();
