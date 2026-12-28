/* Figures du widget Android : exécute les dessins de l'appli (schemas.js, graphes.js) et les réduit
   à des traits simples (M L Q C Z, coordonnées absolues) que le widget sait tracer.
   Appelé par tools/build_widget.py. Entrée (stdin) : [{id, schema, graphe}].
   Sortie : {schemas: {traits, cartes: {id: [h, rangs dans traits, t]}}, graphes: {id: g}}.
     h : hauteur (largeur 320) ; d: [[couleur, épaisseur, trait (0 plein, 1 pointillé, 2 bouts ronds), opacité du fond, tracé]], t: [[x, y, ancre, taille, couleur, texte]], ou [x, y, ancre, texte] pour une graduation}
     g = {h, a: description, d, t}, avec n (nom du paramètre), i (cran de départ), v : [[valeur, lecture, tracé, [x, y]]]
   Couleurs : une lettre, voir PALETTE dans widget/widget.js. */
import { readFileSync } from "node:fs";
import vm from "node:vm";

const JS = new URL("../app/js/", import.meta.url);
const ctx = vm.createContext({ console });
ctx.window = ctx;
ctx.WIDGETS = {}; ctx.WIDGET_SLIDERS = {};
for (const f of ["schemas.js", "graphes.js"]) vm.runInContext(readFileSync(new URL(f, JS), "utf8"), ctx);

const COULEURS = { "--text-2": "t", "--label": "l", "--blue": "b", "--dom-vibrations": "o", "--gold": "g", "--mint": "m", "--line-2": "f", "--line": "r", "--surface-3": "s", "--pink": "p" };
const couleur = v => !v || v === "none" ? null : COULEURS[v.match(/--[\w-]+/)?.[0]] ?? (() => { throw Error("couleur inconnue : " + v); })();
const r1 = v => Math.round(v * 10) / 10;
const texte = s => s.replace(/&lt;/g, "<").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

// Arc SVG → courbes de Bézier (algorithme de la norme SVG, annexe F.6 ; rotation nulle dans nos dessins).
function arc(x1, y1, rx, ry, grand, sens, x2, y2) {
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  if (!dx && !dy) return [];
  const k = Math.sqrt(Math.max(1, (dx / rx) ** 2 + (dy / ry) ** 2)); rx *= k; ry *= k;
  const n = (rx * ry) ** 2 - (rx * dy) ** 2 - (ry * dx) ** 2, q = Math.sqrt(Math.max(0, n / ((rx * dy) ** 2 + (ry * dx) ** 2))) * (grand === sens ? -1 : 1);
  const cx = q * rx * dy / ry, cy = -q * ry * dx / rx, a = Math.atan2((dy - cy) / ry, (dx - cx) / rx);
  let d = Math.atan2((-dy - cy) / ry, (-dx - cx) / rx) - a;
  if (sens && d < 0) d += 2 * Math.PI; if (!sens && d > 0) d -= 2 * Math.PI;
  const m = Math.ceil(Math.abs(d) / (Math.PI / 2) - 1e-9), u = d / m, t = 4 / 3 * Math.tan(u / 4), X = cx + (x1 + x2) / 2, Y = cy + (y1 + y2) / 2, out = [];
  for (let i = 0; i < m; i++) {
    const p = a + i * u, s = p + u;
    out.push(["C", X + rx * (Math.cos(p) - t * Math.sin(p)), Y + ry * (Math.sin(p) + t * Math.cos(p)), X + rx * (Math.cos(s) + t * Math.sin(s)), Y + ry * (Math.sin(s) - t * Math.cos(s)), X + rx * Math.cos(s), Y + ry * Math.sin(s)]);
  }
  return out;
}

const ARGS = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7, Z: 0 };
function lire(d) {   // tracé SVG → liste de commandes absolues
  const jetons = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g), out = [];
  let i = 0, cmd = "", x = 0, y = 0, x0 = 0, y0 = 0, qx = null, qy = null;
  while (i < jetons.length) {
    if (/[a-zA-Z]/.test(jetons[i])) cmd = jetons[i++]; else if (cmd === "M") cmd = "L"; else if (cmd === "m") cmd = "l";
    const C = cmd.toUpperCase(), rel = cmd !== C, a = jetons.slice(i, i += ARGS[C]).map(Number), px = rel ? x : 0, py = rel ? y : 0;
    if (a.length < ARGS[C] || a.some(Number.isNaN)) throw Error("tracé illisible : " + d);
    if (C === "Z") { out.push(["Z"]); [x, y] = [x0, y0]; }
    else if (C === "A") { const [nx, ny] = [a[5] + px, a[6] + py]; out.push(...arc(x, y, a[0], a[1], a[3], a[4], nx, ny)); [x, y] = [nx, ny]; }
    else {
      const p = C === "H" ? [a[0] + px, y] : C === "V" ? [x, a[0] + py] : a.map((v, j) => v + (j % 2 ? py : px));
      if (C === "T") { const [cx, cy] = qx === null ? [x, y] : [2 * x - qx, 2 * y - qy]; p.unshift(cx, cy); }
      if (C === "Q" || C === "T") [qx, qy] = p; else qx = null;
      out.push([C === "M" ? "M" : C === "Q" || C === "T" ? "Q" : C === "C" ? "C" : "L", ...p]);
      [x, y] = p.slice(-2);
      if (C === "M") [x0, y0] = [x, y];
    }
    if (C !== "Q" && C !== "T") qx = null;
  }
  return out;
}
const pas = t => t.match(/[MLQCZ]/g).length, MAX_PAS = 190;   // le widget refuse un tracé de plus de 200 pas
const ecrire = (cs, r = Math.round) => cs.map(([c, ...p]) => c + p.map(r).join(" ")).join("");   // au pixel près : le widget est petit

// Ligne brisée : coupe hors du cadre [haut, bas], puis retire les points alignés (Douglas-Peucker).
function alleger(cs, haut, bas, tol = .7) {
  const traits = []; let t = null, a = null;
  const couper = (a, b) => {
    const [xa, ya] = a, [xb, yb] = b; let u = 0, v = 1; const d = yb - ya;
    if (d) { const [p, q] = [(haut - ya) / d, (bas - ya) / d].sort((m, n) => m - n); u = Math.max(0, p); v = Math.min(1, q); } else if (ya < haut || ya > bas) return null;
    return u > v ? null : [[xa + u * (xb - xa), ya + u * d], [xa + v * (xb - xa), ya + v * d], u > 0, v < 1];
  };
  for (const [c, x, y] of cs) {
    if (c === "M") t = null;
    else { const s = couper(a, [x, y]); if (!s) t = null; else { if (!t || s[2]) traits.push(t = [s[0]]); t.push(s[1]); if (s[3]) t = null; } }
    a = [x, y];
  }
  const dp = pts => {
    if (pts.length < 3) return pts;
    const [p, q] = [pts[0], pts.at(-1)], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-9; let m = 0, k = 0;
    pts.forEach(([x, y], i) => { const e = Math.abs((q[0] - p[0]) * (p[1] - y) - (p[0] - x) * (q[1] - p[1])) / L; if (e > m) [m, k] = [e, i]; });
    return m <= tol ? [p, q] : [...dp(pts.slice(0, k + 1)).slice(0, -1), ...dp(pts.slice(k))];
  };
  const sortie = traits.flatMap(p => dp(p).map((q, i) => [i ? "L" : "M", ...q]));
  return sortie.length < MAX_PAS ? sortie : alleger(cs, haut, bas, tol * 1.6);
}

// SVG de l'appli → traits et légendes.
function reduire(svg) {
  const d = [], t = [];
  const ajoute = (tr, a) => {
    const w = +(a.style?.match(/stroke-width:\s*([\d.]+)/)?.[1] ?? a["stroke-width"] ?? 1), plein = couleur(a.fill), o = +(a["fill-opacity"] ?? 1), s = couleur(a.stroke), dash = a["stroke-dasharray"] ? 1 : 0;
    const pose = (c, w, dash, o) => { const p = d.at(-1); if (p && p[0] === c && p[1] === w && p[2] === dash && p[3] === o && pas(p[4]) + pas(tr) < MAX_PAS) p[4] += tr; else d.push([c, w, dash, o, tr]); };
    if (plein) pose(plein, 0, 0, o);
    if (s && pas(tr) < MAX_PAS) pose(s, w, dash, 0);
    else if (s) { const cs = tr.match(/[MLQCZ][^MLQCZ]*/g); for (let i = 0; i < cs.length; i += MAX_PAS - 2) d.push([s, w, dash, 0, (i ? "M" + cs[i - 1].slice(1).split(" ").slice(-2).join(" ") : "") + cs.slice(i, i + MAX_PAS - 2).join("")]); }
  };
  for (const [, nom, brut, , contenu] of svg.matchAll(/<(path|rect|circle|ellipse|text)\b([^>]*?)(\/)?>(?:([^<]*)<\/text>)?/g)) {
    const a = {}; for (const [, k, v] of brut.matchAll(/([\w-]+)="([^"]*)"/g)) a[k] ??= v;   // attribut en double : le premier gagne, comme dans le navigateur
    const n = k => +a[k];
    if (nom === "text") t.push([r1(n("x")), r1(n("y")), { start: 0, middle: 1, end: 2 }[a["text-anchor"] ?? "start"], a.class === "t" ? 11 : 13, a.class === "v" ? "p" : a.class === "t" ? "l" : couleur(a.fill) ?? "t", texte(contenu)]);
    else if (nom === "path") ajoute(ecrire(lire(a.d)), a);
    else if (nom === "rect") ajoute(ecrire(lire(`M${a.x} ${a.y}h${a.width}v${a.height}h${-a.width}z`)), a);
    else if (nom === "circle" && n("r") <= 12 && !a.stroke) { const c = couleur(a.fill), w = 2 * n("r"), p = d.at(-1), m = `M${r1(n("cx"))} ${r1(n("cy"))}L${r1(n("cx") + .1)} ${r1(n("cy"))}`; if (p?.[2] === 2 && p[0] === c && p[1] === w) p[4] += m; else d.push([c, w, 2, 0, m]); }   // point : un trait à bout rond, car un téléphone peut noircir les aplats
    else { const rx = n("r") || n("rx"), ry = n("r") || n("ry"); ajoute(ecrire(lire(`M${n("cx") - rx} ${a.cy}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0z`)), a); }
  }
  return { a: texte(svg.match(/aria-label="([^"]*)"/)?.[1] ?? ""), d, t };
}

// Crans du paramètre : le doubler ou le diviser par 2 autour du départ, sinon 5 valeurs régulières.
function crans(g, plage) {
  const [, a, b, def, , mode] = g.p ?? [0, g.x[1], g.x[2], g.en, 0, g.x[4]], log = mode === "log";
  const pos = v => mode === "entier" ? v : 100 * (log ? Math.log(v / a) / Math.log(b / a) : (v - a) / (b - a));
  if (mode === "entier") return { vs: Array.from({ length: b - a + 1 }, (_, i) => a + i), def, pos };
  const vs = !plage && def > 0 && a >= 0 ? [-3, -2, -1, 0, 1, 2, 3].map(k => def * 2 ** k).filter(v => v >= a * .999 && v <= b * 1.001) : [];
  if (vs.length >= 3) return { vs, def, pos };
  return { vs: [...new Set([0, .25, .5, .75, 1].map(u => log ? a * (b / a) ** u : a + (b - a) * u).filter(v => Math.abs(pos(v) - pos(def)) > 8).concat(def))].sort((x, y) => x - y), def, pos };
}

function graphe(g, seuil) {
  if (!g.p && g.en === undefined) return null;
  let { vs, def, pos } = crans(g);
  const essai = dessiner(g, vs, def, pos);
  if (vs.length > 3 && g.p && g.en !== undefined && new Set(essai.v.map(x => x[1])).size < 3) { ({ vs, def, pos } = crans(g, true)); return dessiner(g, vs, def, pos); }   // doubler ne montre rien : 5 valeurs sur toute la plage
  const i = essai.i, n = JSON.stringify(essai).length > seuil ? 1 : 2;
  return dessiner(g, vs.slice(Math.max(0, Math.min(i - n, vs.length - 1 - 2 * n)), Math.max(i + n, 2 * n) + 1), def, pos);
}
function dessiner(g, vs, def, pos) {
  const regl = ctx.WIDGET_SLIDERS.graphe(g), v = [];
  let fond;
  for (const val of vs) {
    const svg = ctx.WIDGETS.graphe({ ...g, t: pos(val) });
    const [, interieur] = svg.match(/<svg x=[^>]*>([\s\S]*?)<\/svg>/), trace = [...interieur.matchAll(/ d="([^"]*)"[^>]*var\(--gold\)/g)][0][1];
    const reste = reduire(svg.replace(/<svg x=[\s\S]*?<\/svg>/, "").replace(/<circle[^>]*>/, "")), point = svg.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)"/);
    const lu = reste.t.find(x => x[4] === "p")?.[5] ?? "";
    const court = t => t.filter(x => x[4] !== "p").map(([x, y, a, taille, c, texte]) => taille === 11 ? [Math.round(x), Math.round(y), a, texte] : [x, y, a, taille, c, texte]);
    v.push([regl.f(pos(val)), lu, ecrire(alleger(lire(trace), 27, 159)), point ? [r1(+point[1]), r1(+point[2])] : null]);
    if (val === def) fond = { h: 194, a: reste.a, d: reste.d, t: court(reste.t) };
  }
  if (!g.p) v.forEach((x, i) => { if (i) x[2] = 0; });   // une seule courbe : seul le point bouge
  return { ...fond, n: regl.label, i: vs.indexOf(def), v };
}

const traits = [], cartes = {}, rang = t => { const k = JSON.stringify(t); let i = traits.indexOf(k); if (i < 0) i = traits.push(k) - 1; return i; };
const entree = JSON.parse(readFileSync(0, "utf8"));
for (const { id, schema } of entree) {
  if (schema) {
    const html = ctx.schemaHTML(schema); if (!html) throw Error(`${id} : schéma inconnu ${schema[0]}`);
    const { d, t } = reduire(html); cartes[id] = [+html.match(/viewBox="0 0 320 (\d+)"/)[1], d.map(rang), t.map(([x, y, ...r]) => [Math.round(x), Math.round(y), ...r])];
  }
}
let graphes;
for (const seuil of [1500, 1100, 900, 0]) {   // moins de crans si besoin : tous les graphes tiennent dans le stockage du widget (64 Ko)
  graphes = {};
  for (const { id, graphe: g } of entree) { const x = g && graphe(g, seuil); if (x) graphes[id] = x; }
  if (Buffer.byteLength(JSON.stringify(graphes)) < 57000) break;
}
process.stdout.write(JSON.stringify({ schemas: { traits: traits.map(t => JSON.parse(t)), cartes }, graphes }));
