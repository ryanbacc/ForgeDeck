// ForgeDeck : une question de tête sur l'écran d'accueil, avec réponse, « pourquoi » et répétition espacée.
const SOURCE = "https://raw.githubusercontent.com/ryanbacc/ForgeDeck/main/app/data/widget.json";   // produit par tools/build_widget.py
const SITE = "https://ryanbacc.github.io/ForgeDeck/#/carte/";
const TURN = 3 * 3600000;                          // une nouvelle question toutes les 3 heures
const INTERVALS = [1, 3, 7, 16, 35, 90, 180];   // boîtes de Leitner, comme dans l'appli (progress.js)
// Paquet de départ : sert tant que le dépôt n'a pas répondu.
const START = [
  ["aco-db-009", "acoustique", "+20 dB de niveau : par combien la pression est-elle multipliée ?", "Par 10", "La pression compte en 20 log, l'énergie en 10 log. Repères : +6 dB double la pression, +3 dB double la puissance."],
  ["vib-sdof-011", "vibrations", "Même raideur, masse ×4. Que fait la fréquence propre ?", "Elle est divisée par 2", "La raideur rappelle, la masse résiste. La fréquence propre varie comme la racine de k/m."],
  ["vac-tl-001", "vibroacoustique", "Loi de masse : la fréquence double. Que fait l'isolement ?", "+6 dB", "L'inertie domine : plus tu secoues vite une masse, moins elle suit. Doubler la masse donne aussi +6 dB."],
  ["mec-rdm-003", "mecanique", "Hauteur d'une poutre divisée par 2. Sa raideur en flexion ?", "Divisée par 8", "L'inertie de section varie comme la hauteur au cube. La masse, elle, baisse seulement de moitié."],
  ["aco-ondes-009", "acoustique", "Pourquoi le son va-t-il plus vite dans l'eau que dans l'air ?", "L'eau est bien moins compressible", "Célérité = racine de raideur sur inertie. L'eau est 800 fois plus dense, mais environ 15 000 fois plus raide."],
  ["hyd-tl-003", "hydroacoustique", "Vu de l'eau, à quoi ressemble la surface de la mer pour le son ?", "Un miroir qui inverse le signe", "L'air ne résiste pas : la pression s'annule à la surface. Coefficient de réflexion en pression : −1."],
  ["vib-sdof-013", "vibrations", "À la résonance, qu'est-ce qui limite l'amplitude ?", "L'amortissement", "Raideur et inertie se compensent. Seul l'amortisseur équilibre la force. Amplification : environ 1/(2ζ)."],
  ["hel-cav-003", "helices", "La cavitation apparaît : que fait le spectre rayonné ?", "Le large bande monte d'un coup", "Chaque bulle qui implose claque brièvement. Un choc bref contient toutes les fréquences, surtout les hautes."],
  ["mat-four-002", "maths", "Retarder un signal : que devient son spectre ?", "Seule la phase change", "Le module reste le même : décaler n'ajoute aucune fréquence. La phase décroît linéairement avec f."],
  ["aco-ondes-010", "acoustique", "Le son passe de l'air à l'eau. Qu'est-ce qui ne change pas ?", "La fréquence", "L'interface impose son rythme aux deux milieux. À 1 kHz, la longueur d'onde passe de 34 cm à 1,5 m."],
  ["vac-ray-002", "vibroacoustique", "Sous la fréquence critique, par où rayonne une plaque ?", "Par ses coins, puis ses bords", "Au centre, les zones voisines en opposition échangent du fluide sans rayonner. Au bord, rien ne les compense."],
  ["prog-sig-001", "programmation", "Welch : segments 8 fois plus longs, même durée. Quel effet ?", "Plus fin, mais plus bruité", "La résolution s'améliore, mais il reste moins de segments à moyenner. On échange finesse contre stabilité."],
  ["aco-refl-006", "acoustique", "Pourquoi un plongeur entend-il si mal une voix du bord ?", "Impédances trop différentes", "Le ρc de l'eau est 3600 fois celui de l'air. L'onde rebondit : 99,9 % de l'énergie est réfléchie."],
  ["vib-sdof-010", "vibrations", "À la fréquence propre, quel retard du déplacement sur la force ?", "Un quart de période (90°)", "La force pousse dans le sens de la vitesse, comme sur une balançoire. C'est vrai pour tout amortissement."],
  ["mec-rdm-010", "mecanique", "Pourquoi un profil en I est-il si raide en flexion ?", "Sa matière est loin de l'axe", "Près de l'axe neutre, la matière travaille peu. Les semelles portent la flexion, l'âme les tient écartées."],
  ["aco-sph-001", "acoustique", "Petite source, champ libre : la distance double. Le niveau ?", "Il baisse de 6 dB", "L'énergie s'étale sur une sphère 4 fois plus grande. Comme la même peinture étalée sur un plus gros ballon."],
  ["vac-tl-004", "vibroacoustique", "Mur à 50 dB, trou de 1 % de la surface. Isolement total ?", "Environ 20 dB", "Le trou laisse passer 1 % de l'énergie, soit 20 dB. Le mur ne compte plus : la fuite fixe le résultat."],
  ["hyd-prop-002", "hydroacoustique", "+1 °C, +1 psu ou +100 m : quoi change le plus la célérité ?", "+1 °C : environ +3,6 m/s", "+100 m donne environ +1,6 m/s, +1 psu environ +1,2 m/s. La température façonne la couche de surface."],
  ["vib-impedance-006", "vibrations", "Loin au-dessus de f₀, quel élément contrôle la réponse ?", "La masse", "Raideur sous f₀, amortissement autour, masse au-dessus. Secoue vite un objet lourd : il ne suit plus."],
  ["aco-sph-004", "acoustique", "Longue route au trafic dense : la distance double. Le niveau ?", "Il baisse de 3 dB", "L'énergie s'étale sur un cylindre, pas sur une sphère. La surface double au lieu de quadrupler."],
  ["aco-sal-002", "acoustique", "Dimensions d'une salle ×2, mêmes parois. La réverbération ?", "Elle dure 2 fois plus", "Le volume stocke l'énergie, la surface l'absorbe. Volume ×8, surface ×4 : le rapport double."],
  ["vib-iso-007", "vibrations", "Pour isoler une pompe : plots souples ou raides ?", "Souples", "La fréquence propre doit être bien plus basse que l'excitation. L'isolation commence à √2 fois f₀."],
  ["vac-tl-002", "vibroacoustique", "Amortir une paroi : dans quelle zone cela isole-t-il mieux ?", "Dès la fréquence critique", "Au-dessous, la masse décide seule. À partir de la coïncidence, la plaque résonne et l'amortissement compte."],
  ["mec-rdm-009", "mecanique", "Poutre sur 2 appuis chargée au milieu : où est la traction ?", "En bas", "La poutre se courbe : le haut raccourcit, le bas s'allonge. D'où les aciers en bas d'une poutre en béton."],
  ["hel-cav-002", "helices", "Où la cavitation d'hélice apparaît-elle souvent en premier ?", "Au tourbillon de bout de pale", "Le cœur du tourbillon est la zone de plus basse pression. L'eau s'y vaporise donc d'abord."],
  ["mat-edo-006", "maths", "Résonance sans amortissement : comment croît l'amplitude ?", "Linéairement avec le temps", "Chaque cycle apporte la même poussée, bien placée. Rien ne dissipe, donc l'amplitude monte sans fin."],
  ["aco-refl-002", "acoustique", "Onde sur un mur rigide : que fait la pression au mur ?", "Elle double (+6 dB)", "Le mur bloque la vitesse. L'onde réfléchie repart en phase et s'ajoute à l'onde incidente."],
  ["hyd-prop-003", "hydroacoustique", "Vers où se courbent les rayons sonores dans la mer ?", "Vers la faible célérité", "Comme une voiture dont une roue passe dans le sable : elle tourne du côté lent. D'où les zones d'ombre."],
  ["vib-sdof-007", "vibrations", "Bien au-dessus de f₀, amortir plus aide-t-il à isoler ?", "Non, la force transmise monte", "L'amortisseur devient un chemin vers le sol. Il aide à passer la résonance, il gêne l'isolation."],
  ["aco-db-002", "acoustique", "Deux ondes égales arrivent en phase. Combien de dB en plus ?", "+6 dB", "Les pressions s'ajoutent : ×2. Deux sources sans lien de phase ajoutent seulement leurs énergies : +3 dB."],
  ["vac-coincidence-001", "vibroacoustique", "Plaque 2 fois plus épaisse. Que fait sa fréquence critique ?", "Elle est divisée par 2", "Plus raide, la plaque porte des ondes de flexion plus rapides. Elles rattrapent plus tôt la vitesse du son."],
  ["aco-mat-002", "acoustique", "Une laine trop comprimée absorbe moins. Pourquoi ?", "L'onde rebondit sans entrer", "Pour absorber, il faut d'abord laisser entrer. Trop résistive, la laine se comporte presque comme un mur."],
  ["vib-iso-001", "vibrations", "Deux étages de suspension en série : quelle pente d'isolation ?", "24 dB par octave", "Chaque étage filtre à 12 dB par octave. En série, les pentes s'ajoutent, au-dessus des résonances."],
  ["mec-mat-003", "mecanique", "Acier, alu, titane : lequel a le meilleur rapport E/ρ ?", "Ils se valent, à 10 % près", "Même rapport, donc même vitesse d'onde : environ 5 km/s. L'alu gagne en flexion, car il est plus épais à masse égale."],
  ["prog-ia-005", "programmation", "Normaliser avant de séparer train et test : quel défaut ?", "Une fuite de données", "La moyenne contient déjà le test : le modèle a vu une partie du corrigé. Calcule-la sur le train seul."],
  ["vac-coq-005", "vibroacoustique", "Coque plongée dans l'eau : quels modes baissent le plus ?", "Ceux à faible n", "Leur déformée est large, donc beaucoup d'eau suit la paroi. À grand n, l'eau bouge seulement près de la coque."],
  ["aco-imp-006", "acoustique", "Le ρc d'une onde plane dépend-il de la fréquence ?", "Non, du milieu seulement", "C'est la carte d'identité du fluide. Air : environ 413 Pa·s/m. Eau : environ 1,5 million."],
  ["vib-mdof-009", "vibrations", "De quoi dépend un mode propre ?", "De la masse et de la raideur", "C'est une forme qui vibre seule à sa fréquence. L'excitation choisit quels modes répondent, pas leur forme."],
  ["hyd-bruit-001", "hydroacoustique", "Mer calme, 50 Hz : quelle source domine le bruit ambiant ?", "Le trafic maritime lointain", "Les graves sont très peu absorbés, donc ils voyagent loin. Le vent domine au-dessus de quelques centaines de Hz."],
  ["aco-src-002", "acoustique", "Petite source dans un coin : quel gain en champ direct ?", "+9 dB", "À puissance fixe, l'énergie part dans un huitième d'espace. Chacun des trois plans rigides ajoute 3 dB."],
  ["hel-sil-003", "helices", "4 barres devant l'hélice : 7 ou 8 pales ?", "7 pales", "Avec 8, les pales passent ensemble dans les défauts et la poussée pulse. Avec 7, les efforts se compensent."],
  ["mat-proba-005", "maths", "Loi normale : quelle part sort de ±3σ ?", "Environ 0,3 %", "Soit 1 valeur sur 370. Repères : 68 % dans ±1σ, 95 % dans ±2σ, 99,7 % dans ±3σ."],
  ["mec-stab-002", "mecanique", "Poteau encastré-libre au lieu de bi-articulé. Charge critique ?", "Divisée par 4", "Il flambe comme un poteau bi-articulé deux fois plus long. La charge varie en 1/L²."],
  ["vac-num-004", "vibroacoustique", "Calculer la coque à vide, puis l'eau : pourquoi est-ce faux ?", "L'eau change les modes", "La masse d'eau entraînée est du même ordre que celle de la coque. Il faut résoudre les deux ensemble."],
  ["vib-cont-002", "vibrations", "Onde de flexion : l'énergie va-t-elle plus vite que la phase ?", "Oui, 2 fois plus vite", "La flexion est dispersive : les aigus vont plus vite. La vitesse de groupe vaut deux fois la vitesse de phase."],
  ["aco-aero-002", "acoustique", "Petit appendice dans un courant : la vitesse double. Le bruit ?", "+18 dB", "L'effort varie en U², sa fréquence en U : pression en U³, puissance en U⁶. Un drapeau claque plus fort et plus vite."],
  ["aco-gr-003", "acoustique", "Son juste audible à 1 kHz : de combien l'air bouge-t-il ?", "D'une fraction d'atome", "Environ 8 picomètres, un dixième d'atome. À pression égale, un grave déplace plus d'air : ω est au dénominateur."],
  ["vib-cont-005", "vibrations", "Plaque en flexion : la densité modale change-t-elle avec f ?", "Non, elle est constante", "Le nombre de modes croît comme f, donc sa pente est fixe. Dans une salle, la densité croît comme f²."],
  ["vac-fl-001", "vibroacoustique", "Tôle dans l'eau : quelle épaisseur d'eau entraîne-t-elle ?", "Environ λ/6 de la flexion", "Comme une main agitée dans un bain : seule l'eau proche suit. Onde plus longue, manteau d'eau plus lourd."],
  ["hyd-sonar-002", "hydroacoustique", "Fond réverbérant : émettre plus fort aide-t-il à voir l'écho ?", "Non, le rapport ne change pas", "La réverbération monte dB pour dB avec l'écho. Comme des pleins phares dans le brouillard."],
  ["aco-mes-005", "acoustique", "De la pression moyenne à la puissance : que faut-il ajouter ?", "10 log de la surface de mesure", "Un arroseur : pluie par m² × surface = débit. Rayon ×2 : la pression perd 6 dB, la surface en rend 6."],
  ["mec-ef-006", "mecanique", "La contrainte monte à chaque raffinement dans un angle vif ?", "C'est une singularité", "L'angle parfait donne une contrainte infinie. Modélise le congé réel, ou lis la contrainte à distance."],
  ["vib-iso-004", "vibrations", "Un absorbeur accordé supprime-t-il la résonance ?", "Non, il la coupe en deux", "À f₀, l'absorbeur annule le mouvement. Mais le système a gagné un mode : un pic de chaque côté."],
  ["aco-mod-004", "acoustique", "Tu verses de l'eau dans une bouteille sifflante. La note ?", "Plus aiguë", "L'air du goulot est la masse, l'air de la bouteille le ressort. Moins d'air : ressort plus raide. Air ÷2 : f × √2."],
  ["prog-np-004", "programmation", "np.vectorize accélère-t-il une boucle Python ?", "Presque pas", "Il appelle toujours la fonction une fois par élément. Le gain vient des vraies opérations NumPy, comme np.where."],
  ["vac-coq-001", "vibroacoustique", "Cylindre mince : le rayon double. Sa fréquence d'anneau ?", "Divisée par 2", "L'onde de compression fait un tour par période. Tour deux fois plus long, fréquence moitié. L'épaisseur ne joue pas."],
  ["aco-sph-005", "acoustique", "Très près d'une petite source, que fait surtout l'air ?", "Il va et vient en bloc", "Sous λ/6, l'inertie domine : l'air s'écarte et revient, comme une masse accrochée à la source. Peu d'énergie part."],
  ["hel-bruit-003", "helices", "À quoi sert surtout le dévers des pales ?", "À étaler les à-coups du sillage", "Les sections traversent le pic de sillage l'une après l'autre. Comme des ciseaux plutôt qu'une guillotine."],
  ["mat-four-001", "maths", "Signal carré symétrique : quelles harmoniques contient-il ?", "Les impaires seulement", "Leur amplitude décroît lentement, en 1/n, à cause des sauts. La troisième vaut un tiers du fondamental."],
  ["vib-impedance-004", "vibrations", "Quel composant électrique ressemble à une masse ?", "Une inductance", "La masse s'oppose aux variations de vitesse, la bobine aux variations de courant. Le ressort est un condensateur."],
  ["hyd-piston-001", "hydroacoustique", "Petit piston à vitesse fixe : f divisée par 2. La puissance ?", "Divisée par 4 (−6 dB)", "Petit devant la longueur d'onde, il déplace l'eau sans la comprimer. La résistance de rayonnement varie en f²."],
  ["aco-src-001", "acoustique", "Pourquoi un haut-parleur sans caisse n'a-t-il pas de basses ?", "L'air contourne le bord", "Une rame agitée lentement : l'eau en fait le tour, sans vague. Seul compte le trajet comparé à la longueur d'onde."],
  ["mec-ef-003", "mecanique", "Pièce 3D libre : combien de modes à fréquence nulle ?", "6", "Trois translations et trois rotations, sans déformation. Plus de 6 : une liaison manque dans le modèle."],
  ["vac-num-005", "vibroacoustique", "Mailler une tôle : quelle longueur fixe la taille des éléments ?", "L'onde de flexion la plus courte", "La maille d'un filet se règle sur le plus petit poisson. Fréquence ×4 : onde ÷2, donc 4 fois plus d'éléments."],
  ["vib-sdof-012", "vibrations", "Amortissement critique (ζ = 1) : que fait le système lâché ?", "Il revient sans osciller", "C'est le retour le plus rapide sans dépassement, comme un bon ferme-porte. Plus amorti, il revient plus lentement."],
  ["aco-gr-008", "acoustique", "Dans un son, l'air voyage-t-il avec l'onde ?", "Non, il oscille sur place", "Comme une ola dans un stade : la vague avance, chacun reste à sa place. L'onde transporte l'énergie, pas l'air."],
];   // id, domaine, question, réponse, pourquoi
const M = Modifier, P = ColorProvider, { Normal, Medium, SemiBold, Bold } = FontWeight, MID = { verticalAlignment: Alignment.CenterVertically };
const BASE = { ground: P("#1C1E52", "#0F1030"), ink: P("#FFFFFF", "#EDEBFF"), soft: P("#DAD8F7", "#C9C7F0"), box: P("#2B2D6E", "#1C1E52"), line: P("#7B7EC4", "#5D60A8"), accent: P("#FFD166", "#FFD166"), onAccent: P("#0F1030", "#0F1030"), track: P("#4A4D9A", "#3D3F8F") };
// Couleurs de domaine de l'appli (theme.css).
const DOMAINS = { acoustique: ["Acoustique", "#EDE86A", "Acou."], vibrations: ["Vibrations", "#FFB86B", "Vibr."], vibroacoustique: ["Vibroacoustique", "#6FE0E0", "Vibro"], hydroacoustique: ["Hydroacoustique", "#7FB7FF", "Hydro"], helices: ["Hélices", "#9BE36B", "Hél."], mecanique: ["Mécanique", "#FF8F6B", "Méca"], maths: ["Maths", "#F7A8D8"], programmation: ["Programmation", "#C9A2FF", "Code"] };
const domainOf = d => DOMAINS[d] ?? [d, "#C9C7F0"];

const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 ? { lineHeight: size * LEAD } : {}), ...more });
const LEAD = 1.22;
const pill = (text, onClick, fill, ink, m, high) => Button(m.height(high), { onClick, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ horizontal: 8 }) }, say(text, 15, SemiBold));
const outlined = (text, onClick, m, high) => OutlinedButton(m.height(high), { onClick, shape: CircleShape, border: BorderStroke(1, BASE.line), colors: ButtonDefaults.outlinedButtonColors({ contentColor: BASE.ink }), contentPadding: PaddingValues({ horizontal: 8 }) }, say(text, 15, Medium));
const round = (icon, says, onClick, m, high, main) => Box(m.height(high).background(main ? BASE.accent : BASE.box, CircleShape).clip(CircleShape).clickable(onClick), { contentAlignment: Alignment.Center }, Icon(icon, M.size(20), { bold: true, tint: main ? BASE.onAccent : BASE.ink, contentDescription: says }));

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

widget = {
  initialState: { deck: null, boxes: {}, open: null, recent: [], slot: 0 },
  refreshMinutes: 180,
  leftOut: { small: ["skip", "refresh"], tall: ["refresh"] },
  async load(ctx) {
    const r = await fetch(SOURCE);
    if (r.status === 404) return;                  // fichier pas encore publié : le paquet de départ reste
    if (!r.ok) throw new Error("HTTP " + r.status);
    const cards = (await r.json()).cards;
    if (!Array.isArray(cards) || !cards.length || !cards.every(c => Array.isArray(c) && c.length === 5 && c.every(x => typeof x === "string"))) throw new Error("format");
    ctx.state.deck = cards.slice(0, 150);
  },
  timeline(ctx) { const first = (Math.floor(ctx.now / TURN) + 1) * TURN; const at = Array.from({ length: 8 }, (_, i) => first + i * TURN + 1000); if (isOpen(ctx.state, ctx.now)) at.push(ctx.state.open.at + TURN + 1000); return at.sort((a, b) => a - b).map(t => ({ at: t, state: {} })); },   // et la réponse se referme après 3 h
  actions: {
    reveal(ctx, a) { ctx.state.open = { id: a.id, at: ctx.now }; },
    skip(ctx, a) { played(ctx.state, a.id, ctx.now, true); },
    grade(ctx, a) {
      const s = ctx.state, day = dayOf(ctx.now), old = s.boxes[a.id], early = !!old && old[1] > day;
      if (!a.ok) { const box = old ? Math.max(0, Math.min(old[0] - 2, 2)) : 0; s.boxes[a.id] = [box, day + INTERVALS[box]]; }
      else if (!early) { const box = old ? Math.min(old[0] + 1, INTERVALS.length - 1) : 1; s.boxes[a.id] = [box, day + INTERVALS[box]]; }
      played(s, a.id, ctx.now, false);                    // révision réussie en avance : la boîte ne monte pas
    },
    async refresh(ctx) { await widget.load(ctx); },
  },
  render(ctx) {
    const s = ctx.state, W = ctx.width, H = ctx.height, f = ctx.size, F = ctx.fontScale;
    const [id, domain, question, answer, why] = current(s, ctx.now), open = isOpen(s, ctx.now), { due, fresh } = stock(s, ctx.now), [name, mate] = domainOf(domain), deck = deckOf(s), K = { ...BASE, mate, onMate: BASE.onAccent };
    const flat = f === "wide" && H < 160, tiny = (f === "small" && (H < 190 || W < 150 || isOpen(s, ctx.now))) || (f === "wide" && H < 230 && isOpen(s, ctx.now)), E = W < 150 || H < 130 ? 16 : 20, room = W - 2 * E;
    const reveal = action("reveal", { id }), ok = action("grade", { id, ok: true }), ko = action("grade", { id, ok: false });
    const shell = (...kids) => MaterialTheme({ colorScheme: { primary: K.accent, onPrimary: K.onAccent } }, Surface({ color: K.ground, contentColor: K.ink }, ...kids));

    if (flat) {   // téléphone couché : une seule ligne
      const side = W - 12 - 16 - E - 12 - (open ? 88 : 48), q = fit(question, [20, 17, 15, 13], side, H - 24, ctx) ?? { size: 13, lines: 5 }, a = fit(answer, [20, 17, 15], side, H - 24, ctx, 0.58) ?? { size: 13, lines: 2, high: 40 }, w = fit(why, [15, 13], side, H - 28 - a.high, ctx);
      return shell(Row(M.fillMaxSize(), MID, Box(M.width(12).fillMaxHeight().background(K.mate).semantics({ contentDescription: name })),
        Row(M.weight(1).padding({ start: 16, end: E }), { ...MID, horizontalArrangement: Arrangement.spacedBy(12) },
          Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, open ? [say(answer, a.size, Bold, K.accent, M, { maxLines: a.lines }), w ? say(why, w.size, Normal, K.ink, M, { maxLines: w.lines }) : null] : say(question, q.size, Bold, K.ink, M, { maxLines: q.lines })),
          open ? Row({ horizontalArrangement: Arrangement.spacedBy(8) }, round("arrowCounterClockwise", "À revoir", ko, M.width(40), 40), round("check", "Je savais", ok, M.width(40), 40, true)) : round("eye", "Voir la réponse", reveal, M.width(48), 48, true))));
    }

    // Le bandeau porte la couleur du domaine, comme le bord des cartes de l'appli.
    const head = tiny ? 10 : E + 18 * F + 10, status = due.length ? due.length + " à revoir" : fresh.length ? fresh.length + " nouvelles" : "À jour";
    const band = tiny ? Box(M.fillMaxWidth().height(head).background(K.mate).semantics({ contentDescription: name }))
      : Row(M.fillMaxWidth().height(head).background(K.mate).padding({ start: E, end: E, top: E, bottom: 10 }), { ...MID, horizontalArrangement: Arrangement.spacedBy(8) },
        say(name.length * 9 * F > room ? domainOf(domain)[2] ?? name : name, 15, SemiBold, K.onAccent, M.weight(1)), W >= 250 ? [W >= 300 ? say(status, 13, Medium, K.onAccent) : null, IconButton(M.size(20).requiredSize(32), { onClick: action("refresh") }, Icon("arrowClockwise", M.size(20), { tint: K.onAccent, contentDescription: "Actualiser les questions" }))] : null);

    const high = f === "large" ? 44 : tiny ? 32 : 40, gap = { horizontalArrangement: Arrangement.spacedBy(8) }, more = W >= 250;
    const stacked = f === "tall" && W < 250, words = W >= 250;
    const skip = round("arrowRight", "Autre question", action("skip", { id }), M.width(high), high);
    const foot = !open && f === "tall" && W < 170 ? Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(8) }, pill("Réponse", reveal, K.accent, K.onAccent, M.fillMaxWidth(), high), outlined("Passer", action("skip", { id }), M.fillMaxWidth(), high))
      : !open ? Row(M.fillMaxWidth(), gap, pill("Réponse", reveal, K.accent, K.onAccent, M.weight(1), high), f !== "small" || (!tiny && W >= 170) ? skip : null)
      : stacked ? Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(8) }, outlined("À revoir", ko, M.fillMaxWidth(), high), pill("Je savais", ok, K.accent, K.onAccent, M.fillMaxWidth(), high))
      : words ? Row(M.fillMaxWidth(), gap, outlined("À revoir", ko, M.weight(1), high), pill("Je savais", ok, K.accent, K.onAccent, M.weight(1), high), W >= 320 ? round("arrowUpRight", "Ouvrir la carte complète", openUrl(SITE + id + "/verso"), M.width(high), high) : null)
      : Row(M.fillMaxWidth(), gap, round("arrowCounterClockwise", "À revoir", ko, M.weight(1), high), round("check", "Je savais", ok, M.weight(1), high, true));
    const footHigh = stacked && (open || W < 170) ? 2 * high + 8 : high, top = tiny ? 6 : 12, end = tiny ? 12 : 16;

    // Grands formats : la mémoire par domaine. Très haut : une ligne par domaine ; sinon une barre découpée.
    const big = f === "tall" || f === "large", groups = Object.keys(DOMAINS).map(d => { const all = deck.filter(c => c[1] === d); return { d, all: all.length, seen: all.filter(c => s.boxes[c[0]]).length }; }).filter(g => g.all);
    const seen = deck.length - fresh.length, two = W >= 300 && H < 480, colW = two ? (room - 24) / 2 : room, base = H - head - top - footHigh - 8 - end;
    // Hauteur que demande le texte, pour savoir ce qui reste à la mémoire.
    const need = open ? (fit(answer, [20, 17, 15], room, 999, ctx, 0.58)?.high ?? 80) + 8 + (fit(why, [15], room, 999, ctx)?.high ?? 200) : fit(question, [W < 250 ? 17 : 20], room, 999, ctx)?.high ?? fit(question, [15], room, 999, ctx)?.high ?? 140;
    const pitch = big ? [40, 34, 30, 26, 22, 20].find(p => base - need - 14 >= (two ? Math.ceil(groups.length / 2) : groups.length) * p * F) : null;
    const cell = g => Row(M.fillMaxWidth().height(pitch * F), { ...MID, ...gap }, Box(M.size(10).background(domainOf(g.d)[1], CircleShape)),
      say(colW < 150 * F ? domainOf(g.d)[2] ?? domainOf(g.d)[0] : domainOf(g.d)[0], 13, g.d === domain ? Bold : Normal, K.ink, M.weight(1)), say(g.seen + "/" + g.all, 13, g.d === domain ? Bold : Normal, K.soft, M, { fontFeatureSettings: "tnum" }));
    const half = Math.ceil(groups.length / 2);
    const memory = !big ? null : pitch ? (two ? Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(24) }, Column(M.weight(1), groups.slice(0, half).map(cell)), Column(M.weight(1), groups.slice(half).map(cell))) : LazyColumn(M.height(groups.length * pitch * F), items(groups, { key: g => g.d }, g => Box(M.fillMaxWidth().fillParentMaxHeight(1 / groups.length), { contentAlignment: Alignment.Center }, cell(g)))))
      : base - need < 40 * F ? null : Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(6) }, say(seen + " vues sur " + deck.length, 13, Normal, K.soft),
          Row(M.fillMaxWidth().height(8).semantics({ contentDescription: "Questions vues par domaine" }), { horizontalArrangement: Arrangement.spacedBy(3) }, groups.map(g => Box(M.weight(g.all).fillMaxHeight().clip(CircleShape).background(g.d === domain && !g.seen ? domainOf(g.d)[1] : K.track), g.seen ? Box(M.fillMaxWidth(g.seen / g.all).fillMaxHeight().background(domainOf(g.d)[1], CircleShape)) : null))));
    const memoryHigh = !memory ? 0 : (pitch ? (two ? half : groups.length) * pitch * F : 14 + 16 * F) + 12;
    const free = base - memoryHigh;
    let body;
    if (!open) {
      const q = fit(question, f === "small" ? [20, 17, 15, 13] : f === "large" ? [34, 28, 20, 17, 15] : [28, 20, 17, 15, 13], room, free, ctx) ?? { size: 13, lines: 9 };
      body = say(question, q.size, Bold, K.ink, M, { maxLines: q.lines + 1 });   // une ligne de marge : la police du téléphone peut être plus large
    } else {
      const a = fit(answer, f === "small" || tiny ? [17, 15, 13] : W < 250 ? [20, 17, 15, 13] : [28, 20, 17], room, W < 250 ? free * 0.55 : free * 0.4, ctx, 0.58) ?? { size: 13, lines: 4, high: 64 * F };
      const w = fit(why, [17, 15, 13], room, free - a.high - 8, ctx), left = free - a.high - 8 - (w?.high ?? 0) - 8, q = w && fit(question, [15, 13], room, left, ctx);
      // Sinon, une phrase par page, à faire défiler ; dans les plus petites cases, la réponse est la première page.
      const parts = why.split(/(?<=[.?!]) (?=[A-ZÀ-Ý])/), page = Math.max(...parts.map(t => fit(t, [13], room, 999, ctx)?.high ?? 999)) + 2, under = free - a.high - 8 >= page, k = Math.floor((under ? free - a.high - 8 : free) / page);
      const reply = say(answer, a.size, Bold, K.accent, M, { maxLines: a.lines });
      if (!w && k) {
        const rows = [...(under ? [] : [reply]), ...parts.map(t => say(t, 13, Normal, K.ink, M, { maxLines: 9 }))], show = Math.min(k, rows.length);
        return shell(Column(M.fillMaxSize(), band, Column(M.weight(1).padding({ start: E, end: E, top, bottom: end }), under ? [reply, Spacer(M.height(8))] : null,
          LazyColumn(M.weight(1), itemsIndexed(rows, { key: i => i }, (i, t) => Box(M.fillMaxWidth().fillParentMaxHeight(1 / show), { contentAlignment: Alignment.TopStart }, t))), Spacer(M.height(8)), foot)));
      }
      body = [q ? [say(question, q.size, Normal, K.soft, M, { maxLines: q.lines }), Spacer(M.height(8))] : null, reply, w ? [Spacer(M.height(8)), say(why, w.size, Normal, K.ink, M, { maxLines: w.lines })] : null];
    }
    return shell(Column(M.fillMaxSize(), band, Column(M.weight(1).padding({ start: E, end: E, top, bottom: end }), body, Spacer(M.weight(1)), memory ? [memory, Spacer(M.height(12))] : null, foot)));
  },
};
