// ForgeDeck : une question de tête sur l'écran d'accueil, avec 3 choix, « pourquoi » et répétition espacée.
// Produits par tools/build_widget.py. main d'abord, puis la branche de travail si le fichier n'y est pas encore.
const RAW = "https://raw.githubusercontent.com/ryanbacc/ForgeDeck/", BRANCH = "claude/project-thread-hfp9bc";
const read = async path => { let r = await fetch(RAW + "main/" + path); if (r.status === 404) r = await fetch(RAW + BRANCH + "/" + path); if (r.status === 404) return null; if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); };
const SITE = "https://ryanbacc.github.io/ForgeDeck/#/carte/";
const TURN = 3 * 3600000;                          // une nouvelle question toutes les 3 heures
const INTERVALS = [1, 3, 7, 16, 35, 90, 180];   // boîtes de Leitner, comme dans l'appli (progress.js)
// Paquet de départ : sert tant que le dépôt n'a pas répondu.
const START = [
  ["aco-db-009", "acoustique", "+20 dB de niveau : par combien la pression est-elle multipliée ?", "Par 10", "La pression compte en 20 log, l'énergie en 10 log. Repères : +6 dB double la pression, +3 dB double la puissance.", "Par 100", "Par 20"],
  ["vib-sdof-011", "vibrations", "Même raideur, masse ×4. Que fait la fréquence propre ?", "Elle est divisée par 2", "La raideur rappelle, la masse résiste. La fréquence propre varie comme la racine de k/m.", "Elle est divisée par 4", "Elle ne change pas"],
  ["vac-tl-001", "vibroacoustique", "Loi de masse : la fréquence double. Que fait l'isolement ?", "+6 dB", "L'inertie domine : plus tu secoues vite une masse, moins elle suit. Doubler la masse donne aussi +6 dB.", "+3 dB", "+12 dB"],
  ["aco-ondes-009", "acoustique", "Pourquoi le son va-t-il plus vite dans l'eau que dans l'air ?", "L'eau est bien moins compressible", "Célérité = racine de raideur sur inertie. L'eau est 800 fois plus dense, mais environ 15 000 fois plus raide.", "L'eau est bien plus dense", "Ses molécules sont plus proches"],
  ["vib-sdof-013", "vibrations", "À la résonance, qu'est-ce qui limite l'amplitude ?", "L'amortissement", "Raideur et inertie se compensent. Seul l'amortisseur équilibre la force. Amplification : environ 1/(2ζ).", "La raideur", "La masse"],
  ["aco-ondes-010", "acoustique", "Le son passe de l'air à l'eau. Qu'est-ce qui ne change pas ?", "La fréquence", "L'interface impose son rythme aux deux milieux. À 1 kHz, la longueur d'onde passe de 34 cm à 1,5 m.", "La longueur d'onde", "La célérité"],
  ["mec-rdm-003", "mecanique", "Hauteur d'une poutre divisée par 2. Sa raideur en flexion ?", "Divisée par 8", "L'inertie de section varie comme la hauteur au cube. La masse, elle, baisse seulement de moitié.", "Divisée par 2", "Divisée par 4"],
  ["vac-ray-002", "vibroacoustique", "Sous la fréquence critique, par où rayonne une plaque ?", "Par ses coins, puis ses bords", "Au centre, les zones voisines en opposition échangent du fluide sans rayonner. Au bord, rien ne les compense.", "Par son centre", "Par toute sa surface"],
  ["hyd-tl-003", "hydroacoustique", "Vu de l'eau, à quoi ressemble la surface de la mer pour le son ?", "Un miroir qui inverse le signe", "L'air ne résiste pas : la pression s'annule à la surface. Coefficient de réflexion en pression : −1.", "Un mur rigide, même signe", "Une fenêtre transparente"],
  ["aco-refl-006", "acoustique", "Pourquoi un plongeur entend-il si mal une voix du bord ?", "Impédances trop différentes", "Le ρc de l'eau est 3600 fois celui de l'air. L'onde rebondit : 99,9 % de l'énergie est réfléchie.", "L'eau absorbe vite la voix", "Le son va trop vite dans l'eau"],
  ["vib-sdof-010", "vibrations", "À la fréquence propre, quel retard du déplacement sur la force ?", "Un quart de période (90°)", "La force pousse dans le sens de la vitesse, comme sur une balançoire. C'est vrai pour tout amortissement.", "Aucun, ils sont en phase", "Une demi-période (180°)"],
  ["vac-tl-004", "vibroacoustique", "Mur à 50 dB, trou de 1 % de la surface. Isolement total ?", "Environ 20 dB", "Le trou laisse passer 1 % de l'énergie, soit 20 dB. Le mur ne compte plus : la fuite fixe le résultat.", "Environ 49 dB", "Environ 40 dB"],
  ["hel-cav-003", "helices", "La cavitation apparaît : que fait le spectre rayonné ?", "Le large bande monte d'un coup", "Chaque bulle qui implose claque brièvement. Un choc bref contient toutes les fréquences, surtout les hautes.", "Seules les raies de pale montent", "Il baisse, les bulles l'absorbent"],
  ["mat-four-002", "maths", "Retarder un signal : que devient son spectre ?", "Seule la phase change", "Le module reste le même : décaler n'ajoute aucune fréquence. La phase décroît linéairement avec f.", "Il se décale en fréquence", "Son module baisse"],
  ["aco-sph-001", "acoustique", "Petite source, champ libre : la distance double. Le niveau ?", "Il baisse de 6 dB", "L'énergie s'étale sur une sphère 4 fois plus grande. Comme la même peinture étalée sur un plus gros ballon.", "Il baisse de 3 dB", "Il baisse de 12 dB"],
  ["vib-impedance-006", "vibrations", "Loin au-dessus de f₀, quel élément contrôle la réponse ?", "La masse", "Raideur sous f₀, amortissement autour, masse au-dessus. Secoue vite un objet lourd : il ne suit plus.", "La raideur", "L'amortissement"],
  ["aco-sph-004", "acoustique", "Longue route au trafic dense : la distance double. Le niveau ?", "Il baisse de 3 dB", "L'énergie s'étale sur un cylindre, pas sur une sphère. La surface double au lieu de quadrupler.", "Il baisse de 6 dB", "Il ne change presque pas"],
  ["prog-sig-001", "programmation", "Welch : segments 8 fois plus longs, même durée. Quel effet ?", "Plus fin, mais plus bruité", "La résolution s'améliore, mais il reste moins de segments à moyenner. On échange finesse contre stabilité.", "Plus fin et moins bruité", "Moins fin, mais plus lisse"],
  ["vac-tl-002", "vibroacoustique", "Amortir une paroi : dans quelle zone cela isole-t-il mieux ?", "Dès la fréquence critique", "Au-dessous, la masse décide seule. À partir de la coïncidence, la plaque résonne et l'amortissement compte.", "Sous la fréquence critique", "Partout de la même façon"],
  ["aco-sal-002", "acoustique", "Dimensions d'une salle ×2, mêmes parois. La réverbération ?", "Elle dure 2 fois plus", "Le volume stocke l'énergie, la surface l'absorbe. Volume ×8, surface ×4 : le rapport double.", "Elle ne change pas", "Elle dure 4 fois plus"],
  ["vib-iso-007", "vibrations", "Pour isoler une pompe : plots souples ou raides ?", "Souples", "La fréquence propre doit être bien plus basse que l'excitation. L'isolation commence à √2 fois f₀.", "Raides", "Peu importe, s'ils amortissent bien"],
  ["aco-refl-002", "acoustique", "Onde sur un mur rigide : que fait la pression au mur ?", "Elle double (+6 dB)", "Le mur bloque la vitesse. L'onde réfléchie repart en phase et s'ajoute à l'onde incidente.", "Elle s'annule", "Elle ne change pas"],
  ["mec-rdm-010", "mecanique", "Pourquoi un profil en I est-il si raide en flexion ?", "Sa matière est loin de l'axe", "Près de l'axe neutre, la matière travaille peu. Les semelles portent la flexion, l'âme les tient écartées.", "Son acier est plus résistant", "Il a plus de matière"],
  ["vac-coq-005", "vibroacoustique", "Coque plongée dans l'eau : quels modes baissent le plus ?", "Ceux à faible n", "Leur déformée est large, donc beaucoup d'eau suit la paroi. À grand n, l'eau bouge seulement près de la coque.", "Ceux à grand n", "Tous, du même facteur"],
  ["vib-sdof-007", "vibrations", "Bien au-dessus de f₀, amortir plus aide-t-il à isoler ?", "Non, la force transmise monte", "L'amortisseur devient un chemin vers le sol. Il aide à passer la résonance, il gêne l'isolation.", "Oui, la force transmise baisse", "Non, cela ne change rien"],
  ["aco-db-002", "acoustique", "Deux ondes égales arrivent en phase. Combien de dB en plus ?", "+6 dB", "Les pressions s'ajoutent : ×2. Deux sources sans lien de phase ajoutent seulement leurs énergies : +3 dB.", "+3 dB", "+10 dB"],
  ["hyd-prop-002", "hydroacoustique", "+1 °C, +1 psu ou +100 m : quoi change le plus la célérité ?", "+1 °C : environ +3,6 m/s", "+100 m donne environ +1,6 m/s, +1 psu environ +1,2 m/s. La température façonne la couche de surface.", "+1 psu : environ +12 m/s", "+100 m : environ +16 m/s"],
  ["vib-iso-001", "vibrations", "Deux étages de suspension en série : quelle pente d'isolation ?", "24 dB par octave", "Chaque étage filtre à 12 dB par octave. En série, les pentes s'ajoutent, au-dessus des résonances.", "12 dB par octave", "18 dB par octave"],
  ["aco-mat-002", "acoustique", "Une laine trop comprimée absorbe moins. Pourquoi ?", "L'onde rebondit sans entrer", "Pour absorber, il faut d'abord laisser entrer. Trop résistive, la laine se comporte presque comme un mur.", "Elle est devenue trop mince", "Ses pores laissent tout passer"],
  ["vac-num-004", "vibroacoustique", "Calculer la coque à vide, puis l'eau : pourquoi est-ce faux ?", "L'eau change les modes", "La masse d'eau entraînée est du même ordre que celle de la coque. Il faut résoudre les deux ensemble.", "L'eau amortit seulement", "L'eau raidit la coque"],
  ["aco-imp-006", "acoustique", "Le ρc d'une onde plane dépend-il de la fréquence ?", "Non, du milieu seulement", "C'est la carte d'identité du fluide. Air : environ 413 Pa·s/m. Eau : environ 1,5 million.", "Oui, il croît avec elle", "Oui, il baisse avec elle"],
  ["vib-mdof-009", "vibrations", "De quoi dépend un mode propre ?", "De la masse et de la raideur", "C'est une forme qui vibre seule à sa fréquence. L'excitation choisit quels modes répondent, pas leur forme.", "De la force appliquée", "Du point où l'on mesure"],
  ["vac-fl-001", "vibroacoustique", "Tôle dans l'eau : quelle épaisseur d'eau entraîne-t-elle ?", "Environ λ/6 de la flexion", "Comme une main agitée dans un bain : seule l'eau proche suit. Onde plus longue, manteau d'eau plus lourd.", "Environ 1 cm, toujours", "Toute l'eau autour"],
  ["aco-src-002", "acoustique", "Petite source dans un coin : quel gain en champ direct ?", "+9 dB", "À puissance fixe, l'énergie part dans un huitième d'espace. Chacun des trois plans rigides ajoute 3 dB.", "+3 dB", "+6 dB"],
  ["vib-cont-002", "vibrations", "Onde de flexion : l'énergie va-t-elle plus vite que la phase ?", "Oui, 2 fois plus vite", "La flexion est dispersive : les aigus vont plus vite. La vitesse de groupe vaut deux fois la vitesse de phase.", "Non, à la même vitesse", "Non, 2 fois moins vite"],
  ["aco-aero-002", "acoustique", "Petit appendice dans un courant : la vitesse double. Le bruit ?", "+18 dB", "L'effort varie en U², sa fréquence en U : pression en U³, puissance en U⁶. Un drapeau claque plus fort et plus vite.", "+6 dB", "+12 dB"],
  ["mec-rdm-009", "mecanique", "Poutre sur 2 appuis chargée au milieu : où est la traction ?", "En bas", "La poutre se courbe : le haut raccourcit, le bas s'allonge. D'où les aciers en bas d'une poutre en béton.", "En haut", "Au milieu de la hauteur"],
  ["vac-coq-001", "vibroacoustique", "Cylindre mince : le rayon double. Sa fréquence d'anneau ?", "Divisée par 2", "L'onde de compression fait un tour par période. Tour deux fois plus long, fréquence moitié. L'épaisseur ne joue pas.", "Divisée par 4", "Inchangée"],
  ["hel-cav-002", "helices", "Où la cavitation d'hélice apparaît-elle souvent en premier ?", "Au tourbillon de bout de pale", "Le cœur du tourbillon est la zone de plus basse pression. L'eau s'y vaporise donc d'abord.", "Au milieu de la pale", "Au bord de fuite"],
  ["mat-edo-006", "maths", "Résonance sans amortissement : comment croît l'amplitude ?", "Linéairement avec le temps", "Chaque cycle apporte la même poussée, bien placée. Rien ne dissipe, donc l'amplitude monte sans fin.", "Exponentiellement", "Elle reste bornée"],
];   // id, domaine, question, réponse, pourquoi, 2 mauvais choix
const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight, MID = { verticalAlignment: Alignment.CenterVertically };
// Mêmes couleurs en thème clair et sombre, comme l'appli : rien ne dépend du thème du téléphone.
const BASE = { ground: "#1C1E52", ink: "#FFFFFF", soft: "#DAD8F7", box: "#4A4DA6", line: "#A9ACF0", accent: "#FFD166", onAccent: "#0F1030", track: "#4A4D9A", good: "#9BE36B", bad: "#FFB09A" };
// Couleurs de domaine de l'appli (theme.css).
const DOMAINS = { acoustique: ["Acoustique", "#EDE86A", "Acou."], vibrations: ["Vibrations", "#FFB86B", "Vibr."], vibroacoustique: ["Vibroacoustique", "#6FE0E0", "Vibro"], hydroacoustique: ["Hydroacoustique", "#7FB7FF", "Hydro"], helices: ["Hélices", "#9BE36B", "Hél."], mecanique: ["Mécanique", "#FF8F6B", "Méca"], maths: ["Maths", "#F7A8D8"], programmation: ["Programmation", "#C9A2FF", "Code"] };
const domainOf = d => DOMAINS[d] ?? [d, "#C9C7F0"];

const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 ? { lineHeight: size * LEAD } : {}), ...more });
const LEAD = 1.22;
// Le mode sombre forcé de certains téléphones (Xiaomi) noircit les grands aplats, mais garde les textes et les traits.
// Règle : aucun texte ne compte sur un aplat. Boutons = contour et texte clairs sur le fond.
const plate = (onClick, m, high, main, child) => Box(m.height(high).border(main ? 2 : 1, main ? BASE.accent : BASE.line, CircleShape).clip(CircleShape).clickable(onClick), { contentAlignment: Alignment.Center }, child);
const pill = (text, onClick, m, high, main, size = 15) => plate(onClick, m, high, main, say(text, size, SemiBold, main ? BASE.accent : BASE.ink));
const round = (icon, says, onClick, m, high, main) => plate(onClick, m, high, main, Icon(icon, M.size(20), { bold: true, tint: main ? BASE.accent : BASE.ink, contentDescription: says }));

// Nombre de lignes d'un texte dans une largeur, compté large ; Infinity si un mot ne tient pas.
const linesOf = (text, size, room, k) => { let n = 1, x = 0; for (const w of text.split(/ (?![?:;!])|(?<=-)/)) { const l = w.length * size * k; if (l > room) return Infinity; if (x && x + size * 0.3 + l > room) { n++; x = l; } else x += (x ? size * 0.3 : 0) + l; } return n; };
const fit = (text, sizes, room, high, ctx, k = 0.54) => { const f = ctx.fontScale; for (const size of sizes) { const n = linesOf(text, size * f, room, k); if (n * size * f * LEAD <= high) return { size, lines: n, high: n * size * f * LEAD }; } return null; };

const deckOf = s => s.deck ?? START;
const dayOf = ms => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000);
// Ordre pseudo-aléatoire, mêlé par domaine, rebattu toutes les 4 semaines. Fixe entre deux battages : render() doit rester stable.
const hash = text => { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619); h = Math.imul(h ^ (h >>> 15), 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
const shuffled = (deck, now) => {
  const seed = Math.floor(dayOf(now) / 28), groups = {};
  for (const c of deck) (groups[c[1]] ??= []).push([hash(c[0] + seed), c]);
  return Object.entries(groups).flatMap(([d, g]) => g.sort((a, b) => a[0] - b[0]).map(([, c], i) => [(i + hash(d + i + seed)) / g.length, c])).sort((a, b) => a[0] - b[0]).map(x => x[1]);
};
const stock = (s, now) => {
  const day = dayOf(now), deck = deckOf(s), due = [], fresh = [], later = [];
  for (const c of deck) { const b = s.boxes[c[0]]; (!b ? fresh : b[1] <= day ? due : later).push(c); }
  return { due, fresh, later };
};
// File d'attente : cartes dues, complétées à 6 par des nouvelles, pour que l'affichage tourne sans noyer les révisions. Une carte passée attend que 8 autres soient jouées. Une carte due revient toujours à sa date.
const queue = (s, now) => {
  const { due, fresh, later } = stock(s, now), order = shuffled(deckOf(s), now), last = s.recent[s.recent.length - 1]?.[0], cut = order.findIndex(c => c[0] === last) + 1, ring = [...order.slice(cut), ...order.slice(0, cut)];
  const take = (set, blocked) => ring.filter(c => set.includes(c) && !s.recent.some(([id, skipped]) => id === c[0] && blocked(skipped)));
  let parts = [take(due, skipped => skipped), take(fresh, skipped => skipped)];
  if (parts[0].length) parts[1] = parts[1].slice(0, Math.max(0, 6 - parts[0].length));
  if (!parts[0].length && !parts[1].length) parts = [take(later, () => true)];
  if (!parts.some(p => p.length)) parts = [take(deckOf(s), () => false)];
  let domain = cut ? order[cut - 1][1] : null;   // jamais deux fois le même domaine de suite, si le paquet le permet
  return parts.flatMap(p => { const out = []; while (p.length) { const i = Math.max(0, p.findIndex(c => c[1] !== domain)), [c] = p.splice(i, 1); domain = c[1]; out.push(c); } return out; });
};
const isOpen = (s, now) => !!s.open && now - s.open.at < TURN && deckOf(s).some(c => c[0] === s.open.id);
// Sans réponse, la file avance d'une carte par créneau de 3 heures.
const current = (s, now) => { if (isOpen(s, now)) return deckOf(s).find(c => c[0] === s.open.id); const q = queue(s, now); return q[Math.max(0, Math.floor(now / TURN) - s.slot) % q.length]; };
const played = (s, id, now, skipped) => { s.recent = [...s.recent.filter(x => x[0] !== id), [id, skipped]].slice(-8); s.slot = Math.floor(now / TURN); s.open = null; };
// Les 3 choix sont des rangs dans la carte : 3 = la réponse, 5 et 6 = les erreurs. Leur ordre change à chaque révision, jamais entre l'affichage et le toucher.
const RIGHT = 3, picksOf = (s, c) => [RIGHT, 5, 6].map(i => [hash(c[0] + i + (s.boxes[c[0]]?.[1] ?? 0)), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

// Schémas et graphes : le fichier entier dépasse la mémoire du widget (64 Ko). On garde la carte affichée et les suivantes.
const loadFigures = async (s, now) => {
  const all = await read("widget/figures.json"); if (!all) return;
  const q = queue(s, now), at = Math.max(0, Math.floor(now / TURN) - s.slot) % q.length, ids = [...new Set([current(s, now)[0], ...q.slice(at, at + 12).map(c => c[0])])];
  s.figs = {}; let size = 0; const limit = Math.min(22000, 54000 - JSON.stringify(s).length);   // place restante
  for (const id of ids) { const f = all[id] ?? null, n = JSON.stringify(f).length; if (size + n > limit) break; size += n; s.figs[id] = f; }
};
const figureNow = async ctx => { if (ctx.size === "large" && !(current(ctx.state, ctx.now)[0] in (ctx.state.figs ?? {}))) try { await loadFigures(ctx.state, ctx.now); } catch (e) { console.log(String(e)); } };   // sans réseau : la question s'affiche sans figure
// Une figure (format de tools/widget_figures.mjs) : traits clairs, légendes en vrai texte par-dessus.
const PALETTE = { t: "#DAD8F7", l: "#C9C7F0", b: "#7FB7FF", o: "#FFB86B", g: "#FFD166", m: "#2EE6A8", f: "#7F83CC", r: "#565AA8", s: "#1C1E52", p: "#FF8FAE" };
const figure = (fig, k, F, m = M) => Box(m.size(320 * k, fig.h * k).semantics({ contentDescription: fig.a }),
  Canvas(M.size(320 * k, fig.h * k), { viewport: [320, fig.h] }, d => fig.d.forEach(([c, w, dash, o, p]) => d.drawPath({ path: Path(p), color: w ? PALETTE[c] : Color(PALETTE[c]).copy({ alpha: o }), ...(w ? { style: Stroke({ width: Math.max(1, w * k), ...(dash === 2 ? { cap: StrokeCap.Round } : dash ? { pathEffect: PathEffect.dashPathEffect([5, 4]) } : {}) }) } : {}) }))),
  fig.t.map(([x, y, side, size, c, text]) => { const z = Math.max(size < 12 ? 9 : 10.5, size * k), w = (side === 1 ? 2 * Math.min(x, 320 - x) : side ? x : 320 - x) * k; return Text(text, M.offset(side === 1 ? x * k - w / 2 : side ? 0 : x * k, y * k - z * 0.95).width(w), { fontSize: z / F, fontWeight: size < 12 ? Normal : SemiBold, color: PALETTE[c], letterSpacing: 0, maxLines: 1, softWrap: false, textAlign: [TextAlign.Start, TextAlign.Center, TextAlign.End][side] }); }));

widget = {
  initialState: { deck: null, boxes: {}, open: null, recent: [], slot: 0, figs: {} },
  refreshMinutes: 180,
  leftOut: { small: ["refresh", "graph", "step"], tall: ["refresh", "choose", "graph", "step"], wide: ["choose", "graph", "step"], large: ["choose", "graph", "step"] },   // choose : si la question et ses choix ne tiennent pas ensemble ; graph et step : grand format, si la carte a un graphe
  async load(ctx) {
    const data = await read("app/data/widget.json");
    if (!data) return;                             // fichier absent : le paquet déjà chargé reste
    const { cards, faux } = data, text = (a, n) => Array.isArray(a) && a.length >= n && a.slice(0, n).every(x => typeof x === "string");
    if (!Array.isArray(cards) || !cards.length || !cards.every(c => text(c, 5))) throw new Error("format");
    const deck = cards.map((c, i) => text(faux?.[i], 2) ? [...c.slice(0, 5), ...faux[i].slice(0, 2)] : null).filter(Boolean);   // sans choix, une question ne s'affiche pas
    if (deck.length) ctx.state.deck = deck.slice(0, 150);
    await loadFigures(ctx.state, ctx.now);
  },
  timeline(ctx) { const first = (Math.floor(ctx.now / TURN) + 1) * TURN; const at = Array.from({ length: 8 }, (_, i) => first + i * TURN + 1000); if (isOpen(ctx.state, ctx.now)) at.push(ctx.state.open.at + TURN + 1000); return at.sort((a, b) => a - b).map(t => ({ at: t, state: {} })); },   // et la réponse se referme après 3 h
  actions: {
    choose(ctx, a) { ctx.state.open = { id: a.id, at: ctx.now }; },
    async skip(ctx, a) { played(ctx.state, a.id, ctx.now, true); await figureNow(ctx); },   // ne touche pas à la révision
    async next(ctx) { ctx.state.open = null; await figureNow(ctx); },
    graph(ctx, a) { if (ctx.state.open) ctx.state.open.graph = !!a.on; },
    step(ctx, a) { if (ctx.state.open) ctx.state.open.k = a.k; },
    pick(ctx, a) {
      const s = ctx.state, day = dayOf(ctx.now), old = s.boxes[a.id], early = !!old && old[1] > day;
      if (s.open?.id === a.id && s.open.pick) return;      // déjà corrigée
      if (a.pick !== RIGHT) { const box = old ? Math.max(0, Math.min(old[0] - 2, 2)) : 0; s.boxes[a.id] = [box, day + INTERVALS[box]]; }
      else if (!early) { const box = old ? Math.min(old[0] + 1, INTERVALS.length - 1) : 1; s.boxes[a.id] = [box, day + INTERVALS[box]]; }
      played(s, a.id, ctx.now, false);                    // révision réussie en avance : la boîte ne monte pas
      s.open = { id: a.id, at: ctx.now, pick: a.pick };
    },
    async refresh(ctx) { await widget.load(ctx); },
  },
  render(ctx) {
    const s = ctx.state, W = ctx.width, H = ctx.height, f = ctx.size, F = ctx.fontScale;
    const card = current(s, ctx.now), [id, domain, question, answer, why] = card, { due, fresh } = stock(s, ctx.now), [name, mate] = domainOf(domain), deck = deckOf(s), K = { ...BASE, mate };
    const open = isOpen(s, ctx.now), done = open && !!s.open.pick, ok = done && s.open.pick === RIGHT;
    const flat = f === "wide" && H < 160, tiny = !flat && ((f === "small" && (H < 190 || W < 150 || open)) || (f === "wide" && H < (done ? 230 : 200))), E = W < 150 || H < 130 ? 16 : 20, room = W - 2 * E;
    const shell = (...kids) => MaterialTheme({ colorScheme: { primary: K.accent, onPrimary: K.onAccent } }, Surface({ color: K.ground, contentColor: K.ink }, Box(M.fillMaxSize().border(3, K.mate, WidgetCornerShape), ...kids)));
    const gap = { horizontalArrangement: Arrangement.spacedBy(8) }, high = f === "large" ? 44 : tiny ? 32 : 40;

    // Les 3 choix : contour et texte clairs. choices() rend la plus grande taille qui tient dans la place donnée, ou null.
    const picks = picksOf(s, card), choice = (i, size, lines, m, pad = 10) => Box(m.border(1, K.line, RoundedCornerShape(12)).clip(RoundedCornerShape(12)).clickable(action("pick", { id, pick: i })).padding({ horizontal: pad, vertical: 2 }), { contentAlignment: Alignment.CenterStart }, say(card[i], size, Medium, K.ink, M, { maxLines: lines }));
    const choices = (width, space, sizes, tight = 6) => {
      for (const size of sizes) {
        const n = picks.map(i => linesOf(card[i], size * F, width - 26, 0.6)); if (!n.every(Number.isFinite)) continue;
        const need = n.map(x => Math.max(34, x * size * F * LEAD + 8)), top = Math.max(...need), rows = 3 * top + 2 * tight <= space ? need.map(() => Math.max(top, Math.min(52, Math.floor((space - 2 * tight) / 3)))) : need, total = rows.reduce((a, b) => a + b, 2 * tight);
        if (total <= space) return { high: total, size, node: Column(M.width(width), { verticalArrangement: Arrangement.spacedBy(tight) }, picks.map((i, j) => choice(i, size, n[j], M.fillMaxWidth().height(rows[j])))) };
      }
      return null;
    };
    // Dernier recours, pour les plus petites cases : une liste à faire défiler.
    const scroll = (width, space) => {
      const long = picks.some(i => linesOf(card[i], 13 * F, width - 26, 0.6) === Infinity), size = long ? 11 / F : 13, pad = long ? 4 : 10, n = Math.max(...picks.map(i => Math.min(9, linesOf(card[i], size * F, width - 2 * pad - 6, 0.6)))), k = Math.max(1, Math.min(3, Math.floor(space / (n * size * F * LEAD + 14))));
      return LazyColumn(M.fillMaxSize(), items(picks, { key: i => i }, i => Box(M.fillMaxWidth().fillParentMaxHeight(1 / k).padding({ vertical: 3 }), choice(i, size, n, M.fillMaxSize(), pad))));
    };

    const says = "Autre question", skip = action("skip", { id }), next = action("next");
    // Bouton « Autre question » : en mots si la largeur le permet, sinon en flèche.
    const other = (onClick, width, m, main) => says.length * 8.6 * F + 24 <= width ? pill(says, onClick, m, high, main) : 8 * 8.6 * F + 20 <= width ? pill("Suivante", onClick, m, high, main) : round("arrowRight", says, onClick, m, high, main);
    const verdictOnly = room < 130, big = f === "large", verdict = Row({ ...MID, horizontalArrangement: Arrangement.spacedBy(4) }, Icon(ok ? "check" : "x", M.size(20), { bold: true, tint: ok ? K.good : K.bad, contentDescription: verdictOnly ? (ok ? "Exact" : "Raté") : null }), verdictOnly ? null : say(ok ? "Exact" : "Raté", 15, Bold, ok ? K.good : K.bad)), verdictW = verdictOnly ? 20 : 26 + 5 * 9 * F;

    if (flat) {   // téléphone couché : une seule ligne
      const line = (...kids) => shell(Row(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { ...MID, horizontalArrangement: Arrangement.spacedBy(12) }, ...kids));
      if (open && !done) {
        const w = Math.floor((room - 16) / 3), size = [15, 13].find(z => picks.every(i => linesOf(card[i], z * F, w - 26, 0.6) * z * F * LEAD + 4 <= H - 24));
        return line(size ? Row(M.weight(1).fillMaxHeight(), gap, picks.map(i => choice(i, size, 9, M.weight(1).fillMaxHeight()))) : Box(M.weight(1).fillMaxHeight(), scroll(room, H - 24)));
      }
      const side = room - 12 - (done ? 48 : 96), q = fit(question, [20, 17, 15, 13], side, H - 24, ctx) ?? { size: 13, lines: 5 }, a = fit(answer, [20, 17, 15], side - 24, H - 24, ctx, 0.58) ?? { size: 13, lines: 2, high: 40 }, w = fit(why, [15, 13], side, H - 28 - a.high, ctx);
      return line(Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, done ? [Row(M.fillMaxWidth(), { ...MID, horizontalArrangement: Arrangement.spacedBy(4) }, Icon(ok ? "check" : "x", M.size(20), { bold: true, tint: ok ? K.good : K.bad, contentDescription: ok ? "Exact" : "Raté" }), say(answer, a.size, Bold, K.accent, M.weight(1), { maxLines: a.lines })), w ? say(why, w.size, Normal, K.ink, M, { maxLines: w.lines }) : null] : say(question, q.size, Bold, K.ink, M, { maxLines: q.lines })),
        done ? round("arrowRight", says, next, M.width(48), 48, true) : Row(gap, round("listBullet", "Voir les choix", action("choose", { id }), M.width(44), 44, true), round("arrowRight", says, skip, M.width(44), 44)));
    }

    // Le cadre et le nom portent la couleur du domaine, comme le bord des cartes de l'appli.
    const head = tiny ? E - 6 : E + 18 * F, status = due.length ? due.length + " à revoir" : fresh.length ? fresh.length + " nouvelles" : "À jour";
    const band = tiny ? Spacer(M.height(head))
      : Row(M.fillMaxWidth().height(head).padding({ start: E, end: E, top: E }), { ...MID, ...gap },
        say(name.length * 9 * F > room ? domainOf(domain)[2] ?? name : name, 15, SemiBold, K.mate, M.weight(1)), W >= 250 && done && big ? [verdict, IconButton(M.size(20).requiredSize(32), { onClick: openUrl(SITE + id + "/verso") }, Icon("arrowUpRight", M.size(20), { tint: K.ink, contentDescription: "Ouvrir la carte complète" }))] : W >= 250 ? [W >= 300 ? say(status, 13, Medium, K.soft) : null, IconButton(M.size(20).requiredSize(32), { onClick: action("refresh") }, Icon("arrowClockwise", M.size(20), { tint: K.ink, contentDescription: "Actualiser les questions" }))] : null);
    const top = tiny ? 6 : 12, end = tiny ? 12 : 16, all = H - head - top - end, base = all - high - 8;
    const page = (...kids) => shell(Column(M.fillMaxSize(), band, Column(M.weight(1).padding({ start: E, end: E, top, bottom: end }), ...kids)));

    // Grands formats : la mémoire par domaine, s'il reste de la place. Très haut : une ligne par domaine ; sinon une barre découpée.
    const groups = Object.keys(DOMAINS).map(d => { const all = deck.filter(c => c[1] === d); return { d, all: all.length, seen: all.filter(c => s.boxes[c[0]]).length }; }).filter(g => g.all);
    const memoryFor = left => {
      const two = W >= 300, colW = two ? (room - 24) / 2 : room, half = Math.ceil(groups.length / 2), pitch = f === "tall" || f === "large" ? [34, 30, 26, 22, 20].find(p => left - 24 >= (two ? half : groups.length) * p * F) : null;
      const cell = g => Row(M.fillMaxWidth().height(pitch * F), { ...MID, ...gap }, Box(M.size(10).background(domainOf(g.d)[1], CircleShape)),
        say(colW < 150 * F ? domainOf(g.d)[2] ?? domainOf(g.d)[0] : domainOf(g.d)[0], 13, g.d === domain ? Bold : Normal, K.ink, M.weight(1)), say(g.seen + "/" + g.all, 13, g.d === domain ? Bold : Normal, K.soft, M, { fontFeatureSettings: "tnum" }));
      if (pitch) return two ? Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(24) }, Column(M.weight(1), groups.slice(0, half).map(cell)), Column(M.weight(1), groups.slice(half).map(cell))) : LazyColumn(M.height(groups.length * pitch * F), items(groups, { key: g => g.d }, g => Box(M.fillMaxWidth().fillParentMaxHeight(1 / groups.length), { contentAlignment: Alignment.Center }, cell(g))));
      if (f === "small" || left < 24 + 40 * F) return null;
      return Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(6) }, say(deck.length - fresh.length + " vues sur " + deck.length, 13, Normal, K.soft),
        Row(M.fillMaxWidth().height(8).semantics({ contentDescription: "Questions vues par domaine" }), { horizontalArrangement: Arrangement.spacedBy(3) }, groups.map(g => Box(M.weight(g.all).fillMaxHeight().clip(CircleShape).background(g.d === domain && !g.seen ? domainOf(g.d)[1] : K.track), g.seen ? Box(M.fillMaxWidth(g.seen / g.all).fillMaxHeight().background(domainOf(g.d)[1], CircleShape)) : null))));
    };
    const withMemory = (left, foot) => { const m = memoryFor(left); return [Spacer(M.weight(1)), m ? [m, Spacer(M.height(12))] : Spacer(M.height(8)), foot]; };

    // Grand format : schéma avec la question, graphe avec la réponse. Pied fixe : « Autre question » à gauche, l'autre action à droite.
    const half = (room - 8) / 2, fz = 14 * 8 * F + 24 <= half ? 15 : 13, seen = deck.length - fresh.length + " vues sur " + deck.length;
    const duo = (onClick, main, right) => Row(M.fillMaxWidth(), { ...MID, ...gap }, pill(14 * 0.53 * fz * F + 20 <= half ? says : "Suivante", onClick, M.weight(1), high, main, fz), right ? pill(right[0], right[1], M.weight(1), high, right[2], fz) : say(seen, 13, Normal, K.soft, M.weight(1), { textAlign: TextAlign.Center }));
    const figs = big ? s.figs?.[id] : null, scheme = figs?.s, g = figs?.g, fitK = (fig, space) => Math.min(room / 320, space / fig.h, 1.25), middle = (fig, k) => Box(M.fillMaxWidth(), { contentAlignment: Alignment.Center }, figure(fig, k, F));
    if (big && !done && scheme) {
      for (const [qs, cs] of [[20, 17], [20, 15], [17, 15], [15, 15], [15, 13]]) {   // tout ensemble, si la place le permet
        const q = fit(question, [qs], room, 999, ctx), c = q && choices(room, 999, [cs], 8), low = c && 3 * 38 + 16, least = c && choices(room, Math.max(low, base - q.high - 24 - 0.7 * scheme.h), [cs], 8), k = least && fitK(scheme, base - q.high - 24 - least.high);
        if (k >= 0.7) return page(say(question, qs, Bold, K.ink, M, { maxLines: q.lines }), Spacer(M.weight(1)), middle(scheme, k), Spacer(M.weight(1)), least.node, Spacer(M.height(8)), duo(skip, false));
      }
      if (!open) for (const qs of [20, 17, 15, 13]) {   // sinon le schéma d'abord, les choix au toucher
        const q = fit(question, [qs], room, 999, ctx), k = q && fitK(scheme, base - q.high - 12);
        if (k >= (qs > 13 ? 0.75 : 0.6)) return page(say(question, qs, Bold, K.ink, M, { maxLines: q.lines }), Spacer(M.weight(1)), middle(scheme, k), Spacer(M.weight(1)), Spacer(M.height(8)), duo(skip, false, ["Choix", action("choose", { id }), true]));
      }
    }
    if (big && done && g && s.open.graph) {
      const i = Math.max(0, Math.min(g.v.length - 1, s.open.k ?? g.i)), [value, readout, curve, dot] = g.v[i], moves = !!g.v[1]?.[2], title = g.n + " : " + value, k = fitK(g, base - 40), a = fit(answer, [17, 15], room, base - 48 - g.h * k, ctx, 0.58);
      const turn = (icon, says, to) => round(icon, says, action("step", { k: Math.max(0, Math.min(g.v.length - 1, to)) }), M.width(36).alpha(g.v[to] ? 1 : 0.35), 36);
      const lines = [...g.d, ...(moves && i !== g.i ? [["b", 1.5, 1, 0, g.v[g.i][2]]] : []), ["g", 2.5, 0, 0, curve || g.v[0][2]], ...(dot ? [["p", 10, 2, 0, "M" + dot[0] + " " + dot[1] + "L" + (dot[0] + 0.1) + " " + dot[1]]] : [])];
      const t = fit(title, [15, 13], room - 88, 36, ctx) ?? { size: 13, lines: 2 };
      return page(a ? [say(answer, a.size, Bold, K.accent, M, { maxLines: a.lines }), Spacer(M.height(4))] : null, Row(M.fillMaxWidth(), { ...MID, ...gap }, say(title, t.size, SemiBold, K.ink, M.weight(1), { maxLines: t.lines }), turn("minus", "Diminuer : " + g.n, i - 1), turn("add", "Augmenter : " + g.n, i + 1)), Spacer(M.weight(1)), middle({ ...g, d: lines, t: readout ? [...g.t, [308, 16, 2, 13, "p", readout]] : g.t }, k), Spacer(M.weight(1)), duo(next, true, ["Pourquoi", action("graph", { on: 0 })]));
    }

    if (!done) {
      const w = Math.floor((room - 16) * 0.52), left = room - 16 - w;
      if (f === "wide") {   // question à gauche, choix à droite
        const c = choices(w, all, [15, 13]), q = fit(question, [20, 17, 15, 13], left, base, ctx);
        if (c && q) return page(Row(M.fillMaxSize(), { horizontalArrangement: Arrangement.spacedBy(16) }, Column(M.weight(1).fillMaxHeight(), say(question, q.size, Bold, K.ink, M, { maxLines: q.lines + 1 }), Spacer(M.weight(1)), other(skip, left, M.fillMaxWidth())), c.node));
      } else if (f !== "small") {
        for (const [qs, cs] of [[20, 17], [20, 15], [17, 15], [15, 15], [17, 13], [15, 13], [13, 13]]) {
          const q = fit(question, [qs], room, 999, ctx), c = q && choices(room, base - q.high - 12, [cs], 8);
          if (c) return page(say(question, qs, Bold, K.ink, M, { maxLines: q.lines + 1 }), Spacer(M.height(12)), c.node, ...withMemory(base - q.high - 12 - c.high, big ? duo(skip, false, open && scheme ? ["Schéma", next] : null) : other(skip, room, M.fillMaxWidth())));
        }
      }
      if (open) {   // petite case, second temps : les choix, sous la question si elle tient
        const q = fit(question, [15, 13], room, 999, ctx), q13 = fit(question, [13], room, 999, ctx);
        for (const o of [q, q13]) { const c = o && choices(room, all - o.high - 8, [15, 13]); if (c) return page(say(question, o.size, SemiBold, K.soft, M, { maxLines: o.lines }), Spacer(M.weight(1)), c.node); }
        return page(choices(room, all, [15, 13])?.node ?? scroll(room, all));
      }
      // Premier temps : la question seule. « Autre question » garde sa place d'un affichage à l'autre.
      const two = f === "tall", space = two ? base - high - 8 : base, q = fit(question, [28, 20, 17, 15, 13], room, space, ctx) ?? { size: 13, lines: 9 }, show = pill("Choix", action("choose", { id }), two ? M.fillMaxWidth() : M.weight(1), high, true);
      const foot = two ? [show, Spacer(M.height(8)), other(skip, room, M.fillMaxWidth())] : big ? duo(skip, false, ["Choix", action("choose", { id }), true]) : f === "wide" ? Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(16) }, other(skip, left, M.width(left)), show) : Row(M.fillMaxWidth(), gap, show, round("arrowRight", says, skip, M.width(high), high));
      return page(Box(M.weight(1).fillMaxWidth(), say(question, q.size, Bold, K.ink, M, { maxLines: q.lines + 1 })), Spacer(M.height(8)), foot);   // une ligne de marge : la police du téléphone peut être plus large
    }

    // Corrigé : verdict en mots, question, réponse, pourquoi.
    const link = W >= 300, foot = big ? duo(next, true, g ? ["Graphe", action("graph", { on: 1 })] : null) : Row(M.fillMaxWidth(), { ...MID, ...gap }, verdict, other(next, room - verdictW - 8 - (link ? high + 8 : 0), M.weight(1), true), link ? round("arrowUpRight", "Ouvrir la carte complète", openUrl(SITE + id + "/verso"), M.width(high), high) : null);
    const a = fit(answer, f === "small" || tiny ? [17, 15, 13] : W < 250 ? [20, 17, 15, 13] : [28, 20, 17], room, W < 250 ? base * 0.55 : base * 0.4, ctx, 0.58) ?? { size: 13, lines: 4, high: 64 * F };
    // La question reste au-dessus de sa réponse dès que la place le permet.
    const both = [[17, 15], [15, 15], [15, 13], [13, 13]].map(([ws, qs]) => ({ w: fit(why, [ws], room, 999, ctx), q: fit(question, [qs], room, 999, ctx) })).find(o => o.w && o.q && o.w.high + o.q.high + a.high + 16 <= base);
    const w = both?.w ?? fit(why, [17, 15, 13], room, base - a.high - 8, ctx), q = both?.q, reply = say(answer, a.size, Bold, K.accent, M, { maxLines: a.lines });
    // Sinon, une phrase par page, à faire défiler ; dans les plus petites cases, la réponse est la première page.
    const parts = why.split(/(?<=[.?!]) (?=[A-ZÀ-Ý])/), sheet = Math.max(...parts.map(t => fit(t, [13], room, 999, ctx)?.high ?? 999)) + 2, under = base - a.high - 8 >= sheet, k = Math.floor((under ? base - a.high - 8 : base) / sheet);
    if (!w && k) {
      const rows = [...(under ? [] : [reply]), ...parts.map(t => say(t, 13, Normal, K.ink, M, { maxLines: 9 })), ...(fit(question, [13], room, sheet, ctx) ? [say(question, 13, Normal, K.soft, M, { maxLines: 9 })] : [])], show = Math.min(k, rows.length);
      return page(under ? [reply, Spacer(M.height(8))] : null, LazyColumn(M.weight(1), itemsIndexed(rows, { key: i => i }, (i, t) => Box(M.fillMaxWidth().fillParentMaxHeight(1 / show), { contentAlignment: Alignment.TopStart }, t))), Spacer(M.height(8)), foot);
    }
    let left = base - a.high - (w ? w.high + 8 : 0) - (q ? q.high + 8 : 0);
    const mine = !ok && "Ton choix : " + card[s.open.pick], m = mine && fit(mine, [13], room, left - 4, ctx);   // l'erreur reste visible si la place le permet
    if (m) left -= m.high + 4;
    return page(q ? [say(question, q.size, Normal, K.soft, M, { maxLines: q.lines }), Spacer(M.height(8))] : null, m ? [say(mine, 13, Normal, K.bad, M, { maxLines: m.lines }), Spacer(M.height(4))] : null, reply, w ? [Spacer(M.height(8)), say(why, w.size, Normal, K.ink, M, { maxLines: w.lines })] : null, ...withMemory(left, foot));
  },
};
