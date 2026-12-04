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

