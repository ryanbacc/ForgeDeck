/* ForgeDeck — moteur du prototype.
   Lit data/cards.json (produit par tools/build.py) et joue une session.
   Pas encore de sauvegarde ni de répétition espacée : ce sera l'étape suivante. */
(() => {
"use strict";

const DOM_COLORS = {
  hydroacoustique: "var(--dom-hydroacoustique)",
  vibrations: "var(--dom-vibrations)",
  vibroacoustique: "var(--dom-vibroacoustique)",
  helices: "var(--dom-helices)",
  programmation: "var(--dom-programmation)"
};
const DOM_LABEL = { helices: "hélices" };
const TYPE_LABEL = { qcm: "QCM", numerique: "Calcul", "ordre-grandeur": "Ordre de grandeur", code: "Code", cours: "Cours" };
const STAR = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 7h7l-6 5 2 8-6-4-6 4 2-8-6-5h7z"/></svg>`;
const ICON_OK = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--mint)" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7 12l3 3 7-7"/></svg>`;
const ICON_KO = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--pink)" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 8l8 8M16 8l-8 8"/></svg>`;
const ICON_BOOK = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2" aria-hidden="true"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>`;

const app = document.getElementById("app");
let DECK = [], COURS = {};
const state = { i: 0, xp: 0, won: 0, sel: null, correct: false };

/* ---------------------------------------------------------------- outils */
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** Markdown minimal : paragraphes, listes, **gras**, *italique*, `code`, formules $ et $$. */
function md(text) {
  const keep = [];
  const hold = html => `\u0000${keep.push(html) - 1}\u0000`;
  let t = String(text ?? "")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => hold(`$$${esc(m)}$$`))
    .replace(/(?<!\\)\$(.+?)(?<!\\)\$/g, (_, m) => hold(`$${esc(m)}$`))
    .replace(/`([^`]+)`/g, (_, m) => hold(`<code>${esc(m)}</code>`));
  t = esc(t)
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

/** Coloration Python simple. */
function hl(line) {
  const re = /(#.*$)|("[^"]*"|'[^']*')|\b(import|from|as|def|return|for|in|if|elif|else|while|lambda|None|True|False|and|or|not|print)\b|\b(\d+\.?\d*(?:e-?\d+)?)\b|(\w+)(?=\()/g;
  let out = "", last = 0;
  for (const m of line.matchAll(re)) {
    out += esc(line.slice(last, m.index));
    const [tok, cm, str, kw, num, fn] = m;
    const cls = cm ? "cm" : str ? "num" : kw ? "kw" : num ? "num" : "fn";
    out += `<span class="${cls}">${esc(tok)}</span>`;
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

const widget = (name, params) => name && window.WIDGETS[name] ? `<div class="figure">${window.WIDGETS[name](params || {})}</div>` : "";
const fmt = v => String(+Number(v).toPrecision(4)).replace(".", ",");
/** Nombre au format français, prêt pour KaTeX : 1036,9 → 1\,036{,}9 */
const texNum = v => {
  const [i, d] = String(+Number(v).toPrecision(5)).split(".");
  const ig = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
  return d ? `${ig}{,}${d}` : ig;
};
const parseNum =s => parseFloat(String(s).replace(/\s/g, "").replace(",", "."));
const domStyle = c => `--dom:${DOM_COLORS[c.domaine] || "var(--blue)"}`;

/* ----------------------------------------------------------------- rendu */
function hud() {
  const done = state.i + (state.answered ? 1 : 0);
  const pct = Math.round(100 * done / DECK.length);
  return `<div class="hud">
    <span class="chip">NIV. 7</span>
    <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
    <span class="count">${state.i + 1} / ${DECK.length}</span>
  </div>`;
}

function cardHead(c) {
  const stars = [1, 2, 3].map(n => n <= c.niveau ? STAR : `<span class="off">${STAR}</span>`).join("");
  const num = (c.id.match(/(\d+)$/) || [])[1];
  return `<div class="card-top">
    <span class="card-id">${esc(DOM_LABEL[c.domaine] || c.domaine)}${num ? ` · N° ${num}` : ""}</span>
    <span class="stars" aria-label="Difficulté ${c.niveau} sur 3">${stars}</span>
  </div>
  <div class="card-sub">
    <span class="type">${TYPE_LABEL[c.type]} · +${c.xp} XP</span>
    ${c.statut === "brouillon" ? `<span class="badge">brouillon</span>` : ""}
  </div>`;
}

function answerZone(c) {
  if (c.type === "qcm") return `<div class="choices">${c.choix.map((ch, k) => `
    <button class="choice" data-k="${k}" aria-pressed="false">${"ABCDEF"[k]} · ${md(ch.texte).replace(/^<p>|<\/p>$/g, "")}${ch.detail ? `<small>${esc(ch.detail)}</small>` : ""}</button>`).join("")}
  </div>`;

  if (c.type === "numerique" || c.type === "ordre-grandeur") {
    const hint = c.type === "numerique"
      ? `Tolérance ±${fmt(c.tolerance * 100)} %. Virgule ou point acceptés.`
      : `Juste à un facteur ${fmt(c.facteur)} près. Notation 1.2e3 acceptée.`;
    return `<div class="numeric">
      <input id="num" inputmode="decimal" autocomplete="off" placeholder="${c.type === "numerique" ? "ta valeur" : "ton estimation"}" aria-label="Ta réponse">
      <span class="unit">$${esc(c.unite)}$</span>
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

function renderFront() {
  const c = DECK[state.i];
  state.sel = null; state.answered = false;
  app.innerHTML = `${hud()}
  <div class="scene"><article class="card" style="${domStyle(c)}">
    ${cardHead(c)}
    ${widget(c.widget, c.widget_params)}
    ${c.enonce ? `<div class="statement">${md(c.enonce)}</div>` : ""}
    <div class="question">${md(c.question)}</div>
  </article></div>
  ${answerZone(c)}
  <div class="actions"><button class="btn-main" id="play" disabled>JOUER LA CARTE · +${c.xp} XP</button></div>`;

  const play = app.querySelector("#play");
  app.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => {
    state.sel = +b.dataset.k;
    app.querySelectorAll("[data-k]").forEach(x => x.setAttribute("aria-pressed", x === b));
    play.disabled = false;
  }));
  const num = app.querySelector("#num");
  if (num) {
    num.addEventListener("input", () => { state.sel = num.value.trim() || null; play.disabled = state.sel === null; });
    num.addEventListener("keydown", e => { if (e.key === "Enter" && !play.disabled) play.click(); });
  }
  play.addEventListener("click", () => answer(c));
  math();
}

function check(c) {
  switch (c.type) {
    case "qcm": return !!c.choix[state.sel].correct;
    case "numerique": { const v = parseNum(state.sel); return isFinite(v) && Math.abs(v - c.reponse) <= c.tolerance * Math.abs(c.reponse); }
    case "ordre-grandeur": { const v = parseNum(state.sel); return v > 0 && Math.abs(Math.log(v / c.reponse)) <= Math.log(c.facteur); }
    case "code":
      if (c.mode === "bug") return state.sel === c.ligne_bug;
      { const a = String(state.sel).trim(), b = String(c.sortie).trim(); return a === b || (isFinite(parseNum(a)) && parseNum(a) === parseNum(b)); }
  }
}

function answer(c) {
  state.answered = true;
  state.correct = check(c);
  if (state.correct) { state.xp += c.xp; state.won++; }
  if (c.type === "qcm") app.querySelectorAll(".choice").forEach((b, k) => {
    if (c.choix[k].correct) b.classList.add("good"); else if (k === state.sel) b.classList.add("bad");
  });
  if (c.type === "code" && c.mode === "bug") app.querySelectorAll(".code button").forEach(b => {
    const k = +b.dataset.k;
    if (k === c.ligne_bug) b.classList.add("good"); else if (k === state.sel) b.classList.add("bad");
  });
  app.querySelectorAll("button, input").forEach(x => x.disabled = true);
  const card = app.querySelector(".card");
  setTimeout(() => { card.classList.add("flip-out"); setTimeout(renderBack, 220); }, 650);
}

function goodAnswer(c) {
  switch (c.type) {
    case "qcm": { const k = c.choix.findIndex(x => x.correct); return `${"ABCDEF"[k]} · ${md(c.choix[k].texte).replace(/^<p>|<\/p>$/g, "")}`; }
    case "numerique": return `$${texNum(c.reponse)}\\,${esc(c.unite)}$`;
    case "ordre-grandeur": return `$\\approx ${texNum(c.reponse)}\\,${esc(c.unite)}$`;
    case "code": return c.mode === "bug" ? `ligne ${c.ligne_bug}` : `<code>${esc(c.sortie)}</code>`;
  }
}

function renderBack() {
  const c = DECK[state.i];
  const last = state.i === DECK.length - 1;
  const wrongWhy = c.type === "qcm" && !state.correct && c.choix[state.sel].pourquoi
    ? `<div class="panel warn"><p class="label pink">TON CHOIX</p><div class="text">${md(c.choix[state.sel].pourquoi)}</div></div>` : "";
  app.innerHTML = `${hud()}
  <div class="scene"><article class="card flip-in" style="${domStyle(c)}">
    <div class="verdict ${state.correct ? "" : "lost"}">${state.correct ? ICON_OK : ICON_KO}<div>
      <p class="t">${state.correct ? "CARTE GAGNÉE" : "CARTE PERDUE"}</p>
      <p class="s">${state.correct ? `+${c.xp} XP · ` : ""}Réponse : ${goodAnswer(c)}</p>
    </div></div>
    ${wrongWhy}
    ${c.formule ? `<div class="panel"><p class="label">LA FORMULE CLÉ</p><div class="formula">${md(c.formule)}</div></div>` : ""}
    ${widget(c.widget_verso, c.widget_params)}
    <div><p class="label gold">POURQUOI ?</p><div class="text">${md(c.explication)}</div></div>
    ${c.pratique ? `<div class="text"><b>En pratique :</b> ${md(c.pratique).replace(/^<p>/, "")}</div>` : ""}
    ${c.reference ? `<div class="ref">${ICON_BOOK}<span>${md(c.reference).replace(/^<p>|<\/p>$/g, "")}</span></div>` : ""}
    ${c.cours && COURS[c.cours] ? `<button class="btn-ghost btn-cours" id="cours">${ICON_BOOK} Voir la fiche : ${esc(COURS[c.cours].titre)}</button>` : ""}
  </article></div>
  <div class="actions">
    <button class="btn-ghost" id="report">Signaler</button>
    <button class="btn-main" id="next">${last ? "TERMINER" : "CARTE SUIVANTE"}</button>
  </div>`;
  math();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const card = app.querySelector(".card");
    card.style.transition = "transform .22s ease-out";
    card.classList.remove("flip-in");
  }));
  app.querySelector("#report").addEventListener("click", e => { e.currentTarget.textContent = "Signalée ✓"; e.currentTarget.disabled = true; });
  app.querySelector("#next").addEventListener("click", () => {
    if (last) return renderEnd();
    state.i++; renderFront(); window.scrollTo({ top: 0 });
  });
  const cb = app.querySelector("#cours");
  if (cb) cb.addEventListener("click", () => renderCours(COURS[c.cours]));
  window.scrollTo({ top: 0 });
}

function renderCours(k) {
  const scroll = window.scrollY, back = app.innerHTML;
  app.innerHTML = `<article class="card cours" style="${domStyle(k)}">
    <div class="card-top"><span class="card-id">Fiche · ${esc(DOM_LABEL[k.domaine] || k.domaine)}</span>${k.statut === "brouillon" ? `<span class="badge">brouillon</span>` : ""}</div>
    <h1 class="cours-title">${esc(k.titre)}</h1>
    ${k.sections.map(s => `<section><p class="label">${esc(s.titre.toUpperCase())}</p><div class="text">${md(s.texte)}</div></section>`).join("")}
  </article>
  <div class="actions"><button class="btn-main" id="back">RETOUR À LA CARTE</button></div>`;
  math();
  window.scrollTo({ top: 0 });
  app.querySelector("#back").addEventListener("click", () => { renderBack(); window.scrollTo({ top: scroll }); });
}

function renderEnd() {
  app.innerHTML = `<div class="end">
    <h1>SESSION TERMINÉE</h1>
    <p>${state.won} / ${DECK.length} cartes gagnées</p>
    <p class="xp" style="font-size:22px">+${state.xp} XP</p>
    <div class="actions" style="width:100%"><button class="btn-main" id="again">REJOUER</button></div>
  </div>`;
  app.querySelector("#again").addEventListener("click", () => {
    Object.assign(state, { i: 0, xp: 0, won: 0 });
    renderFront();
  });
}

/* ------------------------------------------------------------ démarrage */
async function start() {
  try {
    const r = await fetch("data/cards.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    for (const c of data.cards) if (c.type === "cours") COURS[c.id] = c;
    // Alterne les domaines pour ne pas enchaîner deux cartes du même thème.
    const byDom = {};
    for (const c of data.cards) if (c.type !== "cours") (byDom[c.domaine] ||= []).push(c);
    const piles = Object.values(byDom);
    while (piles.some(p => p.length)) for (const p of piles) if (p.length) DECK.push(p.shift());
    if (!DECK.length) throw new Error("aucune carte");
    renderFront();
  } catch (e) {
    app.innerHTML = `<div class="end"><h1>OUPS</h1><p>Impossible de charger les cartes (${esc(e.message)}).</p>
      <p class="hint">Ouvre la page via un serveur web (GitHub Pages ou <code>python -m http.server</code>), pas en double-cliquant sur le fichier.</p></div>`;
  }
}
window.addEventListener("DOMContentLoaded", start);
})();
