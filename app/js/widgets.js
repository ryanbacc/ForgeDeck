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


/* ---- Lot 2 de figures : concepts de base (acoustique, vibrations, signal) ---- */
(() => {
  const W = window.WIDGETS;
  const C = { ax: "#5D60A8", grid: "#3D3F8F", gold: "#FFD166", blue: "#7FB7FF", pink: "#FF5C8A", orange: "#FFB86B", green: "#2EE6A8", txt: "#C9C7F0" };
  const F = (v, d = 2) => v.toFixed(d).replace(".", ",").replace("-", "−");
  const P = a => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const smp = (fn, a, b, n = 200) => { const o = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; o.push([t, fn(t)]); } return o; };
  const mp = (pts, sx, sy) => P(pts.map(([x, y]) => [sx(x), sy(y)]));
  const T = (x, y, s, o = "") => `<text x="${x}" y="${y}" font-family="Inter" font-size="11" ${/fill=/.test(o) ? "" : `fill="${C.txt}"`} ${o}>${s}</text>`;
  const axes = (x0, y0, w, h) => `<path d="M${x0} ${y0 + h}H${x0 + w}M${x0} ${y0}V${y0 + h}" stroke="${C.ax}" stroke-width="1"/>`;
  const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  const frames = (n, f) => { const o = []; for (let i = 0; i <= n; i++) o.push(f(2 * Math.PI * i / n)); return o.join(";"); };
  const zig = (x, y1, y2, w = 9, n = 8) => {
    const pts = [[x, y1], [x, y1 + 4]];
    for (let i = 1; i < n; i++) pts.push([x + (i % 2 ? w : -w), y1 + 4 + (y2 - y1 - 8) * i / n]);
    pts.push([x, y2 - 4], [x, y2]);
    return P(pts);
  };

  Object.assign(W, {
    // Onde sphérique : fronts qui s'éloignent et s'affaiblissent en 1/r ; barres à r0, 2r0, 4r0.
    "onde-spherique": () => {
      const SX = 20, SY = 58, D = 3, N = 5;
      let rings = "";
      for (let i = 0; i < N; i++) {
        const ks = [], op = [];
        for (let j = 0; j <= 10; j++) { const f = j / 10; ks.push(f.toFixed(1)); op.push(Math.min(1, 40 / (4 + 296 * f)).toFixed(2)); }
        const b = `begin="${(i * D / N).toFixed(2)}s" dur="${D}s" repeatCount="indefinite"`;
        rings += `<circle cx="${SX}" cy="${SY}" r="0" fill="none" stroke="${C.blue}" stroke-width="2.5"><animate attributeName="r" from="4" to="300" ${b}/><animate attributeName="stroke-opacity" values="${op.join(";")}" keyTimes="${ks.join(";")}" ${b}/></circle>`;
      }
      const bars = [[40, 40, "0 dB", "r₀"], [80, 20, "−6 dB", "2r₀"], [160, 10, "−12 dB", "4r₀"]].map(([d, h, db, r]) =>
        `<path d="M${SX + d} 6V112" stroke="${C.grid}" stroke-dasharray="3 4"/><rect x="${SX + d - 6}" y="${168 - h}" width="12" height="${h}" fill="${C.gold}"/>` +
        T(SX + d, 162 - h, db, 'text-anchor="middle" fill="#FFD166"') + T(SX + d, 182, r, 'text-anchor="middle"')).join("");
      return `
<svg viewBox="0 0 320 188" role="img" aria-label="Source ponctuelle : les fronts d'onde sphériques s'éloignent et s'affaiblissent. L'amplitude de pression varie en 1 sur r : elle est divisée par 2, soit moins 6 dB, à chaque doublement de distance.">
<defs><clipPath id="os-c"><rect x="0" y="4" width="320" height="110"/></clipPath></defs>
<g clip-path="url(#os-c)">${rings}</g>
<circle cx="${SX}" cy="${SY}" r="5" fill="${C.gold}"/>
<path d="M${SX} 168H310" stroke="${C.ax}"/>${bars}
${T(310, 18, "p ∝ 1/r", 'text-anchor="end"')}${T(310, 182, "distance", 'text-anchor="end"')}
</svg>`;
    },

    // Onde stationnaire partielle devant un échantillon. Curseur : |R|.
    "onde-stationnaire": (p = {}) => {
      const R = cl(p.R ?? 0.5, 0, 1), X0 = 20, L = 270, B = 88, A = 26, k = 2 * Math.PI / 130;
      const pr = (x, th) => { const u = x - L; return Math.cos(th - k * u) + R * Math.cos(th + k * u); };
      const env = s => P(smp(x => s * Math.sqrt(1 + R * R + 2 * R * Math.cos(2 * k * (x - L))), 0, L, 135).map(([x, y]) => [X0 + x, B - A * y]));
      const fr = frames(16, th => P(smp(x => pr(x, th), 0, L, 135).map(([x, y]) => [X0 + x, B - A * y])));
      const tos = R >= 0.995 ? "∞" : F((1 + R) / (1 - R), 1);
      return `
<svg viewBox="0 0 320 172" role="img" aria-label="Onde incidente et onde réfléchie d'amplitude relative ${F(R)}. La pression oscille entre deux enveloppes ; le rapport entre maximum et minimum est le taux d'onde stationnaire.">
<rect x="${X0 + L}" y="30" width="10" height="116" fill="${C.ax}"/>
<path d="M${X0} ${B}H${X0 + L}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="${C.grid}" stroke-width="1.5" stroke-dasharray="4 4" points="${env(1)}"/>
<polyline fill="none" stroke="${C.grid}" stroke-width="1.5" stroke-dasharray="4 4" points="${env(-1)}"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" points="${fr.split(";")[0]}"><animate attributeName="points" values="${fr}" dur="1.6s" repeatCount="indefinite"/></polyline>
${T(X0, 16, `TOS = (1+|R|)/(1−|R|) = ${tos}`, 'fill="#FFD166"')}
${T(X0, 164, `absorption α = 1 − |R|² = ${F(1 - R * R)}`)}
${T(X0 + L + 5, 160, "échantillon", 'text-anchor="end"')}
</svg>`;
    },

    // Deux sources cohérentes en phase : carte d'intensité et fronts d'onde. Paramètre : d (en longueurs d'onde).
    "deux-sources": (p = {}) => {
      const d = cl(p.d ?? 2, 0.5, 3), LAM = 40, S = 6, X0 = 10, Y0 = 10, WD = 300, HT = 150;
      const s1 = [40, 85 - d * LAM / 2], s2 = [40, 85 + d * LAM / 2], k = 2 * Math.PI / LAM;
      let cells = "";
      for (let x = X0; x < X0 + WD; x += S) for (let y = Y0; y < Y0 + HT; y += S) {
        const cx = x + S / 2, cy = y + S / 2;
        const dr = Math.hypot(cx - s1[0], cy - s1[1]) - Math.hypot(cx - s2[0], cy - s2[1]);
        const I = Math.cos(k * dr / 2) ** 2;
        cells += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill-opacity="${(0.8 * I).toFixed(2)}"/>`;
      }
      let rings = "";
      for (const [sx, sy] of [s1, s2]) for (let i = 0; i < 7; i++)
        rings += `<circle cx="${sx}" cy="${sy}" r="0" fill="none" stroke="#EDEBFF" stroke-opacity=".35" stroke-width="1"><animate attributeName="r" from="0" to="280" dur="7s" begin="${i}s" repeatCount="indefinite"/></circle>`;
      return `
<svg viewBox="0 0 320 188" role="img" aria-label="Deux sources en phase distantes de ${F(d, 1)} longueurs d'onde. Les zones claires sont des interférences constructives, à plus 6 dB ; les zones sombres sont des interférences destructives.">
<defs><clipPath id="ds-c"><rect x="${X0}" y="${Y0}" width="${WD}" height="${HT}"/></clipPath></defs>
<g fill="${C.gold}" shape-rendering="crispEdges">${cells}</g>
<g clip-path="url(#ds-c)">${rings}</g>
<circle cx="${s1[0]}" cy="${s1[1]}" r="5" fill="${C.pink}"/><circle cx="${s2[0]}" cy="${s2[1]}" r="5" fill="${C.pink}"/>
${T(X0, 176, `d = ${F(d, 1)} λ · sources en phase`)}${T(310, 176, "clair : +6 dB · sombre : nul", 'text-anchor="end"')}
</svg>`;
    },

    // Effet Doppler, vu dans le repère de la source. Paramètre : M (nombre de Mach).
    doppler: (p = {}) => {
      const M = cl(p.M ?? 0.3, 0, 0.8), Te = 0.5, c = 60, v = M * c, XS = 170, YS = 84, N = 9;
      let rings = "";
      for (let n = 0; n < N; n++) {
        const op = m => Math.max(0, 1 - m / N).toFixed(2);
        const a = `dur="${Te}s" repeatCount="indefinite"`;
        rings += `<circle cy="${YS}" fill="none" stroke="${C.blue}" stroke-width="2"><animate attributeName="cx" from="${XS - v * n * Te}" to="${XS - v * (n + 1) * Te}" ${a}/><animate attributeName="r" from="${c * n * Te}" to="${c * (n + 1) * Te}" ${a}/><animate attributeName="stroke-opacity" from="${op(n)}" to="${op(n + 1)}" ${a}/></circle>`;
      }
      return `
<svg viewBox="0 0 320 178" role="img" aria-label="Source en mouvement vers la droite, à Mach ${F(M, 1)}. Les fronts d'onde se resserrent devant la source, d'où un son plus aigu, et s'espacent derrière, d'où un son plus grave.">
<defs><clipPath id="dp-c"><rect x="4" y="4" width="312" height="150"/></clipPath></defs>
<g clip-path="url(#dp-c)">${rings}</g>
<circle cx="${XS}" cy="${YS}" r="6" fill="${C.gold}"/><path d="M${XS + 10} ${YS}h18m-5 -5l5 5-5 5" fill="none" stroke="${C.gold}" stroke-width="2"/>
${T(310, 170, `devant : f/(1−M) = ${F(1 / (1 - M))} f`, 'text-anchor="end" fill="#FF5C8A"')}
${T(10, 170, `derrière : ${F(1 / (1 + M))} f`, 'fill="#7FB7FF"')}
${T(10, 16, `M = ${F(M, 2)}`)}
</svg>`;
    },

    // Résonateur de Helmholtz : le bouchon d'air du col (masse) oscille sur l'air de la cavité (ressort).
    helmholtz: () => {
      const D = "1.1s", sp = 'calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"';
      let dots = "";
      for (let x = 108; x <= 212; x += 13) for (let y = 86; y <= 150; y += 12) dots += `<circle cx="${x}" cy="${y}" r="2" fill="${C.txt}"/>`;
      return `
<svg viewBox="0 0 320 186" role="img" aria-label="Résonateur de Helmholtz : l'air du col, en jaune, oscille comme une masse. L'air de la cavité se comprime et se détend comme un ressort.">
<path d="M146 22V66H100a10 10 0 0 0-10 10v82a10 10 0 0 0 10 10h120a10 10 0 0 0 10-10V76a10 10 0 0 0-10-10H174V22" fill="none" stroke="${C.ax}" stroke-width="4"/>
<g opacity=".5">${dots}<animate attributeName="opacity" values=".35;.9;.35" dur="${D}" repeatCount="indefinite" ${sp}/></g>
<rect x="149" y="30" width="22" height="30" rx="3" fill="${C.gold}"><animateTransform attributeName="transform" type="translate" values="0 -7;0 7;0 -7" dur="${D}" repeatCount="indefinite" ${sp}/></rect>
<path d="M180 45h26" stroke="${C.gold}" stroke-width="1.5"/>${T(210, 42, "masse : air du col", 'fill="#FFD166"')}${T(210, 56, "m = ρ S l′", 'fill="#FFD166"')}
${T(238, 118, "ressort : air")}${T(238, 132, "de la cavité V")}
${T(160, 184, "f₀ = (c/2π) √(S / V l′)", 'text-anchor="middle"')}
</svg>`;
    },

    // Monopôle et dipôle : sources en opposition de phase et diagrammes de directivité.
    dipole: () => {
      const X = 160, Y = 86, R = 62;
      const eight = P(smp(t => Math.abs(Math.cos(t)), 0, 2 * Math.PI, 160).map(([t, r]) => [X + R * r * Math.cos(t), Y - R * r * Math.sin(t)]));
      const pulse = (x, ph, col, s) => `<circle cx="${x}" cy="${Y}" r="5" fill="${col}"><animate attributeName="r" values="${ph ? "8;4;8" : "4;8;4"}" dur="1s" repeatCount="indefinite"/></circle>${T(x, Y - 12, s, 'text-anchor="middle" font-size="12"')}`;
      return `
<svg viewBox="0 0 320 186" role="img" aria-label="Deux sources proches en opposition de phase forment un dipôle. Sa directivité est en huit, en cosinus thêta, nulle dans le plan médian. Le monopôle rayonne de façon égale dans toutes les directions.">
<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="${C.blue}" stroke-width="1.8" stroke-dasharray="6 4"/>
<path d="M${X} 14V160" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polygon points="${eight}" fill="${C.gold}" fill-opacity=".15" stroke="${C.gold}" stroke-width="2.5"/>
${pulse(X - 9, 0, C.pink, "+")}${pulse(X + 9, 1, C.blue, "−")}
${T(10, 16, "monopôle", 'fill="#7FB7FF"')}${T(310, 16, "dipôle : |cos θ|", 'text-anchor="end" fill="#FFD166"')}
${T(X + 4, 168, "plan de nullité")}
${T(160, 184, "basse fréquence : l'air passe de + à − (court-circuit)", 'text-anchor="middle"')}
</svg>`;
    },

    // Mode (1,0) d'un conduit 2D au-dessus ou au-dessous de la coupure. Curseur : r = f/fc.
    "guide-coupure": (p = {}) => {
      const r = cl(p.r ?? 0.5, 0.3, 2), X0 = 20, L = 280, Y1 = 26, H = 60, B = 142, A = 22, k0 = 2 * Math.PI / 120;
      const prop = r >= 1, kx = prop ? k0 * Math.sqrt(r * r - 1) : 0, ka = prop ? 0 : k0 * Math.sqrt(1 - r * r);
      const amp = (x, th) => prop ? Math.cos(kx * x - th) : Math.exp(-ka * x) * Math.cos(th);
      const st = [0, 35, 70, 105, 140, 175, 210, 245];
      const prof = (x, a) => P(smp(y => Math.cos(Math.PI * y / H), 0, H, 20).map(([y, v]) => [X0 + 14 + x + 14 * a * v, Y1 + y]));
      const lines = st.map(x => { const f = frames(16, th => prof(x, amp(x, th))); return `<polyline fill="none" stroke="${C.gold}" stroke-width="2" points="${f.split(";")[0]}"><animate attributeName="points" values="${f}" dur="1.4s" repeatCount="indefinite"/></polyline>`; }).join("");
      const wall = frames(16, th => P(smp(x => amp(x, th), 0, L, 140).map(([x, v]) => [X0 + x, B - A * v])));
      const msg = prop ? `propagatif · λx = λ / √(1 − (fc/f)²)` : `évanescent · −${F(27.29 * Math.sqrt(1 - r * r), 1)} dB par largeur h`;
      return `
<svg viewBox="0 0 320 186" role="img" aria-label="Mode transverse d'un conduit à f sur fc égal ${F(r)}. Au-dessus de la coupure, le mode se propage. Au-dessous, il décroît de façon exponentielle sans se propager.">
<path d="M${X0} ${Y1}H${X0 + L}M${X0} ${Y1 + H}H${X0 + L}" stroke="${C.ax}" stroke-width="3"/>
${lines}
<path d="M${X0} ${B}H${X0 + L}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="${C.blue}" stroke-width="2.5" points="${wall.split(";")[0]}"><animate attributeName="points" values="${wall}" dur="1.4s" repeatCount="indefinite"/></polyline>
${T(X0, 16, "conduit 2D, mode (1,0) : profil transverse")}${T(X0, 112, "pression sur la paroi", 'fill="#7FB7FF"')}
${T(X0, 180, msg, prop ? 'fill="#2EE6A8"' : 'fill="#FF5C8A"')}
</svg>`;
    },

    // Réponse libre d'un oscillateur selon ζ. Curseur : ζ.
    regimes: (p = {}) => {
      const z = cl(p.z ?? 0.2, 0, 2), w = 2 * Math.PI, X0 = 34, Y0 = 20, WD = 276, H = 120;
      const x = (t, zz) => {
        if (Math.abs(zz - 1) < 1e-3) return (1 + w * t) * Math.exp(-w * t);
        if (zz < 1) { const wd = w * Math.sqrt(1 - zz * zz); return Math.exp(-zz * w * t) * (Math.cos(wd * t) + zz * w / wd * Math.sin(wd * t)); }
        const q = Math.sqrt(zz * zz - 1), s1 = -w * (zz - q), s2 = -w * (zz + q);
        return (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1);
      };
      const sx = t => X0 + WD * t / 3, sy = v => Y0 + H / 2 - (H / 2) * cl(v, -1.1, 1.1);
      const reg = Math.abs(z - 1) < 0.026 ? "critique : retour le plus rapide, sans dépassement" : z < 1 ? (z === 0 ? "sans amortissement : oscillation entretenue" : "pseudo-périodique : oscillations amorties") : "apériodique : retour lent, sans oscillation";
      const env = z > 0 && z < 1 ? [1, -1].map(s => `<polyline fill="none" stroke="${C.grid}" stroke-width="1.5" stroke-dasharray="4 4" points="${mp(smp(t => s * Math.exp(-z * w * t), 0, 3), sx, sy)}"/>`).join("") : "";
      return `
<svg viewBox="0 0 320 180" role="img" aria-label="Réponse libre d'un oscillateur lâché avec un déplacement initial, pour un amortissement réduit ζ égal ${F(z)}. Régime ${reg}.">
${axes(X0, Y0, WD, H)}<path d="M${X0} ${Y0 + H / 2}H${X0 + WD}" stroke="${C.grid}" stroke-dasharray="3 4"/>
${env}
<polyline fill="none" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="2 4" points="${mp(smp(t => x(t, 1), 0, 3), sx, sy)}"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" points="${mp(smp(t => x(t, z), 0, 3, 300), sx, sy)}"/>
${T(X0 - 6, Y0 + 4, "1", 'text-anchor="end"')}${T(X0 - 6, Y0 + H / 2 + 4, "0", 'text-anchor="end"')}
${[1, 2, 3].map(i => T(sx(i), Y0 + H + 13, `${i}T₀`, 'text-anchor="middle"')).join("")}
${T(310, 14, "pointillé bleu : ζ = 1", 'text-anchor="end" fill="#7FB7FF"')}
${T(X0, 176, reg, 'fill="#FFD166"')}
</svg>`;
    },

    // Amplitude et phase d'un oscillateur forcé. Curseur : ζ.
    "bode-sdof": (p = {}) => {
      const z = cl(p.z ?? 0.1, 0.01, 1), X0 = 40, WD = 270;
      const H = r => { const re = 1 - r * r, im = 2 * z * r; return [1 / Math.hypot(re, im), -Math.atan2(im, re) * 180 / Math.PI]; };
      const sx = r => X0 + WD * (Math.log10(r) + 1) / 2;
      const ya = d => 8 + 80 * (30 - cl(d, -40, 30)) / 70, yp = ph => 106 + 56 * (-ph) / 180;
      const pts = smp(e => Math.pow(10, e), -1, 1, 300).map(([, r]) => r);
      const amp = P(pts.map(r => [sx(r), ya(20 * Math.log10(H(r)[0]))])), ph = P(pts.map(r => [sx(r), yp(H(r)[1])]));
      return `
<svg viewBox="0 0 320 190" role="img" aria-label="Amplitude en décibels et phase du déplacement d'un oscillateur forcé, en fonction de r égal f sur f0, pour ζ égal ${F(z)}. Le pic vaut environ 1 sur 2 ζ. La phase passe de 0 à moins 180 degrés et vaut moins 90 degrés à la résonance, quel que soit ζ.">
${axes(X0, 8, WD, 80)}${axes(X0, 106, WD, 56)}
<path d="M${sx(1)} 8V162" stroke="${C.grid}" stroke-dasharray="3 4"/><path d="M${X0} ${ya(0)}H${X0 + WD}M${X0} ${yp(-90)}H${X0 + WD}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" points="${amp}"/><polyline fill="none" stroke="${C.blue}" stroke-width="2.5" points="${ph}"/>
<circle cx="${sx(1)}" cy="${yp(-90)}" r="4.5" fill="${C.pink}"/>
${T(X0 - 5, ya(0) + 4, "0 dB", 'text-anchor="end" font-size="10"')}${T(X0 - 5, ya(20) + 4, "+20", 'text-anchor="end" font-size="10"')}
${T(X0 - 5, yp(0) + 4, "0°", 'text-anchor="end" font-size="10"')}${T(X0 - 5, yp(-90) + 4, "−90°", 'text-anchor="end" font-size="10"')}${T(X0 - 5, yp(-180) + 4, "−180°", 'text-anchor="end" font-size="10"')}
${T(sx(1) + 6, yp(-90) - 6, "−90° à f₀", 'fill="#FF5C8A"')}
${T(310, 22, `pic ≈ 1/2ζ = ${F(1 / (2 * z), 1)}`, 'text-anchor="end" fill="#FFD166"')}
${T(X0, 178, "0,1")}${T(sx(1), 178, "1", 'text-anchor="middle"')}${T(X0 + WD, 178, "10  r = f/f₀", 'text-anchor="end"')}
</svg>`;
    },

    // Chaîne verticale bâti – k – m – k – m (libre) : les deux modes propres.
    "deux-ddl": () => {
      const col = (X, a1, a2, lab1, lab2) => {
        const top = 18, m1 = 64, m2 = 122, H = 22;
        const z1 = frames(16, t => zig(X, top, m1 + a1 * Math.cos(t))), z2 = frames(16, t => zig(X, m1 + H + a1 * Math.cos(t), m2 + a2 * Math.cos(t)));
        const tr = a => frames(16, t => `0 ${(a * Math.cos(t)).toFixed(2)}`);
        const mass = (y, a, s) => `<g><animateTransform attributeName="transform" type="translate" values="${tr(a)}" dur="1.6s" repeatCount="indefinite"/><rect x="${X - 22}" y="${y}" width="44" height="${H}" rx="4" fill="${C.orange}"/><text x="${X}" y="${y + 15}" fill="#0F1030" font-family="Inter" font-size="11" text-anchor="middle">${s}</text></g>`;
        return `<rect x="${X - 34}" y="10" width="68" height="8" fill="${C.ax}"/>
<polyline fill="none" stroke="${C.blue}" stroke-width="2" points="${z1.split(";")[0]}"><animate attributeName="points" values="${z1}" dur="1.6s" repeatCount="indefinite"/></polyline>
<polyline fill="none" stroke="${C.blue}" stroke-width="2" points="${z2.split(";")[0]}"><animate attributeName="points" values="${z2}" dur="1.6s" repeatCount="indefinite"/></polyline>
${mass(m1, a1, "1")}${mass(m2, a2, lab2)}${T(X, 170, lab1, 'text-anchor="middle" fill="#FFD166"')}`;
      };
      return `
<svg viewBox="0 0 320 196" role="img" aria-label="Deux masses égales en chaîne verticale, le bas libre. Mode 1 : les masses bougent en phase, la masse du bas 1,62 fois plus. Mode 2 : elles bougent en opposition, rapport moins 0,62 ; sa fréquence vaut 2,62 fois celle du mode 1.">
${col(90, 6, 9.7, "mode 1 : en phase", "1,62")}${col(230, 9, -5.6, "mode 2 : opposition", "−0,62")}
${T(90, 186, "f₁", 'text-anchor="middle"')}${T(230, 186, "f₂ = 2,62 f₁", 'text-anchor="middle"')}
</svg>`;
    },

    // Battements : somme de deux sinus de fréquences voisines.
    battements: () => {
      const X0 = 20, U = 140, B = 70, A = 26, f1 = 8, f2 = 9;
      const sig = P(smp(t => Math.cos(2 * Math.PI * f1 * t) + Math.cos(2 * Math.PI * f2 * t), -1, 2, 900).map(([t, v]) => [X0 + U * t, B - A * v / 2]));
      const env = s => P(smp(t => s * 2 * Math.abs(Math.cos(Math.PI * (f2 - f1) * t)), -1, 2, 300).map(([t, v]) => [X0 + U * t, B - A * v / 2]));
      const mv = `<animateTransform attributeName="transform" type="translate" from="0 0" to="${U} 0" dur="4s" repeatCount="indefinite"/>`;
      return `
<svg viewBox="0 0 320 150" role="img" aria-label="Somme de deux sinusoïdes de fréquences proches. Le signal oscille à la fréquence moyenne, et son enveloppe varie à la fréquence de battement, égale à l'écart des deux fréquences.">
<defs><clipPath id="bt-c"><rect x="${X0}" y="10" width="${2 * U}" height="120"/></clipPath></defs>
<path d="M${X0} ${B}H${X0 + 2 * U}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<g clip-path="url(#bt-c)"><g>${mv}
<polyline fill="none" stroke="${C.pink}" stroke-width="1.5" stroke-dasharray="5 4" points="${env(1)}"/><polyline fill="none" stroke="${C.pink}" stroke-width="1.5" stroke-dasharray="5 4" points="${env(-1)}"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2" points="${sig}"/>
</g></g>
<path d="M${X0 + U * 0.5} 132v6M${X0 + U * 1.5} 132v6M${X0 + U * 0.5} 135H${X0 + U * 1.5}" stroke="${C.txt}"/>
${T(X0 + U, 148, "période 1 / |f₂ − f₁|", 'text-anchor="middle"')}
${T(X0, 10, "cos ω₁t + cos ω₂t = 2 cos(Δω t/2) cos(ω̄ t)")}
</svg>`;
    },

    // Absorbeur dynamique accordé : réponse de la structure avec et sans absorbeur.
    absorbeur: (p = {}) => {
      const mu = p.mu ?? 0.05, za = p.za ?? 0, z = p.z ?? 0.01, X0 = 38, WD = 272;
      const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
      const X1 = r => {
        const Z11 = [1 + mu - r * r, 2 * r * (z + za * mu)], Za = [mu, 2 * za * mu * r], Z22 = [mu - mu * r * r, 2 * za * mu * r];
        const a = cm(Z11, Z22), b = cm(Za, Za), den = [a[0] - b[0], a[1] - b[1]];
        return Math.hypot(...Z22) / Math.hypot(...den);
      };
      const X0d = r => 1 / Math.hypot(1 - r * r, 2 * z * r);
      const sx = r => X0 + WD * (r - 0.6) / 0.8, sy = d => 10 + 130 * (40 - cl(d, -30, 40)) / 70;
      const c = fn => P(smp(fn, 0.6, 1.4, 600).map(([r, v]) => [sx(r), sy(20 * Math.log10(v))]));
      return `
<svg viewBox="0 0 320 180" role="img" aria-label="Réponse de la structure autour de f0. Sans absorbeur : un pic de résonance. Avec un absorbeur accordé : la réponse s'annule à f0 et deux nouveaux pics apparaissent de part et d'autre.">
${axes(X0, 10, WD, 130)}<path d="M${sx(1)} 10V140" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 4" points="${c(X0d)}"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" points="${c(X1)}"/>
${T(X0 - 5, sy(0) + 4, "0 dB", 'text-anchor="end" font-size="10"')}${T(X0 - 5, sy(20) + 4, "+20", 'text-anchor="end" font-size="10"')}${T(X0 - 5, sy(40) + 8, "+40", 'text-anchor="end" font-size="10"')}
${T(sx(1), 154, "f₀", 'text-anchor="middle"')}${T(X0, 154, "0,6 f₀")}${T(X0 + WD, 154, "1,4 f₀", 'text-anchor="end"')}
${T(X0 + 6, 172, "sans absorbeur", 'fill="#7FB7FF"')}${T(X0 + WD, 172, "avec : antirésonance à f₀", 'text-anchor="end" fill="#FFD166"')}
</svg>`;
    },

    // Ondes de flexion : dispersion, la vitesse croît comme √f.
    "onde-flexion": () => {
      const X0 = 20, WD = 280;
      const band = (y, lam, dur, lab) => {
        const k = 2 * Math.PI / lam;
        const pts = P(smp(x => Math.sin(k * x), -lam, WD + lam, 240).map(([x, v]) => [X0 + x, y - 14 * v]));
        return `<g clip-path="url(#of-c)"><g><animateTransform attributeName="transform" type="translate" from="${-lam} 0" to="0 0" dur="${dur}s" repeatCount="indefinite"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round" points="${pts}"/></g></g>${T(X0, y - 24, lab)}`;
      };
      return `
<svg viewBox="0 0 320 170" role="img" aria-label="Deux ondes de flexion sur une même poutre. À la fréquence 4 f, la longueur d'onde est deux fois plus courte et l'onde va deux fois plus vite : la célérité de flexion croît comme la racine de f.">
<defs><clipPath id="of-c"><rect x="${X0}" y="0" width="${WD}" height="170"/></clipPath></defs>
${band(52, 160, 4, "f : λ, c_B")}${band(122, 80, 1, "4f : λ/2, 2 c_B")}
${T(160, 164, "c_B ∝ √f : les hautes fréquences vont plus vite", 'text-anchor="middle" fill="#FFD166"')}
</svg>`;
    },

    // Cercle de Nyquist de la mobilité d'un mode à amortissement visqueux.
    nyquist: () => {
      const z = 0.1, X = 80, Y = 84, S = 26;
      const Yr = r => { const re = 1 - r * r, im = 2 * z * r, d = re * re + im * im; return [r * im / d, r * re / d]; };
      const rs = smp(e => Math.pow(10, e), -0.7, 0.7, 240).map(([, r]) => r);
      const pt = r => { const [a, b] = Yr(r); return [X + S * a, Y - S * b]; };
      const path = P(rs.map(pt));
      const cx = rs.map(r => pt(r)[0].toFixed(1)).join(";"), cy = rs.map(r => pt(r)[1].toFixed(1)).join(";");
      const [hx, hy] = pt(1);
      return `
<svg viewBox="0 0 320 186" role="img" aria-label="Diagramme de Nyquist de la mobilité d'un mode : la courbe est un cercle qui passe par l'origine. Le point le plus à droite, sur l'axe réel, correspond à la fréquence propre ; le point s'y déplace très vite.">
<path d="M${X - 10} ${Y}H300M${X} 14V164" stroke="${C.ax}"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" points="${path}"/>
<path d="M${X} ${Y}H${hx}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<circle cx="${hx}" cy="${hy}" r="5" fill="${C.pink}"/>
<circle r="4" fill="#EDEBFF"><animate attributeName="cx" values="${cx}" dur="5s" repeatCount="indefinite"/><animate attributeName="cy" values="${cy}" dur="5s" repeatCount="indefinite"/></circle>
${T(hx, hy + 22, "f₀ : Re Y max = 1/c", 'text-anchor="middle" fill="#FF5C8A"')}
${T(300, Y - 6, "Re Y", 'text-anchor="end"')}${T(X + 6, 22, "Im Y")}
${T(X + 6, 182, "f croît : sens horaire")}
</svg>`;
    },

    // Phaseur tournant et signal réel x(t) = Re(X e^{jωt}). Paramètres : A, phi (degrés).
    phaseur: (p = {}) => {
      const A = p.A ?? 1, phi = p.phi ?? 0, X = 160, Y = 56, R = 40, PER = 80, D = 3, N = 32;
      const ph = phi * Math.PI / 180;
      const tipx = frames(N, t => (X + R * Math.cos(ph + t)).toFixed(1)), tipy = frames(N, t => (Y - R * Math.sin(ph + t)).toFixed(1));
      const curve = P(smp(y => X + R * Math.cos(ph - 2 * Math.PI * (y - 104) / PER), 104 - PER, 198, 200).map(([y, x]) => [x, y]));
      return `
<svg viewBox="0 0 320 200" role="img" aria-label="Un phaseur d'amplitude ${F(A, 1)} et de phase initiale ${Math.round(phi)} degrés tourne dans le sens direct. Sa projection sur l'axe réel donne le signal x(t), tracé vers le bas en fonction du temps.">
<defs><clipPath id="ph-c"><rect x="0" y="104" width="320" height="96"/></clipPath></defs>
<path d="M${X - 60} ${Y}H${X + 60}M${X} ${Y - 50}V${Y + 50}" stroke="${C.ax}"/>
<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="${C.grid}" stroke-dasharray="3 4"/>
<line x1="${X}" y1="${Y}" stroke="${C.gold}" stroke-width="3"><animate attributeName="x2" values="${tipx}" dur="${D}s" repeatCount="indefinite"/><animate attributeName="y2" values="${tipy}" dur="${D}s" repeatCount="indefinite"/></line>
<line y2="104" stroke="${C.pink}" stroke-dasharray="3 3"><animate attributeName="x1" values="${tipx}" dur="${D}s" repeatCount="indefinite"/><animate attributeName="y1" values="${tipy}" dur="${D}s" repeatCount="indefinite"/><animate attributeName="x2" values="${tipx}" dur="${D}s" repeatCount="indefinite"/></line>
<path d="M${X - R} 104V198M${X + R} 104V198" stroke="${C.grid}" stroke-dasharray="2 5"/>
<g clip-path="url(#ph-c)"><g><animateTransform attributeName="transform" type="translate" from="0 0" to="0 ${PER}" dur="${D}s" repeatCount="indefinite"/>
<polyline fill="none" stroke="${C.blue}" stroke-width="2.5" points="${curve}"/></g></g>
${T(X + 62, Y + 4, "Re")}${T(X + 4, 12, "Im")}
${T(10, 18, `X = ${F(A, 1)} e^(j·${String(Math.round(phi)).replace("-", "−")}°)`, 'fill="#FFD166"')}
${T(10, 120, "x(t) = Re(X e^(jωt))", 'fill="#7FB7FF"')}${T(10, 194, "t ↓")}
</svg>`;
    },

    // Série de Fourier d'un créneau et phénomène de Gibbs. Curseur : n (nombre de termes).
    "fourier-gibbs": (p = {}) => {
      const n = Math.round(cl(p.n ?? 5, 1, 40)), X0 = 20, WD = 280, B = 80, A = 46;
      const S = x => { let s = 0; for (let k = 1; k <= n; k++) s += Math.sin((2 * k - 1) * x) / (2 * k - 1); return 4 / Math.PI * s; };
      let mx = 0; for (let i = 1; i < 800; i++) mx = Math.max(mx, S(Math.PI * i / 800));
      const sx = x => X0 + WD * x / (2 * Math.PI), sy = v => B - A * v;
      const sq = `M${sx(0)} ${sy(0)}V${sy(1)}H${sx(Math.PI)}V${sy(-1)}H${sx(2 * Math.PI)}V${sy(0)}`;
      return `
<svg viewBox="0 0 320 168" role="img" aria-label="Somme des ${n} premiers termes de la série de Fourier d'un créneau. Près de chaque saut, la somme dépasse le créneau d'environ 9 pour cent, quel que soit le nombre de termes : c'est le phénomène de Gibbs.">
<path d="M${X0} ${B}H${X0 + WD}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<path d="${sq}" fill="none" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="5 4"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" points="${mp(smp(S, 0, 2 * Math.PI, 700), sx, sy)}"/>
${T(X0, 14, `${n} terme${n > 1 ? "s" : ""} : harmoniques impaires 1 à ${2 * n - 1}`)}
${T(X0, 160, `dépassement : ${F((mx - 1) / 2 * 100, 1)} % du saut (tend vers 8,9 %)`, 'fill="#FF5C8A"')}
</svg>`;
    },

    // Repliement spectral : sinus, échantillons et sinus apparent. Curseur : r = f/fs.
    repliement: (p = {}) => {
      const r = cl(p.r ?? 1.3, 0.02, 1.5), X0 = 20, WD = 280, B = 78, A = 44, NS = 10;
      const m = Math.round(r), fa = r - m;
      const sx = t => X0 + WD * t / NS, sy = v => B - A * v;
      let dots = ""; for (let i = 0; i <= NS; i++) dots += `<circle cx="${sx(i).toFixed(1)}" cy="${sy(Math.sin(2 * Math.PI * r * i)).toFixed(1)}" r="4.5" fill="${C.pink}"/>`;
      const msg = r <= 0.5 ? `f = ${F(r)} fs < fs/2 : pas de repliement` : `f = ${F(r)} fs → vue à ${F(Math.abs(fa))} fs`;
      return `
<svg viewBox="0 0 320 162" role="img" aria-label="Sinusoïde de fréquence ${F(r)} fois la fréquence d'échantillonnage, et ses échantillons. Les mêmes échantillons décrivent une sinusoïde plus lente, de fréquence ${F(Math.abs(fa))} fs : c'est le repliement.">
<path d="M${X0} ${B}H${X0 + WD}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="${C.blue}" stroke-width="1.5" points="${mp(smp(t => Math.sin(2 * Math.PI * r * t), 0, NS, 900), sx, sy)}"/>
${m ? `<polyline fill="none" stroke="${C.gold}" stroke-width="2.5" stroke-dasharray="6 4" points="${mp(smp(t => Math.sin(2 * Math.PI * fa * t), 0, NS, 300), sx, sy)}"/>` : ""}
${dots}
${T(X0, 14, "signal réel", 'fill="#7FB7FF"')}${T(X0 + 90, 14, "échantillons", 'fill="#FF5C8A"')}${m ? T(X0 + 180, 14, "sinus apparent", 'fill="#FFD166"') : ""}
${T(X0, 154, msg, r > 0.5 ? 'fill="#FFD166"' : 'fill="#2EE6A8"')}
</svg>`;
    },

    // Fuite spectrale : TFD d'un sinus hors grille, fenêtres rectangulaire et de Hann. Curseur : d (écart en cases).
    "fuite-spectrale": (p = {}) => {
      const d = cl(p.d ?? 0.5, 0, 0.5), N = 64, k0 = (p.k ?? 10) + d, KM = 24, X0 = 40, WD = 270;
      const spec = win => {
        const x = [], out = []; let g = 0;
        for (let n = 0; n < N; n++) { const w = win(n); g += w; x.push(w * Math.cos(2 * Math.PI * k0 * n / N)); }
        for (let k = 0; k <= KM; k++) { let re = 0, im = 0; for (let n = 0; n < N; n++) { re += x[n] * Math.cos(2 * Math.PI * k * n / N); im -= x[n] * Math.sin(2 * Math.PI * k * n / N); } out.push(20 * Math.log10(Math.max(Math.hypot(re, im) / (g / 2), 1e-6))); }
        return out;
      };
      const rect = spec(() => 1), hann = spec(n => 0.5 - 0.5 * Math.cos(2 * Math.PI * n / N));
      const sx = k => X0 + WD * k / KM, sy = v => 10 + 120 * (-cl(v, -80, 0)) / 80;
      const line = (s, col) => `<polyline fill="none" stroke="${col}" stroke-width="2" points="${P(s.map((v, k) => [sx(k), sy(v)]))}"/>` + s.map((v, k) => `<circle cx="${sx(k).toFixed(1)}" cy="${sy(v).toFixed(1)}" r="2.6" fill="${col}"/>`).join("");
      return `
<svg viewBox="0 0 320 180" role="img" aria-label="Spectre d'un sinus décalé de ${F(d)} case par rapport à la grille de la TFD. Fenêtre rectangulaire : pic abaissé de ${F(-Math.max(...rect), 1)} dB et fuite lente sur de nombreuses cases. Fenêtre de Hann : pic abaissé de ${F(-Math.max(...hann), 1)} dB et fuite qui retombe vite.">
${axes(X0, 10, WD, 120)}<path d="M${sx(k0)} 10V130" stroke="${C.grid}" stroke-dasharray="3 4"/>
${line(rect, C.blue)}${line(hann, C.gold)}
${T(X0 - 5, 14, "0 dB", 'text-anchor="end" font-size="10"')}${T(X0 - 5, sy(-40) + 4, "−40", 'text-anchor="end" font-size="10"')}${T(X0 - 5, 134, "−80", 'text-anchor="end" font-size="10"')}
${T(X0, 146, "0")}${T(X0 + WD, 146, `case ${KM}`, 'text-anchor="end"')}
${T(X0, 162, `rectangulaire : pic ${F(Math.max(...rect), 1)} dB`, 'fill="#7FB7FF"')}
${T(X0, 176, `Hann : pic ${F(Math.max(...hann), 1)} dB, fuite faible`, 'fill="#FFD166"')}
</svg>`;
    },

    // Convolution (intégrale de Duhamel) : le noyau retourné glisse et la sortie se construit.
    convolution: () => {
      const X0 = 30, U = 67.5, D = 6, zt = 0.1, w = 2 * Math.PI * 1.5, wd = w * Math.sqrt(1 - zt * zt);
      const h = t => t < 0 ? 0 : Math.exp(-zt * w * t) * Math.sin(wd * t);
      const y = t => { let s = 0; const a = Math.max(0, t - 1), n = 120; for (let i = 0; i < n; i++) s += h(t - a - (t - a) * (i + 0.5) / n); return s * (t - a) / n; };
      let ym = 0; const ys = smp(y, 0, 4, 400); ys.forEach(([, v]) => ym = Math.max(ym, Math.abs(v)));
      const ker = P(smp(tau => h(-tau), -4, 0, 400).map(([t, v]) => [X0 + U * t, 52 - 26 * v]));
      return `
<svg viewBox="0 0 320 194" role="img" aria-label="Convolution : la réponse impulsionnelle retournée glisse sur l'entrée, un créneau de durée 1. À chaque instant, l'aire du produit donne la sortie, tracée en bas au fur et à mesure.">
<defs><clipPath id="cv-a"><rect x="${X0}" y="10" width="${4 * U}" height="80"/></clipPath>
<clipPath id="cv-b"><rect x="${X0}" y="96" width="0" height="80"><animate attributeName="width" from="0" to="${4 * U}" dur="${D}s" repeatCount="indefinite"/></rect></clipPath></defs>
<path d="M${X0} 52H${X0 + 4 * U}M${X0} 140H${X0 + 4 * U}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<rect x="${X0}" y="30" width="${U}" height="22" fill="${C.gold}" fill-opacity=".35" stroke="${C.gold}" stroke-width="2"/>
<g clip-path="url(#cv-a)"><g><animateTransform attributeName="transform" type="translate" from="0 0" to="${4 * U} 0" dur="${D}s" repeatCount="indefinite"/><polyline fill="none" stroke="${C.blue}" stroke-width="2.5" points="${ker}"/></g></g>
<g clip-path="url(#cv-b)"><polyline fill="none" stroke="${C.pink}" stroke-width="2.5" points="${P(ys.map(([t, v]) => [X0 + U * t, 140 - 36 * v / ym]))}"/></g>
<line y1="10" y2="176" x1="${X0}" x2="${X0}" stroke="#EDEBFF" stroke-opacity=".5"><animateTransform attributeName="transform" type="translate" from="0 0" to="${4 * U} 0" dur="${D}s" repeatCount="indefinite"/></line>
${T(X0 + 4, 22, "x(τ)", 'fill="#FFD166"')}${T(X0 + 4 * U, 22, "h(t − τ)", 'text-anchor="end" fill="#7FB7FF"')}
${T(X0 + 4, 186, "y(t) = ∫ x(τ) h(t − τ) dτ", 'fill="#FF5C8A"')}
</svg>`;
    },

    // Moyennage synchrone de N essais bruités. Curseur : N.
    moyennage: (p = {}) => {
      const N = Math.round(cl(p.N ?? 100, 1, 256)), X0 = 20, WD = 280, B = 78, A = 15, M = 140;
      let s = 12345; const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return (s + 0.5) / 2147483648; };
      const g = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
      const acc = new Array(M + 1).fill(0);
      for (let e = 0; e < N; e++) for (let i = 0; i <= M; i++) acc[i] += g() * 1.5;
      const sx = i => X0 + WD * i / M, sig = i => Math.sin(4 * Math.PI * i / M);
      const avg = P(acc.map((a, i) => [sx(i), B - A * cl(sig(i) + a / N, -4.5, 4.5)]));
      return `
<svg viewBox="0 0 320 166" role="img" aria-label="Moyenne de ${N} essais : le signal répétable reste, le bruit indépendant baisse comme 1 sur racine de N, soit un gain de ${F(10 * Math.log10(N), 1)} dB de rapport signal sur bruit.">
<path d="M${X0} ${B}H${X0 + WD}" stroke="${C.grid}" stroke-dasharray="3 4"/>
<polyline fill="none" stroke="${C.gold}" stroke-width="2" points="${avg}"/>
<polyline fill="none" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 4" points="${P(acc.map((a, i) => [sx(i), B - A * sig(i)]))}"/>
${T(X0, 14, `moyenne de ${N} essai${N > 1 ? "s" : ""}`, 'fill="#FFD166"')}${T(300, 14, "signal vrai", 'text-anchor="end" fill="#7FB7FF"')}
${T(X0, 158, `bruit ÷ √N = ÷ ${F(Math.sqrt(N), 1)} → RSB +${F(10 * Math.log10(N), 1)} dB`)}
</svg>`;
    },

    // Mode d'une salle rectangulaire, vue en plan : la pression change de signe d'une zone à l'autre.
    "cavite-modes": (p = {}) => {
      const l = p.l ?? 1, m = p.m ?? 1, Lx = p.Lx ?? 5, Ly = p.Ly ?? 4, X0 = 20, Y0 = 14, WD = 200, H = Math.round(200 * Ly / Lx), S = 10;
      let a = "", b = "";
      for (let x = 0; x < WD; x += S) for (let y = 0; y < H; y += S) {
        const v = Math.cos(l * Math.PI * (x + S / 2) / WD) * Math.cos(m * Math.PI * (y + S / 2) / H), o = (0.85 * Math.abs(v)).toFixed(2);
        const cell = col => `<rect x="${X0 + x}" y="${Y0 + y}" width="${S}" height="${S}" fill="${col}" fill-opacity="${o}"/>`;
        a += cell(v > 0 ? C.pink : C.blue); b += cell(v > 0 ? C.blue : C.pink);
      }
      let nodes = "";
      for (let i = 0; i < l; i++) { const x = X0 + WD * (2 * i + 1) / (2 * l); nodes += `<path d="M${x} ${Y0}V${Y0 + H}" stroke="#EDEBFF" stroke-dasharray="4 3"/>`; }
      for (let i = 0; i < m; i++) { const y = Y0 + H * (2 * i + 1) / (2 * m); nodes += `<path d="M${X0} ${y}H${X0 + WD}" stroke="#EDEBFF" stroke-dasharray="4 3"/>`; }
      const an = v => `<animate attributeName="opacity" values="${v}" dur="1.6s" repeatCount="indefinite"/>`;
      return `
<svg viewBox="0 0 320 ${H + 30}" role="img" aria-label="Mode (${l},${m},0) d'une salle rectangulaire vue en plan. La pression est maximale dans les coins et change de signe de part et d'autre des lignes nodales, en pointillé.">
<g shape-rendering="crispEdges">${a}${an("1;0;1")}</g><g opacity="0" shape-rendering="crispEdges">${b}${an("0;1;0")}</g>
<rect x="${X0}" y="${Y0}" width="${WD}" height="${H}" fill="none" stroke="${C.ax}" stroke-width="3"/>${nodes}
${T(232, 30, `mode (${l},${m},0)`, 'fill="#FFD166"')}${T(232, 50, `${Lx} m × ${Ly} m`)}
${T(232, 76, "+ / − : signe", 'fill="#FF5C8A"')}${T(232, 96, "- - : nœuds")}
${T(232, 122, "maximum dans")}${T(232, 136, "les coins")}
</svg>`;
    },

    // Rotor de Jeffcott : position du balourd sous et au-dessus de la vitesse critique.
    jeffcott: () => {
      const e = 14;
      const panel = (X, r, lab1, lab2) => {
        const Wv = e * r * r / (1 - r * r), Y = 86;
        return `<circle cx="${X}" cy="${Y}" r="${Math.abs(Wv).toFixed(1)}" fill="none" stroke="${C.grid}" stroke-dasharray="3 4"/>
<g><animateTransform attributeName="transform" type="rotate" from="0 ${X} ${Y}" to="360 ${X} ${Y}" dur="1.2s" repeatCount="indefinite"/>
<circle cx="${X + Wv}" cy="${Y}" r="34" fill="${C.orange}" fill-opacity=".25" stroke="${C.orange}" stroke-width="2"/>
<path d="M${X} ${Y}H${X + Wv}" stroke="#EDEBFF" stroke-width="1.5" stroke-dasharray="3 2"/>
<circle cx="${X + Wv}" cy="${Y}" r="2.5" fill="#EDEBFF"/><circle cx="${X + Wv + e}" cy="${Y}" r="5" fill="${C.pink}"/></g>
<path d="M${X - 6} ${Y}h12M${X} ${Y - 6}v12" stroke="${C.gold}" stroke-width="2.5"/>
${T(X, 152, lab1, 'text-anchor="middle" fill="#FFD166"')}${T(X, 166, lab2, 'text-anchor="middle"')}`;
      };
      return `
<svg viewBox="0 0 320 196" role="img" aria-label="Disque d'un rotor de Jeffcott vu de face. Sous la vitesse critique, le balourd est du côté extérieur de l'orbite. Bien au-dessus, il passe du côté intérieur et se rapproche de l'axe des paliers : c'est l'autocentrage.">
${panel(80, 0.5, "Ω = 0,5 ω_c", "balourd à l'extérieur")}${panel(236, 3, "Ω = 3 ω_c", "autocentrage")}
${T(10, 16, "+ axe des paliers", 'fill="#FFD166"')}${T(310, 16, "● balourd", 'text-anchor="end" fill="#FF5C8A"')}
${T(160, 190, "○ centre du disque · pointillé : orbite", 'text-anchor="middle"')}
</svg>`;
    }
  });

  /* Curseurs : un widget listé ici reçoit un curseur qui redessine la figure. */
  const SL = window.WIDGET_SLIDERS = {
    "onde-stationnaire": { k: "R", label: "|R|", min: 0, max: 1, step: 0.05, v: 0.5, f: v => F(v) },
    "guide-coupure": { k: "r", label: "f / fc", min: 0.3, max: 2, step: 0.05, v: 0.5, f: v => F(v) },
    regimes: { k: "z", label: "ζ", min: 0, max: 2, step: 0.05, v: 0.2, f: v => F(v) },
    "bode-sdof": { k: "z", label: "ζ", min: 0.02, max: 1, step: 0.02, v: 0.1, f: v => F(v) },
    "fourier-gibbs": { k: "n", label: "termes", min: 1, max: 40, step: 1, v: 5, f: v => String(v) },
    repliement: { k: "r", label: "f / fs", min: 0.05, max: 1.5, step: 0.01, v: 1.3, f: v => F(v) },
    "fuite-spectrale": { k: "d", label: "δ (case)", min: 0, max: 0.5, step: 0.05, v: 0.5, f: v => F(v) },
    moyennage: { k: "N", label: "N", min: 1, max: 256, step: 1, v: 100, f: v => String(v) },
  };
  const esc = s => s.replace(/&/g, "&amp;").replace(/'/g, "&#39;");
  const reglette = (name, p) => typeof SL[name] === "function" ? SL[name](p) : SL[name];
  window.widgetHTML = (name, params = {}) => {
    const fn = W[name]; if (!fn) return "";
    const s = reglette(name, params);
    if (!s) return `<div class="figure">${fn(params)}</div>`;
    const p = Object.assign({}, params); if (p[s.k] == null) p[s.k] = s.v;
    return `<div class="figure fig-live" data-w="${name}" data-p='${esc(JSON.stringify(p))}'><div class="fig-svg">${fn(p)}</div>
<label class="fig-ctl"><span>${s.label}</span><input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${p[s.k]}" aria-label="${s.label}"><output>${s.f(p[s.k])}</output></label></div>`;
  };
  document.addEventListener("input", ev => {
    const inp = ev.target;
    if (!inp.matches || !inp.matches(".fig-ctl input")) return;
    const fig = inp.closest(".fig-live"), p = JSON.parse(fig.dataset.p), s = reglette(fig.dataset.w, p);
    p[s.k] = +inp.value; fig.dataset.p = JSON.stringify(p);
    fig.querySelector(".fig-svg").innerHTML = W[fig.dataset.w](p);
    fig.querySelector("output").textContent = s.f(+inp.value);
  });
})();
