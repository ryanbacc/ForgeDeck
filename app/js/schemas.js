/* ForgeDeck — schémas de situation (recto des cartes).
   Dessins fixes et réutilisables. Une carte en appelle un en une ligne, avec ses légendes :
     schema: [paroi, bruit, plaque, air, plaque, calme]
   Le premier mot est le nom du schéma, la suite est la liste de ses légendes, dans l'ordre.
   Une légende vide ("") n'est pas dessinée. Le schéma montre la situation, jamais la réponse.
   Nouveau schéma : l'ajouter ici, dans SCHEMAS de tools/build.py et dans docs/format-carte.md. */
(() => {
  const C = { txt: "var(--text-2)", trait: "var(--label)", onde: "var(--blue)", objet: "var(--dom-vibrations)",
              cote: "var(--gold)", mesure: "var(--mint)", fixe: "var(--line-2)" };
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  // --- briques de dessin
  const T = (x, y, s, { a = "middle", c = C.txt } = {}) => s
    ? `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}">${esc(s)}</text>` : "";
  const P = (d, c = C.trait, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2" ${extra}/>`;
  const R = (x, y, w, h, c = C.objet, o = .25) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="2"/>`;
  const F = (x1, y1, x2, y2, c = C.onde, extra = "") => {   // flèche
    const t = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 8 * Math.cos(t + d)).toFixed(1)} ${(y2 - 8 * Math.sin(t + d)).toFixed(1)}`;
    return P(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2} ${y2}`, c, extra) + P(`M${p(.5)}L${x2} ${y2}L${p(-.5)}`, c);
  };
  const cote = (x1, x2, y, s, dy = 17) => s   // cote horizontale et sa légende
    ? P(`M${x1} ${y}H${x2}M${x1} ${y - 5}v10M${x2} ${y - 5}v10`, C.cote, 'stroke-width="1.5"') + T((x1 + x2) / 2, y + dy, s, { c: C.cote }) : "";
  const hach = (x, y, w, h) => {   // bâti, sol, mur rigide
    let d = "";
    for (let i = 0; i < w + h; i += 9) {
      const x1 = Math.max(0, i - h), x2 = Math.min(w, i);
      d += `M${x + x1} ${y + i - x1}L${x + x2} ${y + i - x2}`;
    }
    return P(d, C.fixe, 'stroke-width="1.5"');
  };
  const sol = (x, y, w) => hach(x, y, w, 10) + P(`M${x} ${y}h${w}`);
  const ondes = (x, y, rs, sens = 1) => rs.map(r =>   // fronts d'onde, vers la droite (1) ou la gauche (-1)
    P(`M${x + sens * r * .77} ${y - r * .64}A${r} ${r} 0 0 ${sens > 0 ? 1 : 0} ${x + sens * r * .77} ${y + r * .64}`, C.onde)).join("");
  const eau = d => `<path d="${d}" fill="${C.onde}" fill-opacity=".16"/>`;

  const teinte = (milieu, d) => /\beau\b/.test(milieu) ? eau(d) : "";   // seule l'eau est teintée

  // --- formes des signaux : u va de 0 à 1 sur la largeur, i est le pixel (bruit reproductible)
  const alea = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return 2 * (v - Math.floor(v)) - 1; };
  const demi = (u, a, b) => u > a && u < b ? Math.sin(Math.PI * (u - a) / (b - a)) : 0;
  const pic = (u, f, z) => 1 / Math.sqrt((1 - (u / f) ** 2) ** 2 + (2 * z * u / f) ** 2);
  const TEMPS = {
    sinus: u => .8 * Math.sin(8 * Math.PI * u), carre: u => u > .995 ? 0 : u * 4 % 1 < .5 ? .8 : -.8,
    bruit: (u, i) => .3 * alea(i), "bruit-fort": (u, i) => .95 * alea(i),
    amorti: u => Math.exp(-5 * u) * Math.sin(20 * Math.PI * u), tronque: u => Math.exp(-u) * Math.sin(20 * Math.PI * u),
    battement: u => Math.cos(3 * Math.PI * u) * Math.sin(40 * Math.PI * u), echelon: u => u > .25 ? .8 : 0,
    choc: u => u < .2 ? 0 : Math.exp(-14 * (u - .2)) * Math.cos(40 * Math.PI * (u - .2)),
    "demi-sinus": u => demi(u, .2, .7), "demi-sinus-court": u => demi(u, .2, .45), "impulsion-tard": u => demi(u, .5, .75),
  };
  const FREQ = {
    "spectre-raies": u => [.2, .4, .6, .8].reduce((s, f, n) => s + Math.exp(-(((u - f) / .008) ** 2)) / (n + 1), 0),
    "spectre-blanc": (u, i) => .6 + .05 * alea(i), "spectre-pic": u => pic(u, .45, .08) / 6.3,
  };

  // --- schémas : (légendes) -> [hauteur, description, dessin]
  const S = window.SCHEMAS = {
    // Onde qui arrive sur la frontière de deux milieux : haut, bas, angle (vide = normale), « bas » si l'onde vient du bas.
    interface: ([haut, bas, angle, sens]) => {
      const t = (parseFloat(angle) || 0) * Math.PI / 180, L = Math.min(62 / Math.cos(t), 140), s = sens === "bas" ? -1 : 1;
      const p = r => `${(160 - r * Math.sin(t)).toFixed(1)} ${(75 - s * r * Math.cos(t)).toFixed(1)}`, [x, y] = p(L).split(" ").map(Number);
      return [150, `Onde qui arrive du milieu « ${s > 0 ? haut : bas} » sur le milieu « ${s > 0 ? bas : haut} »${angle ? `, à ${angle} de la verticale` : ""}`,
        teinte(haut, "M0 0H320V75H0z") + teinte(bas, "M0 75H320V150H0z") + P("M0 75H320")
        + (t ? P("M160 12V138", C.fixe, 'stroke-dasharray="4 4"') + P(`M160 ${75 - s * 34}A34 34 0 0 ${s > 0 ? 0 : 1} ${p(34)}`, C.cote) : "")
        + F(x, y, 160, 75 - 2 * s) + T(147, s > 0 ? 32 : 126, angle, { c: C.cote })
        + T(182, 64, "?", { c: C.cote }) + T(182, 97, "?", { c: C.cote }) + T(308, 26, haut, { a: "end" }) + T(308, 138, bas, { a: "end" })];
    },
    // Paroi entre deux côtés. 3 légendes : côté, plaque, côté. 5 légendes : côté, plaque, lame, plaque, côté.
    paroi: l => {
      const dbl = l.length > 3, x = dbl ? [120, 188] : [154];
      return [150, `Son qui arrive sur une paroi : ${l.filter(Boolean).join(", ")}`,
        x.map(v => R(v, 12, 12, 108)).join("") + ondes(6, 74, [26, 42, 56]) + F(78, 72, 112, 72)
        + F(x.at(-1) + 22, 72, x.at(-1) + 56, 72, C.onde, 'stroke-dasharray="4 4"')
        + T(46, 24, l[0]) + T(274, 24, l.at(-1)) + (dbl ? T(160, 76, l[2]) + T(126, 140, l[1]) + T(194, 140, l[3]) : T(160, 140, l[1]))];
    },
    // Traitement devant un mur rigide : matériau, épaisseur. Avec une 3e légende (lame d'air) : panneau percé.
    absorbant: ([mat, ep, lame]) => {
      const x = lame ? 190 : 200, w = lame ? 12 : 70;
      let corps = "";
      if (lame) for (let i = 0; i < 5; i++) corps += R(x, 26 + i * 18.5, w, 13, C.objet, .5);
      else {
        corps = R(x, 26, w, 88, C.objet, .15);
        for (let i = 0; i < 28; i++) corps += `<circle cx="${x + 8 + (i % 4) * 18}" cy="${36 + Math.floor(i / 4) * 11 + (i % 2) * 5}" r="2.2" fill="${C.objet}"/>`;
      }
      return [150, `${mat} ${lame ? `devant un mur rigide, avec ${lame}` : "contre un mur rigide"}${ep ? `, épaisseur ${ep}` : ""}`,
        corps + hach(270, 26, 20, 88) + P("M270 26V114") + ondes(-20, 70, [44, 62, 80]) + F(74, 70, x - 14, 70)
        + T(lame ? x : x + w / 2, 17, mat) + T(302, 17, "mur") + (lame ? cote(x + w, 270, 126, lame) : cote(x, x + w, 126, ep))];
    },
    // Petite source et point d'écoute : source, point, distance.
    source: ([src, pt, d]) => [145, `Source « ${src} » et point « ${pt} »${d ? `, distance ${d}` : ""}`,
      `<circle cx="50" cy="72" r="10" fill="${C.objet}"/>` + ondes(50, 72, [24, 40, 54])
      + `<circle cx="250" cy="72" r="6" fill="${C.mesure}"/>` + T(10, 20, src, { a: "start" }) + T(250, 54, pt) + cote(50, 250, 116, d)],
    // Surface de mesure autour d'une machine : machine, source extérieure, sol (vide = surface fermée en l'air).
    surface: ([mach, ext, bas]) => {
      const cx = ext ? 115 : 160, cy = bas ? 122 : 75, r = bas ? 92 : 64, k = bas ? [-165, -130, -90, -50, -15] : [0, 45, 90, 135, 180, 225, 270, 315];
      const rx = bas ? r : 88, pt = (a, q) => [cx + rx * q * Math.cos(a * Math.PI / 180), cy + r * q * Math.sin(a * Math.PI / 180)];
      const mic = k.map(a => { const [x, y] = pt(a, 1); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${C.mesure}"/>`; }).join("");
      return [150, `Surface de mesure autour de « ${mach} »${bas ? `, posée sur « ${bas} »` : ""}${ext ? `, et « ${ext} » à l'extérieur` : ""}`,
        (bas ? P(`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`, C.mesure, 'stroke-dasharray="5 4"') + sol(20, cy, 280) + T(300, 145, bas, { a: "end" })
             : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${r}" fill="none" stroke="${C.mesure}" stroke-width="2" stroke-dasharray="5 4"/>`)
        + mic + R(cx - 36, cy - (bas ? 40 : 20), 72, 40) + T(cx, cy - (bas ? 15 : -5), mach)
        + (ext ? `<circle cx="280" cy="75" r="11" fill="${C.objet}"/>` + ondes(280, 75, [22, 36, 50], -1) + T(312, 128, ext, { a: "end" }) : "")];
    },
    // Conduit : entrée, chambre large (vide = conduit droit), sortie.
    conduit: ([e, ch, s]) => [130, `Conduit : ${[e, ch, s].filter(Boolean).join(", puis ")}`,
      P(ch ? "M8 50H100V14H220V50H312M8 84H100V120H220V84H312" : "M8 50H312M8 84H312", C.objet) + F(20, 67, 84, 67) + F(236, 67, 300, 67, C.onde, 'stroke-dasharray="4 4"')
      + T(50, 40, e) + T(160, 72, ch) + T(270, 40, s)],
    // Masses et ressorts, de haut en bas : masse, liaison, (masse, liaison,) sol.
    // « ↕ » devant une masse ou le sol : c'est lui qu'on excite. Liaison « k, c » : ressort et amortisseur.
    "masse-ressort": l => {
      let y = 12, out = "";
      const nom = s => s.replace("↕", ""), fl = (x, m) => F(x, m, x, m - 18, C.cote) + F(x, m, x, m + 18, C.cote);
      const ressort = (x, y0) => { let d = `M${x} ${y0}v5`; for (let i = 0; i < 6; i++) d += `L${x + (i % 2 ? 8 : -8)} ${y0 + 8 + i * 4.8}`; return P(d + `L${x} ${y0 + 35}v5`, C.onde); };
      const amorti = (x, y0) => P(`M${x} ${y0}v18M${x - 7} ${y0 + 18}h14M${x - 10} ${y0 + 10}v18h20v-18M${x} ${y0 + 28}v12`);
      for (let i = 0; i < l.length - 1; i += 2) {
        out += R(85, y, 130, 32) + T(150, y + 21, nom(l[i])) + (l[i][0] === "↕" ? fl(66, y + 16) : "")
          + ressort(110, y + 32) + (/,\s*c$/.test(l[i + 1]) ? amorti : ressort)(190, y + 32) + T(226, y + 57, l[i + 1], { a: "start" });
        y += 72;
      }
      const base = l.at(-1);
      return [y + 32, `Masses et ressorts, de haut en bas : ${l.filter(Boolean).map(nom).join(", ")}`,
        out + sol(60, y, 180) + T(150, y + 26, nom(base)) + (base[0] === "↕" ? fl(38, y - 4) : "")];
    },
    // Structure frappée en un point et mesurée en un autre : point frappé, point mesuré, structure.
    mesure: ([a, b, st]) => [125, `Structure${st ? ` « ${st} »` : ""} : ${a}, ${b}`,
      R(24, 84, 272, 28) + T(160, 103, st) + R(68, 34, 24, 16, C.cote, .5) + P("M68 42H30", C.cote, 'stroke-width="4"') + F(80, 52, 80, 80, C.cote)
      + R(231, 68, 18, 14, C.mesure, .5) + P("M240 68C240 40 270 52 292 34", C.mesure) + T(80, 22, a) + T(236, 22, b)],
    // Plaque qui vibre en flexion : milieu au-dessus, milieu au-dessous, longueur d'onde.
    plaque: ([haut, bas, lam]) => {
      let d = "";
      for (let x = 0; x <= 320; x += 5) d += `${x ? "L" : "M"}${x} ${(82 - 9 * Math.cos(2 * Math.PI * (x - 100) / 120)).toFixed(1)}`;
      return [140, `Plaque en flexion entre « ${haut} » et « ${bas} »${lam ? `, longueur d'onde ${lam}` : ""}`,
        teinte(haut, `${d}V0H0z`) + teinte(bas, `${d}V140H0z`) + `<path d="${d}" fill="none" stroke="${C.objet}" stroke-width="5"/>`
        + cote(100, 220, 54, lam, -10) + T(12, 24, haut, { a: "start" }) + T(12, 126, bas, { a: "start" })];
    },
    // Écoulement turbulent le long d'une paroi : écoulement, taille des tourbillons, paroi.
    ecoulement: ([ec, taille, par]) => [145, `Écoulement « ${ec} » le long de « ${par} », avec des tourbillons`,
      F(12, 34, 84, 34) + F(12, 56, 74, 56) + F(12, 78, 60, 78) + F(12, 100, 40, 100)
      + [130, 200, 270].map(x => P(`M${x + 20} 88A20 20 0 1 1 ${x} 68`, C.onde) + F(x - 1, 68, x + 7, 69) + P(`M${x + 9} 88A9 9 0 1 1 ${x} 79`, C.onde)).join("")
      + cote(180, 220, 52, taille, -10) + T(12, 18, ec, { a: "start" }) + R(0, 112, 320, 9) + T(160, 139, par)],
    // Coque cylindrique raidie, vue de côté : raidisseur, espacement.
    coque: ([cp, esp]) => [150, `Coque cylindrique avec « ${cp} » régulièrement espacés`,
      `<path d="M44 36H276A14 34 0 0 1 276 104H44A14 34 0 0 1 44 36" fill="${C.objet}" fill-opacity=".18" stroke="${C.objet}" stroke-width="2"/>`
      + P("M44 36A14 34 0 0 1 44 104", C.objet) + [96, 148, 200, 252].map(x => P(`M${x} 36A14 34 0 0 1 ${x} 104`, C.trait, 'style="stroke-width:4"')).join("")
      + P("M96 22V34", C.trait, 'stroke-width="1.5"') + T(96, 17, cp) + cote(148, 200, 118, esp)],
    // Arbre sur deux paliers : palier, rotor central, palier, disque en porte-à-faux.
    rotor: ([p1, corps, p2, dis]) => {
      const x2 = dis ? 190 : 262, pal = (x, s) => P(`M${x} 81l-13 22h26z`) + sol(x - 20, 103, 40) + T(x, 131, s);
      return [138, `Arbre tournant sur deux paliers${corps ? `, avec « ${corps} »` : ""}${dis ? `, et « ${dis} » en porte-à-faux` : ""}`,
        P("M22 75H302", C.trait, 'style="stroke-width:6"') + pal(58, p1) + pal(x2, p2)
        + (corps ? `<rect x="88" y="50" width="${x2 - 118}" height="50" rx="3" fill="var(--surface-3)"/>` + R(88, 50, x2 - 118, 50) + T((88 + x2 - 30) / 2, 80, corps) : "")
        + (dis ? `<rect x="264" y="32" width="16" height="86" rx="3" fill="var(--surface-3)"/>` + R(264, 32, 16, 86) + T(272, 22, dis) : "")
        + P("M20 58A9 20 0 1 1 20 92", C.cote) + F(23, 91, 17, 92, C.cote)];
    },
    // Un ou deux signaux : forme, légende, (forme, légende). Formes : clés de TEMPS et de FREQ.
    signal: l => {
      const deux = l.length > 2, w = deux ? 136 : 288;
      const un = (x0, f, s) => {
        const [g, axe] = TEMPS[f] ? [TEMPS[f], "t"] : [FREQ[f], "f"], bas = axe === "f" ? 104 : 66;
        let d = "";
        for (let i = 0; i <= w; i++) d += `${i ? "L" : "M"}${x0 + i} ${(bas - (axe === "f" ? 72 : 36) * g(i / w, i)).toFixed(1)}`;
        return F(x0, bas, x0 + w + 6, bas, C.fixe) + P(`M${x0} 24V108`, C.fixe) + P(d, C.onde) + T(x0 + w + 4, axe === "f" ? 120 : 112, axe, { a: "end" }) + T(x0 + w / 2, 134, s);
      };
      return [142, `Signal : ${l.filter((_, i) => i % 2).join(", puis ")}`, un(12, l[0], l[1]) + (deux ? un(170, l[2], l[3]) : "")];
    },
    // Chaîne de blocs : entrée, système, sortie. La sortie peut être « ? ».
    chaine: ([e, s, o]) => [92, `Chaîne : ${e}, puis ${s}, puis ${o}`,
      R(100, 24, 120, 44) + T(160, 51, s) + F(12, 46, 96, 46) + F(224, 46, 308, 46) + T(50, 36, e) + T(266, 36, o)],
    // Poutre ou barre : appuis, charge, légende de la charge, légende de la portée.
    // Appuis : encastre-libre, appuye-appuye, encastre-encastre, libre-libre, quatre-appuis. Charge : force, repartie, traction, compression, aucune.
    poutre: ([app, ch, nom, portee]) => {
      const [g, d] = app === "quatre-appuis" ? ["appuye", "appuye"] : app.split("-"), y = 62, X1 = 40, X2 = 280;
      const ap = (x, c) => c === "appuye" ? P(`M${x} ${y + 14}l-9 16h18z`) + sol(x - 14, y + 30, 28)
        : c === "encastre" ? hach(x === X1 ? X1 - 12 : X2, y - 20, 12, 54) + P(`M${x} ${y - 20}v54`) : "";
      const xf = d === "libre" ? X2 - 4 : 160, ax = (a, b, c, e) => F(a, y + 7, b, y + 7, C.cote) + F(c, y + 7, e, y + 7, C.cote);
      const charge = ch === "force" ? F(xf, 24, xf, y - 3, C.cote) + T(xf - 8, 34, nom, { a: "end" })
        : ch === "repartie" ? P(`M${X1} 34H${X2}`, C.cote) + [0, 1, 2, 3, 4, 5, 6].map(i => F(X1 + i * 40, 34, X1 + i * 40, y - 3, C.cote)).join("") + T(160, 24, nom)
        : ch === "traction" ? (g === "libre" ? ax(X1 - 4, 8, X2 + 4, 312) : F(X2 + 4, y + 7, 314, y + 7, C.cote)) + T(160, 40, nom)
        : ch === "compression" ? (g === "libre" ? ax(8, X1 - 4, 312, X2 + 4) : F(314, y + 7, X2 + 4, y + 7, C.cote)) + T(160, 40, nom) : T(160, 40, nom);
      return [138, `Poutre ${app}, charge ${ch}${nom ? ` : ${nom}` : ""}${portee ? `, portée ${portee}` : ""}`,
        R(X1, y, X2 - X1, 14) + ap(X1, g) + ap(X2, d) + (app === "quatre-appuis" ? ap(120, "appuye") + ap(200, "appuye") : "") + charge + cote(X1, X2, 112, portee)];
    },
    // Une ou deux sections, ou plaque percée : forme, légende, (forme, légende).
    // Formes : plat, chant, demi (chant deux fois moins haut), plein, i, rond, tube, trou (plaque percée tirée).
    section: l => {
      const f = {
        plat: x => R(x - 44, 56, 88, 10), chant: x => R(x - 5, 17, 10, 88), demi: x => R(x - 5, 39, 10, 44), plein: x => R(x - 12, 17, 24, 88),
        i: x => `<path d="M${x - 30} 17h60v12h-24v64h24v12h-60v-12h24v-64h-24z" fill="${C.objet}" fill-opacity=".25" stroke="${C.objet}" stroke-width="2"/>`,
        rond: x => `<circle cx="${x}" cy="61" r="40" fill="${C.objet}" fill-opacity=".25" stroke="${C.objet}" stroke-width="2"/>`,
        tube: x => `<path d="M${x - 42} 61a42 42 0 1 0 84 0a42 42 0 1 0-84 0M${x - 32} 61a32 32 0 1 1 64 0a32 32 0 1 1-64 0" fill="${C.objet}" fill-opacity=".25" stroke="${C.objet}" stroke-width="2"/>`,
        trou: x => R(x - 70, 21, 140, 80) + `<circle cx="${x}" cy="61" r="10" fill="var(--surface-3)" stroke="${C.objet}" stroke-width="2"/>`
          + [36, 61, 86].map(y => F(x - 76, y, x - 106, y, C.cote) + F(x + 76, y, x + 106, y, C.cote)).join(""),
      };
      const un = (x, k, s) => f[k](x) + T(x, 130, s);
      return [140, `Section : ${l.filter((_, i) => i % 2).join(", puis ")}`, l.length > 2 ? un(85, l[0], l[1]) + un(235, l[2], l[3]) : un(160, l[0], l[1])];
    },
    // Mer vue en coupe : source, récepteur ou cible, fond (vide = eau profonde).
    mer: ([src, rec, fond]) => {
      let d = "M0 30";
      for (let x = 0; x < 320; x += 20) d += `q5 -5 10 0t10 0`;
      return [150, `Mer en coupe : ${[src, rec, fond].filter(Boolean).join(", ")}`,
        eau(`${d}V${fond ? 122 : 150}H0z`) + P(d, C.onde) + (fond ? sol(0, 122, 320) + T(160, 145, fond) : "")
        + `<circle cx="46" cy="58" r="7" fill="${C.objet}"/>` + ondes(46, 58, [16, 28, 40]) + `<circle cx="264" cy="84" r="6" fill="${C.mesure}"/>`
        + T(12, 100, src, { a: "start" }) + T(264, 72, rec)];
    },
    // Hélice derrière une coque : coque, hélice, ce qui arrive sur l'hélice (sillage).
    helice: ([cq, hel, sil]) => [145, `Hélice « ${hel} » derrière « ${cq} »${sil ? `, dans ${sil}` : ""}`,
      `<path d="M0 26H110Q180 30 214 66V80Q180 116 110 120H0" fill="${C.objet}" fill-opacity=".18" stroke="${C.objet}" stroke-width="2"/>` + T(70, 78, cq)
      + P("M214 73H258", C.trait, 'style="stroke-width:5"')
      + `<path d="M252 68C240 46 246 28 254 24C262 34 262 54 258 68zM252 78C240 100 246 118 254 122C262 112 262 92 258 78z" fill="${C.mesure}" fill-opacity=".35" stroke="${C.mesure}" stroke-width="2"/>` + R(248, 66, 14, 14, C.mesure, .6)
      + F(168, 24, 236, 40) + F(168, 122, 236, 106) + T(270, 78, hel, { a: "start" }) + T(170, 16, sil)],
  };

  window.schemaHTML = ([nom, ...l]) => {
    if (!S[nom]) return "";
    const [h, desc, dessin] = S[nom](l);
    return `<div class="figure schema"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${esc(desc)}">${dessin}</svg></div>`;
  };
})();
