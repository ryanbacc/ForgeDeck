/* ForgeDeck — widgets (figures des cartes).
   Chaque widget est une fonction (params) -> chaîne SVG.
   Une carte appelle un widget par son nom : widget: masse-ressort, widget_params: {...}. */
const WIDGETS = window.WIDGETS = {
  piston: () => `
<svg viewBox="0 0 320 140" role="img" aria-label="Piston de rayon a monté dans un baffle infini, qui rayonne dans l'eau">
<rect x="40" y="10" width="10" height="120" fill="#5D60A8"/>
<rect x="50" y="48" width="12" height="44" rx="2" fill="#FFD166"/>
<path d="M70 70h18" stroke="#FFD166" stroke-width="2.5"/><path d="M84 65l6 5-6 5" fill="none" stroke="#FFD166" stroke-width="2.5"/>
<g fill="none" stroke="#7FB7FF" stroke-width="2.5" stroke-linecap="round">
<path d="M100 40a40 40 0 0 1 0 60"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></path>
<path d="M130 26a64 64 0 0 1 0 88"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" begin=".2s" repeatCount="indefinite"/></path>
<path d="M162 14a86 86 0 0 1 0 112"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" begin=".4s" repeatCount="indefinite"/></path>
<path d="M196 10a100 100 0 0 1 0 120"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" begin=".6s" repeatCount="indefinite"/></path>
</g>
<path d="M30 48v44M26 48h8M26 92h8" stroke="#C9C7F0" stroke-width="1.5"/>
<text x="12" y="74" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="16">2a</text>
<text x="230" y="40" fill="#C9C7F0" font-family="Inter" font-size="12">eau</text>
<text x="230" y="58" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="14">c = 1500 m/s</text>
<text x="230" y="112" fill="#C9C7F0" font-family="Inter" font-size="12">baffle infini</text>
</svg>`,

  "masse-ressort": () => {
    // Ressort et amortisseur en parallèle, fixés au bâti et à la masse.
    // Le ressort s'étire (points animés), la tige de l'amortisseur coulisse dans le cylindre fixe.
    const X_K = 135, X_C = 190, TOP = 16, Y0 = 86, A = 12, T = "1.2s";
    const zig = bot => {
      const n = 10, pts = [`${X_K},${TOP}`, `${X_K},${TOP + 6}`];
      for (let i = 1; i < n; i++) pts.push(`${X_K + (i % 2 ? 11 : -11)},${TOP + 6 + (bot - 6 - TOP - 6) * i / n}`);
      pts.push(`${X_K},${bot - 6}`, `${X_K},${bot}`);
      return pts.join(" ");
    };
    return `
<svg viewBox="0 0 320 150" role="img" aria-label="Masse m reliée au bâti par un ressort k et un amortisseur c en parallèle, qui oscille">
<rect x="100" y="8" width="120" height="8" fill="#5D60A8"/>
<polyline fill="none" stroke="#7FB7FF" stroke-width="2.5" stroke-linejoin="round" points="${zig(Y0)}">
<animate attributeName="points" values="${zig(Y0)};${zig(Y0 + A)};${zig(Y0)}" dur="${T}" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>
</polyline>
<path d="M${X_C} ${TOP}V30M${X_C - 12} 70V30H${X_C + 12}V70" stroke="#C9C7F0" stroke-width="2" fill="none"/>
<g>
<animateTransform attributeName="transform" type="translate" values="0 0;0 ${A};0 0" dur="${T}" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>
<path d="M${X_C - 9} 50H${X_C + 9}M${X_C} 50V${Y0}" stroke="#C9C7F0" stroke-width="2.5" fill="none"/>
<rect x="112" y="${Y0}" width="96" height="40" rx="6" fill="#FFB86B"/>
<text x="160" y="${Y0 + 27}" fill="#0F1030" font-family="STIX Two Text" font-style="italic" font-size="18" text-anchor="middle">m</text>
</g>
<text x="${X_K - 30}" y="54" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="16">k</text>
<text x="${X_C + 20}" y="54" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="16">c</text>
</svg>`;
  },

  rayonnement: () => `
<svg viewBox="0 0 340 190" role="img" aria-label="Résistance et réactance de rayonnement normalisées en fonction de ka, de 0 à 6. La résistance croît en ka au carré puis tend vers 1 ; la réactance culmine vers ka égal 1,3 puis décroît.">
<g transform="translate(32,8)">
<rect x="0" y="0" width="50" height="150" fill="#2B2D6E"/>
<text x="25" y="14" fill="#C9C7F0" font-family="Inter" font-size="10" text-anchor="middle">ka &lt; 1</text>
<path d="M0 150H300M0 0V150" stroke="#5D60A8" stroke-width="1"/>
<path d="M0 25H300" stroke="#3D3F8F" stroke-width="1" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="#FFD166" stroke-width="2.5" points="${curve(ka => 1 - besselJ1(2 * ka) / ka, 0.01, 6, v => 150 - 125 * v)}"/>
<polyline fill="none" stroke="#7FB7FF" stroke-width="2.5" stroke-dasharray="6 4" points="${curve(ka => struveH1(2 * ka) / ka, 0.01, 6, v => 150 - 125 * v)}"/>
<circle cx="${(0.21 / 6 * 300).toFixed(1)}" cy="${(150 - 125 * (1 - besselJ1(0.42) / 0.21)).toFixed(1)}" r="4" fill="#FF5C8A"/>
<circle cx="${(0.42 / 6 * 300).toFixed(1)}" cy="${(150 - 125 * (1 - besselJ1(0.84) / 0.42)).toFixed(1)}" r="4" fill="#FF5C8A"/>
<g fill="#C9C7F0" font-family="Inter" font-size="10">
<text x="-6" y="154" text-anchor="end">0</text><text x="-6" y="29" text-anchor="end">1</text>
<text x="0" y="166" text-anchor="middle">0</text><text x="100" y="166" text-anchor="middle">2</text>
<text x="200" y="166" text-anchor="middle">4</text><text x="300" y="166" text-anchor="middle">6</text>
</g>
<text x="150" y="180" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="13" text-anchor="middle">ka</text>
<text x="160" y="48" fill="#FFD166" font-family="Inter" font-size="11">R / ρcS</text>
<text x="160" y="124" fill="#7FB7FF" font-family="Inter" font-size="11">X / ρcS</text>
</g>
</svg>`,

  impedance: (p = {}) => {
    // |Z|(f) en échelle log, calculé ici même : exemple du widget « trace-fonction ».
    const { m = 2, k = 8e5, c = 40, f: fq = 150 } = p;
    const f0 = Math.sqrt(k / m) / (2 * Math.PI);
    const Z = f => { const w = 2 * Math.PI * f; return Math.hypot(c, w * m - k / w); };
    const fx = f => 300 * Math.log10(f / 20) / Math.log10(400 / 20);
    const zy = z => 150 - 150 * (Math.log10(z) - 1) / (Math.log10(1e4) - 1);
    const pts = [];
    for (let i = 0; i <= 200; i++) { const f = 20 * Math.pow(20, i / 200); pts.push(`${fx(f).toFixed(1)},${zy(Z(f)).toFixed(1)}`); }
    return `
<svg viewBox="0 0 340 198" role="img" aria-label="Module de l'impédance en fonction de la fréquence, de 20 à 400 hertz, échelles logarithmiques. Minimum égal à c à la résonance, vers 100 hertz. Point à 150 hertz.">
<g transform="translate(36,8)">
<path d="M0 150H300M0 0V150" stroke="#5D60A8" stroke-width="1"/>
<path d="M${fx(f0).toFixed(1)} 0V150" stroke="#3D3F8F" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="#FFB86B" stroke-width="2.5" points="${pts.join(" ")}"/>
<circle cx="${fx(fq).toFixed(1)}" cy="${zy(Z(fq)).toFixed(1)}" r="5" fill="#FF5C8A"/>
<g fill="#C9C7F0" font-family="Inter" font-size="10">
<text x="-6" y="154" text-anchor="end">10</text><text x="-6" y="104" text-anchor="end">10²</text>
<text x="-6" y="54" text-anchor="end">10³</text><text x="-6" y="8" text-anchor="end">10⁴</text>
<text x="0" y="166" text-anchor="middle">20</text><text x="${fx(100).toFixed(1)}" y="166" text-anchor="middle">100</text>
<text x="300" y="166" text-anchor="end">400</text>
<text x="${(fx(f0) + 4).toFixed(1)}" y="12" fill="#C9C7F0">f₀</text>
</g>
<text x="150" y="182" fill="#C9C7F0" font-family="Inter" font-size="11" text-anchor="middle">f (Hz)</text>
<text x="${(fx(fq) + 8).toFixed(1)}" y="${(zy(Z(fq)) + 4).toFixed(1)}" fill="#FF5C8A" font-family="Inter" font-size="11">${Math.round(Z(fq))}</text>
</g>
</svg>`;
  },

  // Transmissibilité T(r) en dB, r en échelle log. Paramètres : r (point de fonctionnement), zeta, zeta2 (optionnel).
  transmissibilite: (p = {}) => {
    const { r: r0 = 3, zeta = 0.05, zeta2 = null } = p;
    const T = (r, z) => Math.sqrt((1 + (2 * z * r) ** 2) / ((1 - r * r) ** 2 + (2 * z * r) ** 2));
    const dB = v => 20 * Math.log10(v);
    const fx = r => 150 * (Math.log10(r) + 1);                 // r de 0,1 à 10
    const zy = d => 150 * (30 - Math.max(-40, Math.min(30, d))) / 70;   // de +30 à −40 dB
    const path = z => {
      const pts = [];
      for (let i = 0; i <= 300; i++) { const r = Math.pow(10, -1 + 2 * i / 300); pts.push(`${fx(r).toFixed(1)},${zy(dB(T(r, z))).toFixed(1)}`); }
      return pts.join(" ");
    };
    const pt = (z, col) => `<circle cx="${fx(r0).toFixed(1)}" cy="${zy(dB(T(r0, z))).toFixed(1)}" r="4.5" fill="${col}"/>`;
    const fmt = v => String(v).replace(".", ",");
    const s2 = fx(Math.SQRT2);
    return `
<svg viewBox="0 0 340 200" role="img" aria-label="Transmissibilité en décibels en fonction de r = f/f0, de 0,1 à 10. Résonance à r = 1, transmissibilité égale à 1 à r = racine de 2, isolation au-delà. Point de fonctionnement à r = ${fmt(r0.toFixed(2))}.">
<g transform="translate(38,8)">
<rect x="${s2.toFixed(1)}" y="0" width="${(300 - s2).toFixed(1)}" height="150" fill="#123B3A" opacity=".55"/>
<path d="M0 150H300M0 0V150" stroke="#5D60A8" stroke-width="1"/>
<path d="M0 ${zy(0).toFixed(1)}H300" stroke="#3D3F8F" stroke-dasharray="3 4"/>
<path d="M${s2.toFixed(1)} 0V150" stroke="#3D3F8F" stroke-dasharray="3 4"/>
${zeta2 != null ? `<polyline fill="none" stroke="#7FB7FF" stroke-width="2.5" stroke-dasharray="6 4" points="${path(zeta2)}"/>` : ""}
<polyline fill="none" stroke="#FFD166" stroke-width="2.5" points="${path(zeta)}"/>
${zeta2 != null ? pt(zeta2, "#7FB7FF") : ""}${pt(zeta, "#FF5C8A")}
<g fill="#C9C7F0" font-family="Inter" font-size="10">
<text x="-6" y="${(zy(20) + 4).toFixed(1)}" text-anchor="end">+20</text>
<text x="-6" y="${(zy(0) + 4).toFixed(1)}" text-anchor="end">0</text>
<text x="-6" y="${(zy(-20) + 4).toFixed(1)}" text-anchor="end">−20</text>
<text x="-6" y="${(zy(-40) + 4).toFixed(1)}" text-anchor="end">−40</text>
<text x="0" y="164" text-anchor="middle">0,1</text><text x="150" y="164" text-anchor="middle">1</text><text x="300" y="164" text-anchor="end">10</text>
<text x="${(s2 + 4).toFixed(1)}" y="12">√2</text>
<text x="296" y="${(zy(0) - 6).toFixed(1)}" text-anchor="end" fill="#2EE6A8">isolation</text>
</g>
<text x="150" y="180" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="13" text-anchor="middle">r = f / f₀</text>
<g font-family="Inter" font-size="11">
<text x="8" y="14" fill="#FFD166">ζ = ${fmt(zeta)}</text>
${zeta2 != null ? `<text x="8" y="30" fill="#7FB7FF">ζ = ${fmt(zeta2)}</text>` : ""}
</g>
</g>
</svg>`;
  },
  // Onde plane progressive : particules (déplacement ξ) et courbes p, u (en phase) et ξ (en quadrature).
  "onde-plane": () => {
    const X0 = 10, W = 300, LAM = 150, A = 6, T = "2.4s", N = 16;
    const k = 2 * Math.PI / LAM;
    const cols = [];
    for (let j = 0; j < 30; j++) {
      const x = X0 + 5 + j * 10;
      const vals = [];
      for (let i = 0; i <= N; i++) vals.push(`${(A * Math.sin(2 * Math.PI * i / N - k * (x - X0))).toFixed(2)} 0`);
      let dots = "";
      for (let r = 0; r < 5; r++) dots += `<circle cx="${x}" cy="${22 + r * 12}" r="2.6" fill="#C9C7F0"/>`;
      if (j === 10) dots = dots.replace(/#C9C7F0/g, "#FF5C8A");
      cols.push(`<g><animateTransform attributeName="transform" type="translate" values="${vals.join(";")}" dur="${T}" repeatCount="indefinite"/>${dots}</g>`);
    }
    const wave = (fn, amp, base) => {
      const pts = [];
      for (let x = X0 - LAM; x <= X0 + W + 1; x += 3) pts.push(`${x},${(base - amp * fn(k * (x - X0))).toFixed(1)}`);
      return pts.join(" ");
    };
    const mv = `<animateTransform attributeName="transform" type="translate" from="0 0" to="${LAM} 0" dur="${T}" repeatCount="indefinite"/>`;
    return `
<svg viewBox="0 0 320 178" role="img" aria-label="Onde plane progressive vers la droite. En haut, des particules d'air oscillent autour de leur position et forment des zones serrées (compressions) et lâches. En bas, la courbe de pression et de vitesse particulaire, en phase, et la courbe du déplacement, décalée d'un quart de longueur d'onde.">
<defs><clipPath id="op-clip"><rect x="${X0}" y="88" width="${W}" height="70"/></clipPath></defs>
${cols.join("")}
<path d="M${X0} 123H${X0 + W}" stroke="#3D3F8F" stroke-dasharray="3 4"/>
<g clip-path="url(#op-clip)">
<g>${mv}<polyline fill="none" stroke="#7FB7FF" stroke-width="2" stroke-dasharray="5 4" points="${wave(t => -Math.sin(t), 22, 123)}"/></g>
<g>${mv}<polyline fill="none" stroke="#FFD166" stroke-width="2.5" points="${wave(t => Math.cos(t), 22, 123)}"/></g>
</g>
<g font-family="Inter" font-size="11">
<text x="${X0}" y="172" fill="#FFD166">p et u (en phase)</text>
<text x="${X0 + 128}" y="172" fill="#7FB7FF">ξ (quadrature)</text>
<text x="${X0 + W}" y="172" fill="#C9C7F0" text-anchor="end">propagation →</text>
</g>
</svg>`;
  },

  // Onde stationnaire dans un tuyau. Paramètres : bouts ("ouvert-ouvert" ou "ferme-ouvert"), n (rang du mode).
  "tuyau-modes": (p = {}) => {
    const { bouts = "ouvert-ouvert", n = 1 } = p;
    const X0 = 30, L = 260, N = 16, T = "1.6s", A = 7, BASE = 128, AMP = 26;
    const ferme = bouts === "ferme-ouvert";
    const m = ferme ? 2 * n - 1 : n;
    // pression S(x) et déplacement Ξ(x) : p = −ρc² ∂ξ/∂x
    const S = x => ferme ? Math.cos(m * Math.PI * x / (2 * L)) : Math.sin(m * Math.PI * x / L);
    const Xi = x => ferme ? -Math.sin(m * Math.PI * x / (2 * L)) : Math.cos(m * Math.PI * x / L);
    const cols = [];
    for (let j = 0; j < 26; j++) {
      const x = 5 + j * 10;
      const vals = [];
      for (let i = 0; i <= N; i++) vals.push(`${(A * Xi(x) * Math.cos(2 * Math.PI * i / N)).toFixed(2)} 0`);
      let dots = "";
      for (let r = 0; r < 4; r++) dots += `<circle cx="${X0 + x}" cy="${30 + r * 11}" r="2.4" fill="#C9C7F0"/>`;
      cols.push(`<g><animateTransform attributeName="transform" type="translate" values="${vals.join(";")}" dur="${T}" repeatCount="indefinite"/>${dots}</g>`);
    }
    const curve = a => {
      const pts = [];
      for (let x = 0; x <= L; x += 4) pts.push(`${X0 + x},${(BASE - AMP * a * S(x)).toFixed(1)}`);
      return pts.join(" ");
    };
    const frames = [];
    for (let i = 0; i <= N; i++) frames.push(curve(Math.cos(2 * Math.PI * i / N)));
    const nodes = [];
    for (let x = 0; x <= L; x += 1) if (Math.abs(S(x)) < 0.012) nodes.push(x);
    const nodeMarks = nodes.filter((x, i) => i === 0 || x - nodes[i - 1] > 3)
      .map(x => `<circle cx="${X0 + x}" cy="${BASE}" r="3.5" fill="none" stroke="#FF5C8A" stroke-width="1.8"/>`).join("");
    const label = ferme ? "fermé – ouvert" : "ouvert – ouvert";
    return `
<svg viewBox="0 0 320 180" role="img" aria-label="Mode ${n} d'un tuyau ${label}. En haut, les particules d'air oscillent fort aux ventres de vitesse et restent immobiles aux nœuds. En bas, la pression oscille sur place entre deux enveloppes ; les cercles marquent les nœuds de pression.">
<path d="M${X0} 20H${X0 + L}M${X0} 72H${X0 + L}" stroke="#5D60A8" stroke-width="3"/>
${ferme ? `<rect x="${X0 - 6}" y="18" width="6" height="56" fill="#5D60A8"/>` : ""}
${cols.join("")}
<path d="M${X0} ${BASE}H${X0 + L}" stroke="#3D3F8F" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="#3D3F8F" stroke-width="1.5" stroke-dasharray="4 4" points="${curve(1)}"/>
<polyline fill="none" stroke="#3D3F8F" stroke-width="1.5" stroke-dasharray="4 4" points="${curve(-1)}"/>
<polyline fill="none" stroke="#FFD166" stroke-width="2.5" points="${frames[0]}">
<animate attributeName="points" values="${frames.join(";")}" dur="${T}" repeatCount="indefinite"/>
</polyline>
${nodeMarks}
<g font-family="Inter" font-size="11">
<text x="${X0}" y="174" fill="#FFD166">pression p</text>
<text x="${X0 + L}" y="174" fill="#FF5C8A" text-anchor="end">○ nœud de p</text>
<text x="${X0 + L}" y="12" fill="#C9C7F0" text-anchor="end">${label} · mode ${n}</text>
</g>
</svg>`;
  },

  // Mode de flexion d'une poutre d'Euler-Bernoulli. Paramètres : bouts ("appuye-appuye",
  // "encastre-libre", "encastre-encastre", "libre-libre"), n (rang du mode, 1 à 4).
  "poutre-modes": (p = {}) => {
    const { bouts = "appuye-appuye", n = 1 } = p;
    const X0 = 40, L = 240, Y = 88, AMP = 34, N = 16, T = "1.4s";
    const RAC = {
      "encastre-libre": [1.8751, 4.6941, 7.8548, 10.9955],
      "encastre-encastre": [4.7300, 7.8532, 10.9956, 14.1372],
      "libre-libre": [4.7300, 7.8532, 10.9956, 14.1372],
    };
    const k = Math.min(Math.max(n, 1), 4) - 1;
    const ch = Math.cosh, sh = Math.sinh, co = Math.cos, si = Math.sin;
    let phi, ratio;
    if (bouts === "appuye-appuye") {
      phi = u => si((k + 1) * Math.PI * u);
      ratio = (k + 1) ** 2;
    } else {
      const b = RAC[bouts][k], b1 = RAC[bouts][0];
      ratio = (b / b1) ** 2;
      if (bouts === "libre-libre") {
        const s = (ch(b) - co(b)) / (sh(b) - si(b));
        phi = u => ch(b * u) + co(b * u) - s * (sh(b * u) + si(b * u));
      } else {
        const s = bouts === "encastre-libre" ? (ch(b) + co(b)) / (sh(b) + si(b)) : (ch(b) - co(b)) / (sh(b) - si(b));
        phi = u => ch(b * u) - co(b * u) - s * (sh(b * u) - si(b * u));
      }
    }
    const M = 200, us = [];
    for (let i = 0; i <= M; i++) us.push(i / M);
    const vals = us.map(phi), vmax = Math.max(...vals.map(Math.abs));
    const curve = a => us.map((u, i) => `${(X0 + L * u).toFixed(1)},${(Y - AMP * a * vals[i] / vmax).toFixed(1)}`).join(" ");
    const frames = [];
    for (let i = 0; i <= N; i++) frames.push(curve(Math.cos(2 * Math.PI * i / N)));
    // nœuds : changements de signe à l'intérieur, et appuis
    const nodes = [];
    for (let i = 1; i < M; i++) if (vals[i] === 0 || vals[i] * vals[i + 1] < 0) nodes.push(X0 + L * us[i]);
    const marks = nodes.map(x => `<circle cx="${x.toFixed(1)}" cy="${Y}" r="4" fill="none" stroke="#FF5C8A" stroke-width="1.8"/>`).join("");
    const appui = x => `<path d="M${x} ${Y + 2}l-9 15h18z" fill="#5D60A8"/><path d="M${x - 13} ${Y + 19}h26" stroke="#5D60A8" stroke-width="2"/>`;
    const mur = (x, dir) => {
      let h = `<rect x="${dir < 0 ? x - 6 : x}" y="${Y - 38}" width="6" height="76" fill="#5D60A8"/>`;
      for (let j = 0; j < 7; j++) h += `<path d="M${dir < 0 ? x - 6 : x + 6} ${Y - 34 + j * 11}l${dir < 0 ? -8 : 8} 8" stroke="#5D60A8" stroke-width="1.5"/>`;
      return h;
    };
    const [g, d] = bouts.split("-");
    const bout = (t, x, dir) => t === "appuye" ? appui(x) : t === "encastre" ? mur(x, dir) : "";
    const noms = { "appuye-appuye": "bi-appuyée", "encastre-libre": "console", "encastre-encastre": "bi-encastrée", "libre-libre": "libre – libre" };
    const r = ratio < 10 ? ratio.toFixed(2).replace(".", ",") : ratio.toFixed(1).replace(".", ",");
    return `
<svg viewBox="0 0 320 170" role="img" aria-label="Poutre ${noms[bouts]}, mode de flexion ${n}. La déformée oscille entre deux enveloppes ; les cercles marquent les nœuds, points qui restent immobiles. La fréquence de ce mode vaut ${r} fois celle du mode 1.">
<path d="M${X0} ${Y}H${X0 + L}" stroke="#3D3F8F" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="#3D3F8F" stroke-width="1.5" stroke-dasharray="4 4" points="${curve(1)}"/>
<polyline fill="none" stroke="#3D3F8F" stroke-width="1.5" stroke-dasharray="4 4" points="${curve(-1)}"/>
<polyline fill="none" stroke="#FFD166" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" points="${frames[0]}">
<animate attributeName="points" values="${frames.join(";")}" dur="${T}" repeatCount="indefinite"/>
</polyline>
${bout(g, X0, -1)}${bout(d, X0 + L, 1)}
${marks}
<g font-family="Inter" font-size="11">
<text x="${X0}" y="14" fill="#C9C7F0">${noms[bouts]} · mode ${n}</text>
<text x="${X0 + L}" y="14" fill="#FFD166" text-anchor="end">f${n} / f1 = ${n === 1 ? "1" : r}</text>
<text x="${X0 + L}" y="162" fill="#FF5C8A" text-anchor="end">○ nœud</text>
</g>
</svg>`;
  },

  // Bruit d'écoulement : tourbillons convectés devant un petit et un grand hydrophone. Les jauges sont calculées ici.
  hydrophone: () => {
    const P = 160, T = "3.2s", N = 32, WALL = 92;
    // Motif de tourbillons (+ / −), déterministe, de période P.
    const ed = [];
    for (let i = 0; i < 16; i++) ed.push({ x: i * 10 + 3 * Math.sin(i * 2.3), y: WALL - 10 - 22 * Math.abs(Math.sin(i * 1.7)), r: 5 + 2 * Math.abs(Math.cos(i * 1.3)), s: i % 2 ? -1 : 1 });
    const blobs = off => ed.map(e => `<circle cx="${(e.x + off).toFixed(1)}" cy="${e.y.toFixed(1)}" r="${e.r.toFixed(1)}" fill="${e.s > 0 ? "#FF5C8A" : "#7FB7FF"}" opacity=".55"/>`).join("");
    // Pression pariétale p(x) à l'instant où le motif est décalé de d.
    const pw = (x, d) => ed.reduce((a, e) => {
      let u = ((x - e.x - d) % P + P) % P; if (u > P / 2) u -= P;
      return a + e.s * Math.exp(-(u * u) / 30);
    }, 0);
    const avg = (x0, w, d) => { let s = 0; for (let i = 0; i < 40; i++) s += pw(x0 + w * (i + 0.5) / 40, d); return s / 40; };
    const SM = { x: 70, w: 8 }, LG = { x: 160, w: 120 };
    const gauge = (c, gx) => {
      const v = []; for (let i = 0; i <= N; i++) v.push(avg(c.x, c.w, P * i / N));
      const h = v.map(a => Math.max(1, Math.abs(a) * 34).toFixed(1));
      const y = v.map(a => (a >= 0 ? 150 - Math.max(1, Math.abs(a) * 34) : 150).toFixed(1));
      return `<rect x="${gx}" y="149" width="14" height="2" fill="#FFD166">
<animate attributeName="height" values="${h.join(";")}" dur="${T}" repeatCount="indefinite"/>
<animate attributeName="y" values="${y.join(";")}" dur="${T}" repeatCount="indefinite"/></rect>`;
    };
    return `
<svg viewBox="0 0 320 186" role="img" aria-label="Tourbillons d'une couche limite, de signe positif ou négatif, convectés le long d'une paroi. Un petit hydrophone suit chaque tourbillon et sa jauge oscille fort. Un grand hydrophone couvre de nombreux tourbillons ; les signes opposés s'annulent et sa jauge reste faible.">
<defs><clipPath id="hy-clip"><rect x="10" y="10" width="300" height="${WALL - 10}"/></clipPath></defs>
<g clip-path="url(#hy-clip)"><g>
<animateTransform attributeName="transform" type="translate" from="0 0" to="${P} 0" dur="${T}" repeatCount="indefinite"/>
${blobs(-P)}${blobs(0)}${blobs(P)}
</g></g>
<rect x="10" y="${WALL}" width="300" height="6" fill="#5D60A8"/>
<rect x="${SM.x}" y="${WALL - 3}" width="${SM.w}" height="6" fill="#FFD166"/>
<rect x="${LG.x}" y="${WALL - 3}" width="${LG.w}" height="6" fill="#FFD166"/>
<path d="M20 20h40" stroke="#C9C7F0" stroke-width="1.5"/><path d="M56 16l6 4-6 4" fill="none" stroke="#C9C7F0" stroke-width="1.5"/>
<text x="20" y="34" fill="#C9C7F0" font-family="STIX Two Text" font-style="italic" font-size="13">U<tspan font-size="9" dy="3">c</tspan></text>
<path d="M60 150H110M140 150H300" stroke="#3D3F8F" stroke-dasharray="3 4"/>
${gauge(SM, 67)}${gauge(LG, 213)}
<g font-family="Inter" font-size="11" fill="#C9C7F0">
<text x="74" y="114" text-anchor="middle">petit</text>
<text x="220" y="114" text-anchor="middle">grand capteur</text>
<text x="74" y="178" text-anchor="middle">suit chaque tourbillon</text>
<text x="220" y="178" text-anchor="middle">+ et − s'annulent</text>
</g>
</svg>`;
  }
};

/* Outils numériques pour les courbes */
function curve(fn, x0, x1, toY, n = 120) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + (x1 - x0) * i / n;
    pts.push(`${(x / 6 * 300).toFixed(1)},${toY(fn(x)).toFixed(1)}`);
  }
  return pts.join(" ");
}
function besselJ1(x) { // série entière, suffisante pour x < 12
  let s = 0, t = x / 2;
  for (let k = 0; k < 40; k++) { s += t; t *= -(x * x / 4) / ((k + 1) * (k + 2)); }
  return s;
}
function struveH1(x) { // série entière de H1
  let s = 0, t = (2 / Math.PI) * (x * x / 3); // k = 0 : (x/2)^2 / (Γ(3/2)Γ(5/2))
  for (let k = 0; k < 40; k++) { s += t; t *= -(x * x / 4) / ((k + 1.5) * (k + 2.5)); }
  return s;
}

