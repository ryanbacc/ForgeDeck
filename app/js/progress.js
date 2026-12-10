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
  settings: { size: 10, off: {}, drafts: true, newPerDay: 10, calc: 25 },   // calc : % max de cartes de calcul parmi les nouvelles (100 = libre)   // newPerDay 0 = sans limite
  daily: { day: null, fresh: 0 },   // nouvelles cartes découvertes aujourd'hui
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
    daily: { ...b.daily, ...(raw.daily || {}) },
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
// Boîtes de Leitner (D10, D16).
//   "ok"     : boîte suivante (nouvelle carte : boîte 1, revue dans 3 jours).
//   "hesite" : bonne réponse incertaine. La boîte ne change pas (nouvelle carte : boîte 0).
//   "ko"     : recul de 2 boîtes, sans dépasser la boîte 2 (revue dans 7 jours au plus).
const INTERVALS = [1, 3, 7, 16, 35, 90, 180];
const MASTERED_BOX = 3;   // revue espacée de 16 jours ou plus
const KO_MAX_BOX = 2;

function freshToday() {
  const t = today();
  if (data.daily.day !== t) data.daily = { day: t, fresh: 0 };
  return data.daily.fresh;
}

function review(id, grade) {
  if (grade === true) grade = "ok";
  if (grade === false) grade = "ko";
  const t = today();
  if (!data.cards[id]) { freshToday(); data.daily.fresh++; }
  const r = data.cards[id] || { box: -1, seen: 0, wins: 0 };
  r.seen++;
  if (grade === "ok") { r.wins++; r.box = r.box < 0 ? 1 : Math.min(r.box + 1, INTERVALS.length - 1); }
  else if (grade === "hesite") { r.wins++; r.box = Math.max(r.box, 0); }
  else r.box = Math.max(0, Math.min(r.box - 2, KO_MAX_BOX));
  r.due = addDays(t, INTERVALS[r.box]);
  r.last = t;
  data.cards[id] = r;
  bumpStreak(t);
}

/** État d'une carte avant une réponse, pour pouvoir corriger la note ensuite (« J'ai hésité »). */
const snapshot = id => ({ card: data.cards[id] ? { ...data.cards[id] } : null, daily: { ...data.daily } });
function regrade(id, snap, grade) {
  if (snap.card) data.cards[id] = { ...snap.card }; else delete data.cards[id];
  data.daily = { ...snap.daily };
  review(id, grade);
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

/* ------------------------------------------------------ points faibles */
// Cartes ratées au moins une fois, triées par taux d'erreur puis par nombre d'erreurs.
function weak(deck) {
  const err = c => { const r = data.cards[c.id]; return r ? r.seen - r.wins : 0; };
  return deck.filter(c => err(c) > 0).sort((a, b) => {
    const ra = data.cards[a.id], rb = data.cards[b.id];
    return err(b) / rb.seen - err(a) / ra.seen || err(b) - err(a);
  });
}

/* ------------------------------------------------- prévision des revues */
// Nombre de cartes dues pour chacun des n prochains jours. Les cartes en retard comptent aujourd'hui.
function forecast(deck, n = 7) {
  const days = Array.from({ length: n }, (_, k) => addDays(today(), k));
  const out = days.map(day => ({ day, n: 0 }));
  for (const c of deck) {
    const r = data.cards[c.id];
    if (!r) continue;
    const k = r.due <= days[0] ? 0 : days.indexOf(r.due);
    if (k >= 0) out[k].n++;
  }
  return out;
}

/* -------------------------------------------------- construire une session */
// Mélange de Fisher-Yates (copie).
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Élément de score minimal ; égalité tirée au sort.
function argmin(items, score) {
  let best = [], s0 = Infinity;
  for (const x of items) {
    const s = score(x);
    if (s < s0) { s0 = s; best = [x]; } else if (s === s0) best.push(x);
  }
  return best[Math.floor(Math.random() * best.length)];
}

// Nouvelles cartes, en trois choix successifs :
//   1. domaine : le plus en retard sur son poids (cartes découvertes / poids) ;
//   2. chapitre : parmi les cartes du niveau le plus facile restant, le chapitre le moins découvert ;
//   3. carte : au hasard dans ce chapitre.
// Les égalités sont tirées au sort.
function pickFresh(fresh, weights, n, deck) {
  const piles = {};
  for (const c of fresh) (piles[c.domaine] ||= []).push(c);
  const count = {}, chap = {};
  const ck = c => c.domaine + "/" + c.sous_domaine;
  const mark = c => { count[c.domaine] = (count[c.domaine] || 0) + 1; chap[ck(c)] = (chap[ck(c)] || 0) + 1; };
  for (const c of deck) if (data.cards[c.id]) mark(c);
  const out = [];
  while (out.length < n) {
    const doms = Object.keys(piles).filter(d => piles[d].length);
    if (!doms.length) break;
    const d = argmin(doms, d => ((count[d] || 0) + 1) / ((weights && weights[d]) || 1));
    const pile = piles[d];
    const lvl = Math.min(...pile.map(c => c.niveau));
    const easy = pile.filter(c => c.niveau === lvl);
    const ch = argmin([...new Set(easy.map(ck))], k => chap[k] || 0);
    const pool = easy.filter(c => ck(c) === ch);
    const c = pool[Math.floor(Math.random() * pool.length)];
    pile.splice(pile.indexOf(c), 1);
    out.push(c);
    mark(c);
  }
  return out;
}

// Nouvelles cartes avec au plus calc % de cartes de calcul (numerique, ordre-grandeur).
// S'il manque des cartes de compréhension, les calculs complètent.
const isCalc = c => c.type === "numerique" || c.type === "ordre-grandeur";
function pickMix(fresh, weights, n, deck) {
  const pct = data.settings.calc ?? 100;
  if (pct >= 100 || !n) return pickFresh(fresh, weights, n, deck);
  const calc = pickFresh(fresh.filter(isCalc), weights, Math.round(n * pct / 100), deck);
  const other = pickFresh(fresh.filter(c => !isCalc(c)), weights, n - calc.length, deck);
  const out = [...other, ...calc];
  if (out.length < n) {
    const used = new Set(out.map(c => c.id));
    out.push(...pickFresh(fresh.filter(c => !used.has(c.id)), weights, n - out.length, deck));
  }
  return out;
}

// Options :
//   domaine, chapitre : limitent le tirage (chapitre = sous_domaine de la carte) ;
//   ids               : liste fermée de cartes (fiche de cours) ;
//   limit             : applique la limite de nouvelles cartes par jour (session du jour seulement).
// Si rien n'est dû et qu'aucune nouvelle carte n'est permise : session libre avec les revues les plus proches.
function buildSession(deck, { domaine = null, chapitre = null, ids = null, size = data.settings.size, weights = null, limit = false } = {}) {
  const t = today();
  const set = ids && new Set(ids);
  const pool = deck.filter(c =>
    (set ? set.has(c.id) : domaine ? c.domaine === domaine && (!chapitre || c.sous_domaine === chapitre) : !data.settings.off[c.domaine]) &&
    (set || data.settings.drafts || c.statut === "relu"));
  // Revues dues : les plus en retard d'abord ; même échéance → ordre tiré au sort (tri stable après mélange).
  const due = shuffle(pool.filter(c => data.cards[c.id] && data.cards[c.id].due <= t))
    .sort((a, b) => data.cards[a.id].due.localeCompare(data.cards[b.id].due));
  const fresh = pool.filter(c => !data.cards[c.id]);
  const max = data.settings.newPerDay;
  const allowed = limit && max ? Math.max(0, max - freshToday()) : Infinity;
  const nFresh = Math.min(Math.max(0, size - due.length), allowed);
  let pick = [...due.slice(0, size), ...pickMix(fresh, weights, nFresh, deck)];
  let libre = false;
  const capped = limit && fresh.length > 0 && allowed < Math.max(0, size - due.length);
  const seen = pool.filter(c => data.cards[c.id] && data.cards[c.id].due > t);
  if (set && pick.length < size) {
    // Fiche de cours : on complète avec ses autres cartes, même si leur revue n'est pas due.
    pick.push(...seen.sort((a, b) => data.cards[a.id].due.localeCompare(data.cards[b.id].due)).slice(0, size - pick.length));
  } else if (!pick.length && seen.length) {
    libre = true;
    pick = seen.sort((a, b) => data.cards[a.id].due.localeCompare(data.cards[b.id].due)).slice(0, size);
  }
  return { cards: interleave(pick), libre, capped };
}

// Alterne les domaines pour ne pas enchaîner deux cartes du même thème.
// L'ordre des domaines est tiré au sort ; dans un domaine, l'ordre reçu est gardé (revues avant nouvelles).
function interleave(cards) {
  const piles = {};
  for (const c of cards) (piles[c.domaine] ||= []).push(c);
  const p = shuffle(Object.values(piles)), out = [];
  while (p.some(x => x.length)) for (const x of p) if (x.length) out.push(x.shift());
  return out;
}

/* ------------------------------------------------- session en cours */
// Sauvegarde de la session : Android peut fermer l'appli en arrière-plan. Valable le jour même.
const SKEY = "forgedeck.session";
const Session = {
  save(s) { try { localStorage.setItem(SKEY, JSON.stringify({ ...s, day: today() })); } catch {} },
  load() {
    try { const s = JSON.parse(localStorage.getItem(SKEY)); return s && s.day === today() ? s : null; }
    catch { return null; }
  },
  clear() { try { localStorage.removeItem(SKEY); } catch {} }
};

window.Progress = { Store, Session, review, regrade, snapshot, streak, level, addXp, stats, buildSession, interleave, weak, forecast,
  freshToday, today, MASTERED_BOX, INTERVALS, reviewOf, setReview, clearReview, exportReviews, toReview };
})();
