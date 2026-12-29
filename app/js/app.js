/* ForgeDeck — application.
   Écrans : accueil, session, fin de session, fiches de cours, réglages.
   Navigation par l'adresse (#/...) : le bouton retour d'Android fonctionne.
   Données : data/cards.json (tools/build.py). Progression : js/progress.js. */
(() => {
"use strict";
const { Store, Session, review, regrade, snapshot, streak, level, addXp, stats, buildSession, interleave, weak, forecast,
  reviewOf, setReview, clearReview, exportReviews, toReview } = window.Progress;

/* ============================================================ constantes */
const DOM_COLORS = {
  acoustique: "var(--dom-acoustique)",
  hydroacoustique: "var(--dom-hydroacoustique)",
  vibrations: "var(--dom-vibrations)",
  vibroacoustique: "var(--dom-vibroacoustique)",
  helices: "var(--dom-helices)",
  programmation: "var(--dom-programmation)",
  maths: "var(--dom-maths)",
  mecanique: "var(--dom-mecanique)"
};
const DOM_LABEL = { helices: "hélices", mecanique: "mécanique" };
const TYPE_LABEL = { qcm: "QCM", numerique: "Calcul", "ordre-grandeur": "Ordre de grandeur", code: "Code", cours: "Cours" };

const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const I = {
  back: svg(`<path d="M15 5l-7 7 7 7"/>`),
  gear: svg(`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`),
  flame: svg(`<path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>`, `width="18" height="18"`),
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2" aria-hidden="true"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>`,
  chevron: svg(`<path d="M9 5l7 7-7 7"/>`, `width="20" height="20"`),
  check: svg(`<path d="M5 12.5l4.5 4.5L19 7.5"/>`, `width="20" height="20" style="color:var(--mint)"`),
  download: svg(`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`, `width="20" height="20" style="color:var(--gold)"`),
  star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 7h7l-6 5 2 8-6-4-6 4 2-8-6-5h7z"/></svg>`,
  ok: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--mint)" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7 12l3 3 7-7"/></svg>`,
  ko: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--pink)" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 8l8 8M16 8l-8 8"/></svg>`
};

const app = document.getElementById("app");
// MASQUEES : cartes de calcul hors sessions (masque: true). Un lien direct les ouvre encore.
let DECK = [], MASQUEES = [], COURS = {}, DOMAINS = [], WEIGHTS = {}, PROG = {};
let S = null;            // session en cours

/* ================================================================ outils */
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const domName = d => DOM_LABEL[d] || d;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const domStyle = d => `--dom:${DOM_COLORS[d] || "var(--blue)"}`;
const fmt = v => String(+Number(v).toPrecision(4)).replace(".", ",");
const texNum = v => {
  const [i, d] = String(+Number(v).toPrecision(5)).split(".");
  const ig = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
  return d ? `${ig}{,}${d}` : ig;
};
const parseNum = s => parseFloat(String(s).replace(/\s/g, "").replace(",", "."));
const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;

/** Markdown minimal : paragraphes, listes, **gras**, *italique*, `code`, formules $ et $$. */
function md(text) {
  const keep = [];
  const hold = html => `\u0000${keep.push(html) - 1}\u0000`;
  let t = String(text ?? "")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => hold(`$$${esc(m)}$$`))
    .replace(/(?<!\\)\$(.+?)(?<!\\)\$/g, (_, m) => hold(`$${esc(m)}$`))
    .replace(/`([^`]+)`/g, (_, m) => hold(`<code>${esc(m)}</code>`));
  t = esc(t)
    // Typographie française : espace insécable avant : ; ? ! » et après «.
    .replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<i>$2</i>");
  const blocks = t.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
    const lines = b.split("\n");
    if (lines.every(l => /^\d+\.\s/.test(l))) return `<ol>${lines.map(l => `<li>${l.replace(/^\d+\.\s/, "")}</li>`).join("")}</ol>`;
    if (lines.every(l => /^[-*]\s/.test(l))) return `<ul>${lines.map(l => `<li>${l.replace(/^[-*]\s/, "")}</li>`).join("")}</ul>`;
    return `<p>${lines.join(" ")}</p>`;
  });
  return blocks.join("").replace(/\u0000(\d+)\u0000/g, (_, k) => keep[+k]);
}
const mdInline = t => md(t).replace(/^<p>|<\/p>$/g, "");

/** Légende des symboles d'une formule : [[LaTeX, définition], …]. */
function legend(rows) {
  if (!rows || !rows.length) return "";
  return `<dl class="legend">${rows.map(([t, d]) => `<div><dt>$${esc(t)}$</dt><dd>${mdInline(d)}</dd></div>`).join("")}</dl>`;
}

/** Coloration Python simple. */
function hl(line) {
  const re = /(#.*$)|("[^"]*"|'[^']*')|\b(import|from|as|def|return|for|in|if|elif|else|while|lambda|None|True|False|and|or|not|print)\b|\b(\d+\.?\d*(?:e-?\d+)?)\b|(\w+)(?=\()/g;
  let out = "", last = 0;
  for (const m of line.matchAll(re)) {
    out += esc(line.slice(last, m.index));
    const [tok, cm, str, kw, num] = m;
    out += `<span class="${cm ? "cm" : str || num ? "num" : kw ? "kw" : "fn"}">${esc(tok)}</span>`;
    last = m.index + tok.length;
  }
  return out + esc(line.slice(last));
}

function math(el = app) {
  if (window.renderMathInElement) renderMathInElement(el, {
    delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
    throwOnError: false
  });
}

const widget = (name, params) => name && window.WIDGETS[name] ? window.widgetHTML(name, params || {}) : "";

function toast(msg) {
  document.querySelectorAll(".toast").forEach(t => t.remove());
  const t = document.createElement("div");
  t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.remove(), 2600);
}

function download(name, text) {
  const blob = new Blob([text], { type: "application/json" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Bouton à double appui pour les actions destructrices. */
function armed(btn, label, action) {
  let timer = null;
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("armed")) {
      btn.classList.add("armed"); btn.textContent = "Confirmer ?";
      timer = setTimeout(() => { btn.classList.remove("armed"); btn.textContent = label; }, 4000);
    } else { clearTimeout(timer); action(); }
  });
}

/* ============================================================ navigation */
// Pile des adresses visitées : « retour » revient en arrière dans l'historique
// quand l'écran parent est juste derrière, sinon remplace l'adresse.
const stack = [];
function go(hash) { location.hash = hash; }
function up(parent) {
  if (stack.length > 1 && stack[stack.length - 2] === parent) history.back();
  else { stack[stack.length - 1] = parent; location.replace(parent); }
}
function onRoute() {
  const h = location.hash || "#/";
  if (stack.length > 1 && stack[stack.length - 2] === h) stack.pop();
  else if (stack[stack.length - 1] !== h) stack.push(h);
  route(h);
}
function route(h) {
  window.scrollTo({ top: 0 });
  const m = h.match(/^#\/cours\/(.+)$/);
  const pv = h.match(/^#\/carte\/([^/]+)(\/verso)?$/);
  if (pv) return renderPreview(decodeURIComponent(pv[1]), !!pv[2]);
  if (h === "#/session") return S && !S.done ? renderSession() : up("#/");
  if (h === "#/fin") return S && S.done ? renderEnd() : up("#/");
  if (h === "#/cours") return renderCoursList();
  if (m) return COURS[decodeURIComponent(m[1])] ? renderCours(COURS[decodeURIComponent(m[1])]) : up("#/cours");
  if (h === "#/reglages") return renderSettings();
  const dm = h.match(/^#\/domaine\/(.+)$/);
  if (dm) return DOMAINS.includes(decodeURIComponent(dm[1])) ? renderDomain(decodeURIComponent(dm[1])) : up("#/");
  if (reloadPending) return location.reload();
  renderHome();
}

/* ================================================================ accueil */
function renderHome() {
  const st = Store.get();
  const active = DECK.filter(c => !st.settings.off[c.domaine] && (st.settings.drafts || c.statut === "relu"));
  const s = stats(active);
  const daily = buildSession(DECK, { weights: WEIGHTS, limit: true });
  const pending = toReview(DECK);
  const sk = streak();
  const resume = resumable();
  const faibles = weak(active);

  const tiles = DOMAINS.map(d => {
    const cards = DECK.filter(c => c.domaine === d && (st.settings.drafts || c.statut === "relu"));
    const ds = stats(cards), lv = level(st.xp[d]), on = !st.settings.off[d];
    return `<div class="tile ${on ? "" : "off"}" style="${domStyle(d)}">
      <div class="tile-head">
        <button class="tile-name" data-dom-page="${esc(d)}" aria-label="Détail du domaine ${esc(domName(d))}">${esc(domName(d))} ${I.chevron}</button>
        <span class="lvl">NIV. ${lv.n}</span>
        <span class="switch-hit"><button class="switch" role="switch" aria-checked="${on}" aria-label="Inclure ${esc(domName(d))} dans la session du jour" data-dom="${esc(d)}"></button></span>
      </div>
      <div class="bar" role="progressbar" aria-label="XP vers le niveau ${lv.n + 1}" aria-valuenow="${lv.pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${lv.pct}%"></div></div>
      <div class="tile-foot">
        <span class="tile-info">${ds.total ? `<b>${ds.mastered} / ${ds.total}</b> maîtrisées · ${ds.due} à revoir · ${plural(ds.fresh, "nouvelle", "nouvelles")}<br>${lv.into} / ${lv.need} XP` : "Aucune carte pour l'instant.<br>Programme prêt, cartes à venir."}</span>
        <button class="btn-play" data-play="${esc(d)}" ${cards.length ? "" : "disabled"}>JOUER</button>
      </div>
    </div>`;
  }).join("");

  const n = daily.cards.length;
  app.innerHTML = `
  <div class="topbar">
    <h1 class="logo">FORGE<span>DECK</span></h1>
    <span class="streak ${sk ? "" : "off"}" aria-label="Série de ${sk} jours">${I.flame} ${sk}</span>
    <button class="icon-btn" id="settings" aria-label="Réglages">${I.gear}</button>
  </div>
  <section class="hero">
    <h2>SESSION DU JOUR</h2>
    <div class="hero-stats">
      <div><b>${s.due}</b><span>à revoir</span></div>
      <div><b>${s.fresh}</b><span>${s.fresh > 1 ? "nouvelles" : "nouvelle"}</span></div>
      <div><b>${s.mastered}</b><span>${s.mastered > 1 ? "maîtrisées" : "maîtrisée"}</span></div>
    </div>
    ${forecastBlock(active)}
    ${daily.libre && n ? `<p class="hint">Rien à revoir aujourd'hui. Session libre : les prochaines revues, en avance.</p>` : ""}
    ${daily.capped ? `<p class="hint">Limite de nouvelles cartes du jour atteinte (réglages).</p>` : ""}
    ${resume ? `<button class="btn-main" id="resume">REPRENDRE · ${resume.i + 1} / ${resume.cards.length}</button>` : ""}
    <button class="${resume ? "btn-ghost" : "btn-main"}" id="daily" ${n ? "" : "disabled"}>${n ? `${resume ? "NOUVELLE SESSION" : "JOUER"} · ${plural(n, "CARTE", "CARTES")}` : "AUCUNE CARTE DISPONIBLE"}</button>
  </section>
  <p class="section-title">DOMAINES</p>
  <div class="tiles">${tiles}</div>
  <p class="section-title">RESSOURCES</p>
  <button class="link-row" id="cours">${I.book}<span>Fiches de cours</span><small>${Object.keys(COURS).length}</small>${I.chevron}</button>
  ${faibles.length ? `<button class="link-row" id="faibles">${I.ko.replace(/26/g, "20")}<span>Points faibles<br><small>Cartes le plus souvent ratées</small></span><small>${faibles.length}</small>${I.chevron}</button>` : ""}
  ${pending.length ? `<button class="link-row" id="relire">${I.check}<span>Relire les brouillons<br><small>Valide ou signale chaque carte</small></span><small>${pending.length}</small>${I.chevron}</button>` : ""}
  ${installRow()}`;
  bindInstall();

  app.querySelector("#settings").addEventListener("click", () => go("#/reglages"));
  app.querySelector("#cours").addEventListener("click", () => go("#/cours"));
  app.querySelector("#daily").addEventListener("click", () => startSession(daily));
  const rs = app.querySelector("#resume");
  if (rs) rs.addEventListener("click", () => { S = resume; go("#/session"); });
  const fb = app.querySelector("#faibles");
  if (fb) fb.addEventListener("click", () => startSession({ cards: interleave(faibles.slice(0, st.settings.size)) }));
  app.querySelectorAll("[data-dom-page]").forEach(b => b.addEventListener("click", () => go(`#/domaine/${encodeURIComponent(b.dataset.domPage)}`)));
  const rl = app.querySelector("#relire");
  if (rl) rl.addEventListener("click", () => startSession({ cards: interleave(toReview(DECK)) }, null, true));
  app.querySelectorAll("[data-play]").forEach(b => b.addEventListener("click", () =>
    startSession(buildSession(DECK, { domaine: b.dataset.play }), b.dataset.play)));
  app.querySelectorAll(".switch[data-dom]").forEach(b => b.addEventListener("click", () => {
    const off = Store.get().settings.off;
    if (off[b.dataset.dom]) delete off[b.dataset.dom]; else off[b.dataset.dom] = true;
    Store.save(); renderHome();
  }));
}

const DAY = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
function forecastBlock(cards) {
  const f = forecast(cards, 7), max = Math.max(1, ...f.map(x => x.n));
  if (!f.some(x => x.n)) return "";
  return `<div class="forecast" aria-label="Revues prévues sur 7 jours">${f.map((x, k) => `
    <div><b>${x.n}</b><span class="fc-bar"><span style="height:${Math.round(100 * x.n / max)}%"></span></span>
    <small>${k ? DAY[new Date(x.day + "T12:00:00").getDay()] : "auj."}</small></div>`).join("")}</div>`;
}

/* ============================================================ domaine */
function renderDomain(d) {
  const st = Store.get();
  const cards = DECK.filter(c => c.domaine === d && (st.settings.drafts || c.statut === "relu"));
  const lv = level(st.xp[d]), ds = stats(cards);
  const chap = { ...((PROG[d] || {}).chapitres || {}) };
  for (const c of cards) if (c.sous_domaine && !chap[c.sous_domaine]) chap[c.sous_domaine] = c.chapitre || c.sous_domaine;
  const rows = Object.entries(chap).map(([id, titre]) => {
    const cc = cards.filter(c => c.sous_domaine === id), cs = stats(cc);
    return `<div class="row chap"><span>${esc(titre)}<small>${cc.length ? `${cs.mastered} / ${cs.total} maîtrisées · ${cs.due} à revoir · ${plural(cs.fresh, "nouvelle", "nouvelles")}` : "Pas encore de carte"}</small></span>
      <button class="btn-play" data-ch="${esc(id)}" ${cc.length ? "" : "disabled"}>JOUER</button></div>`;
  }).join("");
  const fiches = Object.values(COURS).filter(k => k.domaine === d).sort((a, b) => a.titre.localeCompare(b.titre));
  app.innerHTML = `${pageHead(esc(domName(d).toUpperCase()))}
  <section class="tile" style="${domStyle(d)}">
    <div class="tile-head"><span class="tile-name">NIVEAU ${lv.n}</span><span class="xp">${lv.into} / ${lv.need} XP</span></div>
    <div class="bar"><div style="width:${lv.pct}%"></div></div>
    <span class="tile-info"><b>${ds.mastered} / ${ds.total}</b> maîtrisées · ${ds.due} à revoir · ${plural(ds.fresh, "nouvelle", "nouvelles")}</span>
    <button class="btn-play" id="play-dom" ${cards.length ? "" : "disabled"}>JOUER TOUT LE DOMAINE</button>
  </section>
  <section class="group" style="${domStyle(d)}"><h2>CHAPITRES</h2>${rows || `<p class="empty">Aucun chapitre.</p>`}</section>
  ${fiches.length ? `<p class="section-title">FICHES DE COURS</p><div class="list">${fiches.map(k => `
    <button class="link-row" style="${domStyle(d)}" data-id="${esc(k.id)}"><span>${esc(k.titre)}</span>${I.chevron}</button>`).join("")}</div>` : ""}`;
  bindUp("#/");
  app.querySelector("#play-dom").addEventListener("click", () => startSession(buildSession(DECK, { domaine: d }), d));
  app.querySelectorAll("[data-ch]").forEach(b => b.addEventListener("click", () =>
    startSession(buildSession(DECK, { domaine: d, chapitre: b.dataset.ch }), d)));
  app.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => go(`#/cours/${encodeURIComponent(b.dataset.id)}`)));
}

/* ============================================================ reprise */
/** Session à reprendre : celle en mémoire, sinon celle sauvegardée aujourd'hui. */
function resumable() {
  if (S && !S.done && !S.preview) return S;
  const saved = Session.load();
  if (!saved) return null;
  const byId = Object.fromEntries(DECK.map(c => [c.id, c]));
  let i = saved.i + (saved.answered ? 1 : 0);
  const cards = [];
  saved.ids.forEach((id, k) => {
    if (!byId[id]) { if (k < i) i--; return; }
    cards.push({ ...shuffleChoices(byId[id]), rejeu: !!saved.rejeu[k] });
  });
  if (i >= cards.length) { Session.clear(); return null; }
  S = { cards, i, answered: false, correct: false, sel: null, gains: saved.gains || {}, won: saved.won || 0,
        levelups: saved.levelups || [], domaine: saved.domaine, relecture: saved.relecture, total: saved.total || cards.length, done: false };
  return S;
}
function persist() {
  if (!S || S.preview) return;
  if (S.done) return Session.clear();
  Session.save({ ids: S.cards.map(c => c.id), rejeu: S.cards.map(c => !!c.rejeu), i: S.i, answered: S.answered,
    gains: S.gains, won: S.won, levelups: S.levelups, domaine: S.domaine, relecture: S.relecture, total: S.total });
}
function finish() { S.done = true; Session.clear(); stack[stack.length - 1] = "#/fin"; location.replace("#/fin"); }

/* ================================================================ session */
/** Copie d'un QCM avec ses choix mélangés (Fisher-Yates) : la bonne réponse change de place à chaque session. */
/** Carte paramétrée : tire un des jeux de données (énoncé, explication et réponse). */
function withVariant(c) {
  if (!c.variantes || !c.variantes.length) return c;
  const k = Math.floor(Math.random() * c.variantes.length);
  return { ...c, ...c.variantes[k], _v: k };
}

function shuffleChoices(c) {
  c = withVariant(c);
  if (c.type !== "qcm") return c;
  const ch = c.choix.slice();
  for (let i = ch.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ch[i], ch[j]] = [ch[j], ch[i]];
  }
  return { ...c, choix: ch };
}

function startSession(built, domaine = null, relecture = false) {
  if (!built.cards.length) return toast("Aucune carte disponible.");
  S = { cards: built.cards.map(shuffleChoices), i: 0, answered: false, correct: false, sel: null,
        gains: {}, won: 0, levelups: [], domaine, relecture, total: built.cards.length, done: false };
  persist();
  go("#/session");
}

/** Lien du widget (?jouer#/carte/<id>) : la carte est jouée pour de vrai, puis la session continue.
    Session déjà commencée aujourd'hui : la carte s'y insère. Sinon : la carte, puis la session du jour. */
function playFromLink(id) {
  const c = DECK.find(x => x.id === id);
  if (!c) return false;
  const s = resumable();
  if (s) {
    if (s.cards[s.i].id !== id) {
      const rest = s.cards.slice(s.i).filter(x => x.id !== id || x.rejeu);
      s.cards = [...s.cards.slice(0, s.i), shuffleChoices(c), ...rest];
      s.total = s.cards.filter(x => !x.rejeu).length;
    }
  } else {
    const suite = buildSession(DECK, { weights: WEIGHTS, limit: true }).cards.filter(x => x.id !== id);
    const cards = [c, ...suite].slice(0, Math.max(1, Store.get().settings.size));
    S = { cards: cards.map(shuffleChoices), i: 0, answered: false, correct: false, sel: null,
          gains: {}, won: 0, levelups: [], domaine: null, relecture: false, total: cards.length, done: false };
  }
  S.link = id;
  persist();
  return true;
}

function hud() {
  const done = S.i + (S.answered ? 1 : 0);
  const pct = Math.round(100 * done / S.cards.length);
  return `<div class="hud">
    <button class="icon-btn" id="quit" aria-label="Retour à l'accueil">${I.back}</button>
    <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
    <span class="count">${S.i + 1} / ${S.cards.length}</span>
  </div>`;
}

function cardHead(c) {
  const stars = [1, 2, 3].map(n => n <= c.niveau ? I.star : `<span class="off">${I.star}</span>`).join("");
  const num = (c.id.match(/(\d+)$/) || [])[1];
  return `<div class="card-top">
    <span class="card-id">${esc(domName(c.domaine))}${num ? ` · N° ${num}` : ""}</span>
    <span class="stars" aria-label="Difficulté ${c.niveau} sur 3">${stars}</span>
  </div>
  <div class="card-sub">
    <span class="type">${TYPE_LABEL[c.type]} · ${esc(c.chapitre || "")}${c.variantes ? ` · jeu ${(c._v || 0) + 1}/${c.variantes.length}` : ""}</span>
    <span style="display:flex;gap:6px">${c.cle ? `<span class="badge cle">★ clé</span>` : ""}${c.rejeu ? `<span class="badge rejeu">rejeu</span>` : ""}${c.statut === "brouillon" ? `<span class="badge">brouillon</span>` : ""}</span>
  </div>`;
}

function answerZone(c) {
  if (c.type === "qcm") return `<div class="choices">${c.choix.map((ch, k) => `
    <button class="choice" data-k="${k}" aria-pressed="false">${"ABCDEF"[k]} · ${mdInline(ch.texte)}${ch.detail ? `<small>${esc(ch.detail)}</small>` : ""}</button>`).join("")}
  </div>`;

  if (c.type === "numerique" || c.type === "ordre-grandeur") {
    const hint = c.type === "numerique"
      ? `Tolérance ±${fmt(c.tolerance * 100)} %. Virgule ou point acceptés.`
      : `Juste à un facteur ${fmt(c.facteur)} près. Notation 1.2e3 acceptée.`;
    return `<div class="numeric">
      <input id="num" inputmode="decimal" autocomplete="off" placeholder="${c.type === "numerique" ? "ta valeur" : "ton estimation"}" aria-label="Ta réponse">
      ${c.unite ? `<span class="unit">$${esc(c.unite)}$</span>` : ""}
    </div><p class="hint">${hint}</p>`;
  }

  if (c.type === "code") {
    const lines = c.code.split("\n");
    if (c.mode === "bug") return `<div class="code" role="group" aria-label="Code ${esc(c.langage)}">${lines.map((l, k) => `
      <button data-k="${k + 1}" aria-pressed="false"><span class="ln">${k + 1}</span><span>${hl(l) || " "}</span></button>`).join("")}</div>`;
    return `<pre class="code code-static">${lines.map((l, k) => `<span class="row"><span class="ln">${k + 1}</span><span>${hl(l) || " "}</span></span>`).join("")}</pre>
      <div class="numeric"><input id="num" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sortie affichée" aria-label="Sortie du programme" class="mono"></div>`;
  }
  return "";
}

function renderSession() { S.answered ? renderBack(false) : renderFront(); }

/** Aperçu d'une carte (#/carte/<id> ou #/carte/<id>/verso) : rien n'est enregistré. */
function renderPreview(id, verso) {
  if (COURS[id]) return renderCours(COURS[id]);
  const c = DECK.find(x => x.id === id) || MASQUEES.find(x => x.id === id);
  if (!c) { app.innerHTML = `<div class="end"><h1>INTROUVABLE</h1><p>Aucune carte « ${esc(id)} ».</p></div>`; return; }
  const sel = c.type === "qcm" ? c.choix.findIndex(x => x.correct) : c.type === "code" && c.mode === "bug" ? c.ligne_bug : null;
  S = { cards: [c], i: 0, answered: verso, correct: true, sel, gains: {}, won: 0, levelups: [], preview: true, total: 1, done: false };
  verso ? renderBack(false) : renderFront();
}

function bindQuit() { app.querySelector("#quit").addEventListener("click", () => up("#/")); }

function renderFront() {
  const c = S.cards[S.i];
  S.sel = null;
  app.innerHTML = `${hud()}
  <div class="scene"><article class="card${c.cle ? " cle" : ""}" style="${domStyle(c.domaine)}">
    ${cardHead(c)}
    ${widget(c.widget, c.widget_params)}
    ${c.schema ? window.schemaHTML(c.schema) : ""}
    ${c.enonce ? `<div class="statement">${md(c.enonce)}</div>` : ""}
    <div class="question">${md(c.question)}</div>
    ${legend((c.legendes || {}).recto)}
  </article></div>
  ${answerZone(c)}
  <button class="btn-reveal" id="reveal" title="Raccourci : ?">${I.book} Je ne sais pas : voir la réponse et la fiche</button>
  <div class="actions">${S.preview ? "" : `<button class="btn-ghost" id="skip">PASSER</button>`}<button class="btn-main" id="play" disabled>${c.rejeu ? "REJOUER LA CARTE" : `JOUER LA CARTE · +${c.xp} XP`}</button></div>`;
  bindQuit();
  const sk = app.querySelector("#skip");
  if (sk) sk.addEventListener("click", skipCard);
  const play = app.querySelector("#play");
  app.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => {
    S.sel = +b.dataset.k;
    app.querySelectorAll("[data-k]").forEach(x => x.setAttribute("aria-pressed", x === b));
    play.disabled = false;
  }));
  const num = app.querySelector("#num");
  if (num) {
    num.addEventListener("input", () => { S.sel = num.value.trim() || null; play.disabled = S.sel === null; });
    num.addEventListener("keydown", e => { if (e.key === "Enter" && !play.disabled) play.click(); });
  }
  play.addEventListener("click", () => answer(c));
  app.querySelector("#reveal").addEventListener("click", () => { S.sel = null; answer(c, true); });
  math();
}

function check(c, sel) {
  switch (c.type) {
    case "qcm": return !!c.choix[sel].correct;
    case "numerique": { const v = parseNum(sel); return isFinite(v) && Math.abs(v - c.reponse) <= c.tolerance * Math.abs(c.reponse); }
    case "ordre-grandeur": { const v = parseNum(sel); return v > 0 && Math.abs(Math.log(v / c.reponse)) <= Math.log(c.facteur); }
    case "code":
      if (c.mode === "bug") return sel === c.ligne_bug;
      { const a = String(sel).trim(), b = String(c.sortie).trim(); return a === b || (isFinite(parseNum(a)) && parseNum(a) === parseNum(b)); }
  }
}

/** giveUp : « Je ne sais pas ». La carte compte comme perdue (elle revient vite) et le verso s'ouvre tout de suite. */
function answer(c, giveUp = false) {
  S.answered = true;
  S.revealed = giveUp;
  S.correct = giveUp ? false : check(c, S.sel);
  if (S.preview) { S.answered = true; renderBack(false); return window.scrollTo({ top: 0 }); }
  S.hesite = false;
  if (!c.rejeu) {
    // Progression enregistrée tout de suite : quitter la session ne perd rien.
    S.snap = snapshot(c.id);
    // Carte ouverte par le widget avant sa date : une réussite ne fait pas monter la boîte.
    const early = S.link === c.id && S.snap.card && S.snap.card.due > Progress.today();
    review(c.id, S.correct ? (early ? "hesite" : "ok") : "ko");
    if (S.correct) {
      S.won++;
      S.gains[c.domaine] = (S.gains[c.domaine] || 0) + c.xp;
      if (addXp(c.domaine, c.xp)) S.levelups.push({ d: c.domaine, n: level(Store.get().xp[c.domaine]).n });
    } else if (!S.relecture) {
      // Carte ratée : rejouée une fois en fin de session, sans effet sur la progression.
      S.cards.push({ ...shuffleChoices(DECK.find(x => x.id === c.id) || c), rejeu: true });
    }
    if (!Store.save()) toast("Attention : la progression n'a pas pu être enregistrée.");
  }
  persist();

  if (c.type === "qcm") app.querySelectorAll(".choice").forEach((b, k) => {
    if (c.choix[k].correct) b.classList.add("good"); else if (k === S.sel) b.classList.add("bad");
  });
  if (c.type === "code" && c.mode === "bug") app.querySelectorAll(".code button").forEach(b => {
    const k = +b.dataset.k;
    if (k === c.ligne_bug) b.classList.add("good"); else if (k === S.sel) b.classList.add("bad");
  });
  app.querySelectorAll(".choice, .code button, input, #play, #reveal, #skip").forEach(x => x.disabled = true);
  const card = app.querySelector(".card");
  setTimeout(() => {
    if (location.hash !== "#/session") return;   // l'utilisateur a quitté entre-temps
    card.classList.add("flip-out");
    setTimeout(() => { renderBack(true); window.scrollTo({ top: 0 }); }, 220);
  }, giveUp ? 0 : 650);
}

function goodAnswer(c) {
  switch (c.type) {
    case "qcm": { const k = c.choix.findIndex(x => x.correct); return `${"ABCDEF"[k]} · ${mdInline(c.choix[k].texte)}`; }
    case "numerique": return `$${texNum(c.reponse)}\\,${esc(c.unite)}$`;
    case "ordre-grandeur": return `$\\approx ${texNum(c.reponse)}\\,${esc(c.unite)}$`;
    case "code": return c.mode === "bug" ? `ligne ${c.ligne_bug}` : `<code>${esc(c.sortie)}</code>`;
  }
}

/* ------------------------------------------------------------- relecture */
function reviewPanel(c) {
  const r = reviewOf(c);
  if (r) return `<div class="panel review ${r.avis === "ok" ? "done" : "warn"}" id="review">
    <p class="label ${r.avis === "ok" ? "mint" : "pink"}">${r.avis === "ok" ? "RELUE : CORRECTE" : "À CORRIGER"}</p>
    ${r.note ? `<p class="text">${esc(r.note)}</p>` : ""}
    <button class="btn-small" data-rv="edit">Modifier mon avis</button>
  </div>`;
  const form = `<div class="rv-form" hidden>
    <label class="hint" for="rv-note">Qu'est-ce qui ne va pas ?</label>
    <textarea id="rv-note" rows="3" placeholder="Ex. : la réponse B est aussi défendable si…"></textarea>
    <button class="btn-small btn-danger" data-rv="send">Enregistrer</button>
  </div>`;
  if (c.statut === "brouillon") return `<div class="panel review" id="review">
    <p class="label gold">RELECTURE</p>
    <p class="hint">Carte en brouillon. Ton avis la fera passer en « relue » ou la renverra en correction.</p>
    <div class="rv-actions">
      <button class="btn-small rv-ok" data-rv="ok">${I.check} Correcte</button>
      <button class="btn-small btn-danger" data-rv="ko">À corriger</button>
    </div>${form}
  </div>`;
  return `<div class="panel review quiet" id="review">
    <button class="btn-small" data-rv="ko">Signaler une erreur</button>${form}
  </div>`;
}

function bindReview(c) {
  const box = app.querySelector("#review");
  if (!box) return;
  const redraw = () => { box.outerHTML = reviewPanel(c); bindReview(c); };
  box.querySelectorAll("[data-rv]").forEach(b => b.addEventListener("click", () => {
    const a = b.dataset.rv;
    if (a === "ok") { setReview(c, "ok"); Store.save(); toast("Carte validée."); redraw(); }
    if (a === "ko") { box.querySelector(".rv-form").hidden = false; box.querySelector("#rv-note").focus(); b.hidden = true; }
    if (a === "send") {
      const note = box.querySelector("#rv-note").value;
      if (!note.trim()) return toast("Écris une courte note : elle servira à corriger la carte.");
      setReview(c, "corriger", note); Store.save(); toast("Signalement enregistré."); redraw();
    }
    if (a === "edit") { clearReview(c.id); Store.save(); redraw(); }
  }));
}

/** Passer : la carte sort de la session sans rien enregistrer. Son échéance ne change pas : elle reviendra. */
function skipCard() {
  S.cards.splice(S.i, 1);
  if (!S.cards.length) { S = null; Session.clear(); toast("Session vide : toutes les cartes ont été passées."); return up("#/"); }
  if (S.i >= S.cards.length) return finish();
  persist(); renderFront(); window.scrollTo({ top: 0 });
}

/** Section repliée du verso. */
const pli = (titre, html) => html ? `<details class="calc"><summary>${titre}</summary>${html}</details>` : "";

/** Haut du verso : l'idée et l'image (cards/idees.yaml). Sans elles, l'explication reste ouverte.
    detail : le reste de l'explication, sans le paragraphe « L'image » déjà montré. */
function tete(c, L) {
  if (!c.idee) return { haut: `<div><p class="label gold">POURQUOI ?</p><div class="text">${md(c.explication)}</div>${legend(L.explication)}</div>`, detail: "" };
  const estImage = p => /^\*\*L'image\.\*\*/.test(p);
  const pars = c.explication.split(/\n\s*\n/);
  const image = c.image || (pars.find(estImage) || "").replace(/^\*\*L'image\.\*\*\s*/, "");
  const reste = pars.filter(p => !estImage(p)).join("\n\n");
  return {
    haut: `<div class="idee"><p class="label gold">L'IDÉE</p><p class="grand">${mdInline(c.idee)}</p><p class="image"><b>L'image.</b> ${mdInline(image)}</p></div>`,
    detail: reste && `<div class="text">${md(reste)}</div>${legend(L.explication)}`
  };
}

function renderBack(animate) {
  const c = S.cards[S.i];
  const L = c.legendes || {};
  const last = S.i === S.cards.length - 1;
  const r = Store.get().cards[c.id];
  const next = c.rejeu ? "rejeu non compté" : r && r.due ? `revient dans ${plural(Progress.INTERVALS[r.box], "jour", "jours")}` : "";
  const canHesitate = S.correct && !S.preview && !c.rejeu && !S.hesite;
  const wrongWhy = c.type === "qcm" && !S.correct && c.choix[S.sel] && c.choix[S.sel].pourquoi
    ? `<div class="panel warn"><p class="label pink">TON CHOIX</p><div class="text">${md(c.choix[S.sel].pourquoi)}</div></div>` : "";
  const { haut, detail } = tete(c, L);
  const voir = c.voir ? `<p class="voir">${mdInline(c.voir)}</p>` : "";
  app.innerHTML = `${hud()}
  <div class="scene"><article class="card ${c.cle ? "cle" : ""} ${animate ? "flip-in" : ""}" style="${domStyle(c.domaine)}">
    <div class="verdict ${S.correct ? "" : "lost"}">${S.correct ? I.ok : I.ko}<div>
      <p class="t">${S.correct ? "CARTE GAGNÉE" : S.revealed ? "RÉPONSE DÉVOILÉE" : "CARTE PERDUE"}</p>
      <p class="s">${S.correct && !c.rejeu ? `+${c.xp} XP · ` : ""}Réponse : ${goodAnswer(c)}${next ? ` · ${next}` : ""}</p>
    </div></div>
    ${wrongWhy}
    ${S.revealed && c.cours && COURS[c.cours] ? `<button class="btn-ghost btn-cours" id="fiche-top">${I.book} Lire la fiche : ${esc(COURS[c.cours].titre)}</button>` : ""}
    ${haut}
    ${c.widget_verso ? `<div>${widget(c.widget_verso, c.widget_params)}${voir}</div>` : ""}
    ${c.graphe ? `<div><p class="label">BOUGE LA RÉGLETTE</p>${widget("graphe", c.graphe)}${voir}</div>` : ""}
    <div class="plis">
      ${pli("La formule et ses symboles", c.formule && `<div class="formula">${md(c.formule)}</div>${legend(L.formule)}`)}
      ${pli("Le détail", detail)}
      ${pli("Le calcul, pour le refaire", c.calcul && `<div class="text">${md(c.calcul)}</div>${legend(L.calcul)}`)}
      ${pli("En pratique", c.pratique && `<div class="text">${md(c.pratique)}</div>${legend(L.pratique)}`)}
      ${pli("Fiche, source et relecture", `${c.cours && COURS[c.cours] ? `<button class="btn-ghost btn-cours" id="fiche">${I.book} Voir la fiche : ${esc(COURS[c.cours].titre)}</button>` : ""}
        ${c.reference ? `<div class="ref">${I.book}<span>${mdInline(c.reference)}</span></div>` : ""}
        ${reviewPanel(c)}`)}
    </div>
  </article></div>
  <div class="actions fixe">
    ${canHesitate ? `<button class="btn-ghost" id="hesite" title="Raccourci : H">J'AI HÉSITÉ</button>` : ""}
    <button class="btn-main" id="next">${last ? "TERMINER" : "CARTE SUIVANTE"}</button>
  </div>`;
  bindQuit();
  math();
  if (animate) requestAnimationFrame(() => requestAnimationFrame(() => {
    const card = app.querySelector(".card");
    card.style.transition = "transform .22s ease-out";
    card.classList.remove("flip-in");
  }));
  bindReview(c);
  app.querySelector("#next").addEventListener("click", () => {
    if (last && S.preview) return up("#/");
    if (last) return finish();
    S.i++; S.answered = false; persist(); renderFront(); window.scrollTo({ top: 0 });
  });
  const hz = app.querySelector("#hesite");
  if (hz) hz.addEventListener("click", () => {
    regrade(c.id, S.snap, "hesite"); Store.save();
    S.hesite = true; toast("Noté : la carte ne monte pas de boîte."); renderBack(false);
  });
  app.querySelectorAll("#fiche, #fiche-top").forEach(f => f.addEventListener("click", () => go(`#/cours/${encodeURIComponent(c.cours)}`)));
}

function renderEnd() {
  const total = Object.values(S.gains).reduce((a, b) => a + b, 0);
  const gains = Object.entries(S.gains).map(([d, x]) =>
    `<div style="${domStyle(d)}"><span style="color:var(--dom)">${esc(cap(domName(d)))}</span><b>+${x} XP</b></div>`).join("");
  const ups = S.levelups.map(u =>
    `<div style="${domStyle(u.d)}">${esc(domName(u.d)).toUpperCase()} · NIVEAU ${u.n} !</div>`).join("");
  app.innerHTML = `<div class="end">
    <h1>SESSION TERMINÉE</h1>
    <p>${S.won} / ${S.total} cartes gagnées</p>
    <p class="xp" style="font-size:22px">+${total} XP</p>
    ${ups ? `<div class="levelup">${ups}</div>` : ""}
    ${gains ? `<div class="gains">${gains}</div>` : ""}
    ${S.relecture ? (() => {
      const ok = S.cards.filter(c => (reviewOf(c) || {}).avis === "ok").length;
      const ko = S.cards.filter(c => (reviewOf(c) || {}).avis === "corriger").length;
      return `<div class="gains"><div><span>Validées</span><b>${ok}</b></div><div><span>À corriger</span><b>${ko}</b></div></div>
        <p class="hint">Pense à exporter tes avis depuis les réglages.</p>`;
    })() : `<p class="hint">Les cartes perdues reviennent plus tôt : 7 jours au plus.</p>`}
    <div class="actions" style="width:100%"><button class="btn-main" id="home">ACCUEIL</button></div>
  </div>`;
  app.querySelector("#home").addEventListener("click", () => { S = null; up("#/"); });
}

/* ========================================================= fiches de cours */
function pageHead(title, parent) {
  return `<div class="page-head"><button class="icon-btn" id="up" aria-label="Retour">${I.back}</button><h1>${title}</h1></div>`;
}
function bindUp(parent) { app.querySelector("#up").addEventListener("click", () => up(parent)); }

function renderCoursList() {
  const list = Object.values(COURS);
  const doms = [...new Set(list.map(k => k.domaine))].sort((a, b) => domName(a).localeCompare(domName(b)));
  app.innerHTML = `${pageHead("FICHES DE COURS")}
  ${list.length ? doms.map(d => `<p class="section-title" style="${domStyle(d)};color:var(--dom)">${esc(domName(d).toUpperCase())}</p>
  <div class="list">${list.filter(k => k.domaine === d).sort((a, b) => a.titre.localeCompare(b.titre)).map(k => `
    <button class="link-row" style="${domStyle(k.domaine)}" data-id="${esc(k.id)}"><span>${esc(k.titre)}</span>${I.chevron}</button>`).join("")}</div>`).join("")
    : `<p class="empty">Aucune fiche pour l'instant.</p>`}`;
  bindUp("#/");
  app.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => go(`#/cours/${encodeURIComponent(b.dataset.id)}`)));
}

function renderCours(k) {
  const prev = stack.length > 1 ? stack[stack.length - 2] : "";
  const fromSession = prev === "#/session";
  const parent = fromSession ? "#/session" : prev.startsWith("#/domaine/") ? prev : "#/cours";
  const linked = DECK.filter(c => c.cours === k.id).map(c => c.id);
  app.innerHTML = `${pageHead("FICHE")}
  <article class="card cours" style="${domStyle(k.domaine)}">
    <div class="card-top"><span class="card-id">${esc(domName(k.domaine))}</span>${k.statut === "brouillon" ? `<span class="badge">brouillon</span>` : ""}</div>
    <h1 class="cours-title">${esc(k.titre)}</h1>
    ${k.sections.map(s => `<section${/^exemple/i.test(s.titre) ? ` class="ex"` : ""}><p class="label">${esc(s.titre.toUpperCase())}</p><div class="text">${md(s.texte)}</div>${legend(s.legende)}</section>`).join("")}
  </article>
  ${fromSession ? `<div class="actions"><button class="btn-main" id="back">RETOUR À LA CARTE</button></div>`
    : linked.length && !S?.preview ? `<div class="actions"><button class="btn-main" id="train">S'ENTRAÎNER · ${plural(linked.length, "CARTE", "CARTES")}</button></div>` : ""}`;
  bindUp(parent);
  const tr = app.querySelector("#train");
  if (tr) tr.addEventListener("click", () => startSession(buildSession(DECK, { ids: linked }), k.domaine));
  const b = app.querySelector("#back");
  if (b) b.addEventListener("click", () => up("#/session"));
  math();
}

/* ============================================================== réglages */
function renderSettings() {
  const st = Store.get();
  const sizes = [5, 10, 15, 20];
  app.innerHTML = `${pageHead("RÉGLAGES")}
  <section class="group">
    <h2>SESSION</h2>
    <div class="row"><span>Cartes par session</span>
      <div class="seg">${sizes.map(n => `<button data-size="${n}" aria-pressed="${st.settings.size === n}">${n}</button>`).join("")}</div></div>
    <div class="row"><span>Nouvelles cartes par jour<small>Session du jour seulement</small></span>
      <div class="seg">${[5, 10, 20, 0].map(n => `<button data-new="${n}" aria-pressed="${st.settings.newPerDay === n}">${n || "∞"}</button>`).join("")}</div></div>
    <div class="row"><span>Calculs parmi les nouvelles cartes<small>Le reste : questions de compréhension</small></span>
      <div class="seg">${[[25, "25 %"], [50, "50 %"], [100, "libre"]].map(([n, t]) => `<button data-calc="${n}" aria-pressed="${(st.settings.calc ?? 100) === n}">${t}</button>`).join("")}</div></div>
    <div class="row" style="--dom:var(--gold)"><span>Inclure les brouillons<small>Cartes pas encore relues</small></span>
      <button class="switch" role="switch" id="drafts" aria-checked="${st.settings.drafts}" aria-label="Inclure les brouillons"></button></div>
  </section>
  ${(() => {
    const av = exportReviews(DECK).avis;
    const ok = av.filter(a => a.avis === "ok").length, ko = av.length - ok;
    return `<section class="group">
    <h2>RELECTURE</h2>
    <div class="row"><span>${plural(ok, "carte validée", "cartes validées")}, ${ko} à corriger<small>${plural(toReview(DECK).length, "brouillon", "brouillons")} sans avis</small></span>
      <button class="btn-small" id="rv-export" ${av.length ? "" : "disabled"}>Exporter</button></div>
    <p class="hint">Le fichier exporté se traite sur PC : <code>python tools/review.py fichier.json</code>, puis <code>build.py</code> et push.</p>
    <div class="row"><span>Effacer mes avis<small>Après traitement sur PC</small></span>
      <button class="btn-small btn-danger" id="rv-clear" ${av.length ? "" : "disabled"}>Effacer</button></div>
  </section>`;
  })()}
  <section class="group">
    <h2>SAUVEGARDE</h2>
    <div class="row"><span>Exporter la progression<small>Fichier JSON à garder en lieu sûr</small></span><button class="btn-small" id="export">Exporter</button></div>
    <div class="row"><span>Importer une progression<small>Remplace la progression actuelle</small></span><button class="btn-small" id="import">Importer</button>
      <input type="file" id="file" accept="application/json,.json" hidden></div>
  </section>
  <section class="group">
    <h2>RÉINITIALISER</h2>
    ${DOMAINS.map(d => `<div class="row" style="${domStyle(d)}"><span style="color:var(--dom)">${esc(cap(domName(d)))}<small>NIV. ${level(st.xp[d]).n} · ${st.xp[d] || 0} XP</small></span>
      <button class="btn-small btn-danger" data-reset="${esc(d)}">Effacer</button></div>`).join("")}
    <div class="row"><span><b>Tout effacer</b><small>Cartes, XP, série de jours</small></span><button class="btn-small btn-danger" id="reset-all">Tout effacer</button></div>
  </section>
  ${installPrompt && !standalone() ? `<section class="group"><h2>APPLICATION</h2>${installRow()}</section>` : ""}
  <section class="group">
    <h2>À PROPOS</h2>
    <p class="hint">${plural(DECK.length, "carte", "cartes")} · ${plural(Object.keys(COURS).length, "fiche", "fiches")} · format v0.<br>La progression est enregistrée sur ce téléphone uniquement.</p>
  </section>`;
  bindUp("#/");
  bindInstall();

  app.querySelectorAll("[data-size]").forEach(b => b.addEventListener("click", () => {
    st.settings.size = +b.dataset.size; Store.save(); renderSettings();
  }));
  app.querySelectorAll("[data-new]").forEach(b => b.addEventListener("click", () => {
    st.settings.newPerDay = +b.dataset.new; Store.save(); renderSettings();
  }));
  app.querySelectorAll("[data-calc]").forEach(b => b.addEventListener("click", () => {
    st.settings.calc = +b.dataset.calc; Store.save(); renderSettings();
  }));
  app.querySelector("#drafts").addEventListener("click", () => {
    st.settings.drafts = !st.settings.drafts; Store.save(); renderSettings();
  });
  app.querySelector("#export").addEventListener("click", () =>
    download(`forgedeck-progression-${Progress.today()}.json`, Store.export()));
  app.querySelector("#rv-export").addEventListener("click", () =>
    download(`forgedeck-relecture-${Progress.today()}.json`, JSON.stringify(exportReviews(DECK), null, 1)));
  armed(app.querySelector("#rv-clear"), "Effacer", () => {
    Store.get().review = {}; Store.save(); toast("Avis effacés."); renderSettings();
  });
  const file = app.querySelector("#file");
  app.querySelector("#import").addEventListener("click", () => file.click());
  file.addEventListener("change", async () => {
    try { Store.import(await file.files[0].text()); toast("Progression importée."); renderSettings(); }
    catch (e) { toast(`Import impossible : ${e.message}`); }
  });
  app.querySelectorAll("[data-reset]").forEach(b => armed(b, "Effacer", () => {
    Store.reset(b.dataset.reset, DECK); toast(`${cap(domName(b.dataset.reset))} : progression effacée.`); renderSettings();
  }));
  armed(app.querySelector("#reset-all"), "Tout effacer", () => {
    Store.reset(); Session.clear(); S = null; toast("Progression effacée."); renderSettings();
  });
}

/* ============================================ hors ligne et installation */
let installPrompt = null;          // proposé par Chrome quand l'appli est installable
let reloadPending = false;         // nouvelle version prête : recharger à l'accueil
const standalone = () => matchMedia("(display-mode: standalone)").matches;

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); installPrompt = e;
  if (DECK.length && ((location.hash || "#/") === "#/" || location.hash === "#/reglages")) route(location.hash || "#/");
});
window.addEventListener("appinstalled", () => { installPrompt = null; toast("ForgeDeck est installé."); });

async function install() {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  route(location.hash || "#/");
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) { hadController = true; return; }   // première installation : rien à recharger
    // Nouvelle version : on recharge à l'accueil, jamais au milieu d'une session.
    if ((location.hash || "#/") === "#/") location.reload();
    else { reloadPending = true; toast("Nouvelle version prête : elle s'ouvrira au retour à l'accueil."); }
  });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

const installRow = () => installPrompt && !standalone()
  ? `<button class="link-row" id="install">${I.download}<span>Installer sur l'écran d'accueil<br><small>Icône, plein écran, hors ligne</small></span>${I.chevron}</button>` : "";
function bindInstall() { const b = app.querySelector("#install"); if (b) b.addEventListener("click", install); }

/* ========================================================== clavier (PC) */
// Recto : 1-4 ou A-D choisit, Entrée valide, ? = « Je ne sais pas ». Verso : Entrée ou Espace passe, H = « J'ai hésité ».
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = e.target.tagName, key = e.key.toLowerCase();
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if ((tag === "BUTTON" || tag === "SUMMARY") && (key === "enter" || key === " ")) return;   // le bouton ciblé réagit seul
  const play = app.querySelector("#play"), next = app.querySelector("#next");
  if (play) {
    const k = "1234abcd".indexOf(key);
    const b = k >= 0 && app.querySelectorAll(".choice")[k % 4];
    if (b && !b.disabled) { b.click(); e.preventDefault(); }
    else if (key === "enter" && !play.disabled) { play.click(); e.preventDefault(); }
    else if (key === "?") app.querySelector("#reveal")?.click();
  } else if (next) {
    if (key === "enter" || key === " ") { next.click(); e.preventDefault(); }
    else if (key === "h") app.querySelector("#hesite")?.click();
  }
});

/* ============================================================= démarrage */
async function start() {
  registerServiceWorker();
  Store.load();
  try {
    // Version PC (fichier unique, tools/build_pc.py) : les cartes sont déjà dans la page.
    let data = window.FORGEDECK_DATA;
    if (!data) {
      const r = await fetch("data/cards.json", { cache: "no-cache" });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      data = await r.json();
    }
    for (const c of data.cards) (c.type === "cours" ? (COURS[c.id] = c) : (c.masque ? MASQUEES : DECK).push(c));
    PROG = data.programme || {};
    for (const [d, p] of Object.entries(PROG)) WEIGHTS[d] = p.poids;
    DOMAINS = [...new Set([...Object.keys(data.programme || {}), ...DECK.map(c => c.domaine)])].sort((a, b) => domName(a).localeCompare(domName(b)));
  } catch (e) {
    app.innerHTML = `<div class="end"><h1>OUPS</h1><p>Impossible de charger les cartes (${esc(e.message)}).</p>
      <p class="hint">Ouvre la page via un serveur web (GitHub Pages ou <code>python -m http.server</code>), pas en double-cliquant sur le fichier.</p></div>`;
    return;
  }
  // Une session ne survit pas à un rechargement : on repart de l'accueil.
  if (location.hash && !["#/", "#/cours", "#/reglages"].includes(location.hash) && !/^#\/(cours|carte|domaine)\//.test(location.hash))
    location.replace("#/");
  if (new URLSearchParams(location.search).has("jouer")) {
    const m = location.hash.match(/^#\/carte\/([^/]+)$/);
    const ok = m && playFromLink(decodeURIComponent(m[1]));
    history.replaceState(null, "", location.pathname + (ok ? "#/session" : location.hash));   // recharger la page ne rejoue pas la carte
  }
  stack.push(location.hash || "#/");
  window.addEventListener("hashchange", onRoute);
  route(location.hash || "#/");
}
window.addEventListener("DOMContentLoaded", start);
})();
