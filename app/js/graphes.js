/* ForgeDeck — graphe à réglette (verso des cartes).
   Un seul modèle, appelé en une ligne par une carte (voir docs/format-carte.md) :
     graphe: {y: "20*log10(m*f) - 47", x: [f, 100, 5000, "fréquence (Hz)", log], p: [m, 5, 80, 20, "masse (kg/m²)"], axe: "R (dB)"}
   Avec p : la réglette change la courbe ; la courbe de départ reste en pointillé.
   Sans p : la réglette déplace un point sur la courbe et lit sa valeur.
   tools/build.py contrôle la formule et la traduit en JavaScript (champ « js »). */
(() => {
  const X1 = 46, X2 = 300, Y1 = 28, Y2 = 158, W = X2 - X1, H = Y2 - Y1, N = 240;
  const J1 = x => { let s = 0; for (let i = 0; i < 64; i++) { const t = Math.PI * (i + .5) / 64; s += Math.cos(t - x * Math.sin(t)); } return s / 64; };
  const cache = {};
  const fonction = (js, noms) => cache[js + noms] ||= new Function("J1", ...noms,
    `const {sqrt,log10,log2,sin,cos,tan,asin,exp,abs,min,max,pow,PI:pi} = Math, ln = Math.log; return ${js};`).bind(null, J1);
  const EXP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const nb = v => {   // 3 chiffres significatifs, notation française
    if (!Number.isFinite(v)) return "—";
    const a = Math.abs(v);
    if (a && (a >= 1e5 || a < 1e-3)) {
      const e = Math.floor(Math.log10(a) + 1e-9), m = +(v / 10 ** e).toPrecision(2);
      return `${m === 1 ? "" : `${String(m).replace(".", ",")}·`}10${e < 0 ? "⁻" : ""}${[...String(Math.abs(e))].map(c => EXP[c]).join("")}`;
    }
    return String(+v.toPrecision(3)).replace("-", "−").replace(".", ",");
  };
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const echelle = (a, b, log) => log ? [v => Math.log10(v / a) / Math.log10(b / a), u => a * (b / a) ** u] : [v => (v - a) / (b - a), u => a + (b - a) * u];
  const graduations = (a, b, log) => {
    const out = [];
    if (log) {
      const dec = Math.log10(b / a), pas = Math.ceil(dec / 5), m = dec < 1.3 ? [1, 2, 5] : dec < 2.2 ? [1, 3] : [1];
      for (let e = Math.floor(Math.log10(a)); e <= Math.log10(b) + 1e-9; e++) if (e % pas === 0) for (const k of m) out.push(k * 10 ** e);
    } else {
      const brut = (b - a) / 4, p10 = 10 ** Math.floor(Math.log10(brut)), pas = [1, 2, 2.5, 5, 10].find(k => k * p10 >= brut * .8) * p10;
      for (let v = Math.ceil(a / pas - 1e-9) * pas; v <= b + pas * 1e-6; v += pas) out.push(Math.abs(v) < pas * 1e-6 ? 0 : v);
    }
    return out.filter(v => v >= a * (1 - 1e-9 * Math.sign(a)) - 1e-12 && v <= b * (1 + 1e-9 * Math.sign(b)) + 1e-12);
  };

  // Réglette : position t. Entier : t est la valeur. Sinon t va de 0 à 100 (échelle log possible).
  const reglette = g => {
    const [, a, b, def, label, mode] = g.p || [g.x[0], g.x[1], g.x[2], g.en, g.x[3], g.x[4]];
    if (mode === "entier") return { k: "t", label, min: a, max: b, step: 1, v: def, f: nb, val: t => t, def };
    const [pos, val] = echelle(a, b, mode === "log"), t0 = 100 * pos(def), exact = t => Math.abs(t - t0) <= .501 ? def : val(t / 100);
    return { k: "t", label, min: 0, max: 100, step: 1, v: t0.toFixed(0), f: t => nb(exact(t)), val: exact, def };
  };

  window.WIDGETS.graphe = g => {
    const [nx, a, b, lx, logx] = g.x, r = reglette(g), v = r.val(g.t ?? +r.v), noms = g.p ? [nx, g.p[0]] : [nx];
    const f = fonction(g.js, noms), [px, vx] = echelle(a, b, logx === "log"), logy = g.axe.includes("log");
    const xs = Array.from({ length: N + 1 }, (_, i) => vx(i / N));
    let [ya, yb] = g.axe.slice(1).filter(k => typeof k === "number");
    if (ya === undefined) {   // axe commun à toute la réglette : l'effet du paramètre se voit
      const ys = (g.p ? [g.p[1], g.p[3], g.p[2]] : [0]).flatMap(p => xs.map(x => f(x, p))).filter(y => Number.isFinite(y) && (!logy || y > 0));
      ya = Math.min(...ys); yb = Math.max(...ys);
      if (!logy) { if (ya > 0 && ya < .4 * yb) ya = 0; if (yb < 0 && yb > .4 * ya) yb = 0; const m = .06 * (yb - ya || 1); if (ya) ya -= m; if (yb) yb += m; }
      else { ya /= 1.15; yb *= 1.15; }
    }
    const [py] = echelle(ya, yb, logy), X = x => X1 + W * px(x), Y = y => Y2 - H * py(y);
    const courbe = p => {
      let d = "", leve = true;
      const ys = xs.map(x => f(x, p));
      ys.forEach((y, i) => { if (!Number.isFinite(y)) ys[i] = (ys[i - 1] + ys[i + 1]) / 2; });   // point isolé non défini (0/0)
      for (const [i, x] of xs.entries()) {
        const y = ys[i], h = Number.isFinite(y) ? (logy && y <= 0 ? Y2 + 50 : Math.max(-400, Math.min(600, Y(y)))) : NaN;
        if (Number.isNaN(h)) { leve = true; continue; }
        d += `${leve ? "M" : "L"}${X(x).toFixed(1)} ${h.toFixed(1)}`; leve = false;
      }
      return d;
    };
    const gx = graduations(a, b, logx === "log"), gy = graduations(ya, yb, logy);
    const en = g.p ? g.en : v, ye = en === undefined ? NaN : f(en, v), dedans = Number.isFinite(ye) && Y(ye) >= Y1 - 1 && Y(ye) <= Y2 + 1;
    const xt = gx.map(x => `<text x="${X(x).toFixed(1)}" y="${Y2 + 15}" text-anchor="middle" class="t">${nb(x)}</text>`).join("");
    const yt = gy.map(y => `<text x="${X1 - 5}" y="${(Y(y) + 4).toFixed(1)}" text-anchor="end" class="t">${nb(y)}</text>`).join("");
    const grille = gx.map(x => `M${X(x).toFixed(1)} ${Y1}V${Y2}`).join("") + gy.map(y => `M${X1} ${Y(y).toFixed(1)}H${X2}`).join("");
    return `<svg class="graphe" viewBox="0 0 320 194" role="img" aria-label="${esc(`${g.axe[0]} en fonction de : ${lx}.${g.p ? ` La réglette change : ${r.label}.` : ""}`)}">
<path d="${grille}" stroke="var(--line)" fill="none"/><path d="M${X1} ${Y1}V${Y2}H${X2}" stroke="var(--line-2)" stroke-width="1.5" fill="none"/>
<svg x="${X1}" y="${Y1 - 2}" width="${W + 1}" height="${H + 4}" viewBox="${X1} ${Y1 - 2} ${W + 1} ${H + 4}">
${g.p && v !== r.def ? `<path d="${courbe(r.def)}" fill="none" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/>` : ""}
<path d="${courbe(v)}" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linejoin="round"/></svg>
${dedans ? `<circle cx="${X(en).toFixed(1)}" cy="${Y(ye).toFixed(1)}" r="5" fill="var(--pink)"/>` : ""}
${en === undefined ? "" : `<text x="308" y="16" text-anchor="end" class="v">${g.p ? `à ${nb(en)} : ` : ""}${nb(ye)}</text>`}
<text x="6" y="16">${esc(g.axe[0])}</text><text x="${(X1 + X2) / 2}" y="${Y2 + 31}" text-anchor="middle">${esc(lx)}</text>${xt}${yt}</svg>`;
  };
  window.WIDGET_SLIDERS.graphe = reglette;   // widgets.js : une réglette calculée à partir des paramètres
})();
