// ForgeDeck : une question sur l'écran d'accueil. La toucher ouvre la carte dans l'appli, où la réponse compte.
// Le paquet vient de tools/build_widget.py (app/data/widget.json), servi par le site de l'appli : un seul hôte à autoriser.
const SITE = "https://ryanbacc.github.io/ForgeDeck/app/", DECK_URL = SITE + "data/widget.json";
const cardUrl = id => SITE + "?jouer#/carte/" + id;
const VERSION = "v15";      // en haut à droite : dit quelle version le téléphone montre
const TURN = 3 * 3600000;   // une nouvelle question toutes les 3 heures
// Copie du paquet, pour afficher une question avant la première lecture du dépôt : id, domaine, question.
const START = [
  ["aco-aero-002","acoustique","Petit appendice dans un courant : la vitesse double. Le bruit ?"],
  ["aco-db-002","acoustique","Deux ondes égales arrivent en phase. Combien de dB en plus ?"],
  ["aco-db-004","acoustique","Bruit blanc, 60 dB en tiers d'octave : combien en octave ?"],
  ["aco-db-009","acoustique","+20 dB de niveau : par combien la pression est-elle multipliée ?"],
  ["aco-fond-002","acoustique","Petite source, même débit, fréquence ×2 : la pression ?"],
  ["aco-fond-005","acoustique","Voiture à 72 km/h : de combien chute la note au passage ?"],
  ["aco-gr-001","acoustique","94 dB dans l'air, son pur : quelle pression crête ?"],
  ["aco-gr-003","acoustique","Son juste audible à 1 kHz : de combien l'air bouge-t-il ?"],
  ["aco-gr-004","acoustique","Onde plane : quel lien entre énergies cinétique et potentielle ?"],
  ["aco-gr-007","acoustique","Onde plane : où le déplacement de l'air est-il maximal ?"],
  ["aco-gr-008","acoustique","Dans un son, l'air voyage-t-il avec l'onde ?"],
  ["aco-guide-001","acoustique","Conduit : quand un mode non plan peut-il se propager ?"],
  ["aco-guide-002","acoustique","Conduit : que devient un mode excité sous sa coupure ?"],
  ["aco-guide-003","acoustique","Mode juste au-dessus de sa coupure : vitesse de l'énergie ?"],
  ["aco-guide-004","acoustique","Chambre d'expansion : qu'est-ce qui fixe la perte maximale ?"],
  ["aco-imp-002","acoustique","Onde plane, niveau +10 dB : que fait l'intensité ?"],
  ["aco-imp-006","acoustique","Le ρc d'une onde plane dépend-il de la fréquence ?"],
  ["aco-mat-001","acoustique","Mousse collée au mur : pourquoi laisse-t-elle les graves ?"],
  ["aco-mat-002","acoustique","Une laine trop comprimée absorbe moins. Pourquoi ?"],
  ["aco-mat-004","acoustique","Panneau perforé : 2 fois plus de trous. Sa résonance ?"],
  ["aco-mes-001","acoustique","Chambre anéchoïque, 16 kHz : quel micro, orienté comment ?"],
  ["aco-mes-003","acoustique","Coups de marteau brefs : que lire sur le sonomètre ?"],
  ["aco-mes-004","acoustique","Sonde d'intensité p-p : pourquoi échoue-t-elle en grave ?"],
  ["aco-mes-005","acoustique","De la pression moyenne à la puissance : que faut-il ajouter ?"],
  ["aco-mod-002","acoustique","Tuyau fermé-ouvert, 1er mode à 100 Hz : les deux suivants ?"],
  ["aco-mod-003","acoustique","Salle rectangulaire : quel est le mode le plus grave ?"],
  ["aco-mod-004","acoustique","Tu verses de l'eau dans une bouteille sifflante. La note ?"],
  ["aco-ondes-006","acoustique","Pourquoi un tonnerre lointain gronde-t-il sans claquer ?"],
  ["aco-ondes-008","acoustique","Célérité isotherme : l'erreur est-elle aussi forte dans l'eau ?"],
  ["aco-ondes-009","acoustique","Pourquoi le son va-t-il plus vite dans l'eau que dans l'air ?"],
  ["aco-ondes-010","acoustique","Le son passe de l'air à l'eau. Qu'est-ce qui ne change pas ?"],
  ["aco-perc-001","acoustique","À quelles fréquences l'oreille est-elle la plus sensible ?"],
  ["aco-perc-003","acoustique","Lequel masque mieux l'autre : 500 Hz ou 1 kHz ?"],
  ["aco-perc-004","acoustique","Bruit +3 dB, même dose : que devient la durée permise ?"],
  ["aco-refl-002","acoustique","Onde sur un mur rigide : que fait la pression au mur ?"],
  ["aco-refl-003","acoustique","Son venu de l'air, à 45° sur l'eau : que fait-il ?"],
  ["aco-refl-004","acoustique","Tube, matériau qui absorbe tout : que voit la sonde ?"],
  ["aco-refl-006","acoustique","Pourquoi un plongeur entend-il si mal une voix du bord ?"],
  ["aco-sal-001","acoustique","Absorption d'une salle ×2 : le temps de réverbération ?"],
  ["aco-sal-002","acoustique","Dimensions d'une salle ×2, mêmes parois. La réverbération ?"],
  ["aco-sal-003","acoustique","Salle de réunion : où la salle couvre-t-elle le son direct ?"],
  ["aco-sph-001","acoustique","Petite source, champ libre : la distance double. Le niveau ?"],
  ["aco-sph-003","acoustique","Très près d'une petite source (kr = 0,1) : que vaut p/u ?"],
  ["aco-sph-004","acoustique","Longue route au trafic dense : la distance double. Le niveau ?"],
  ["aco-sph-005","acoustique","Très près d'une petite source, que fait surtout l'air ?"],
  ["aco-src-001","acoustique","Pourquoi un haut-parleur sans caisse n'a-t-il pas de basses ?"],
  ["aco-src-002","acoustique","Petite source dans un coin : quel gain en champ direct ?"],
  ["aco-src-003","acoustique","Haut-parleur courant : quelle part d'énergie devient du son ?"],
  ["hel-bruit-003","helices","À quoi sert surtout le dévers des pales ?"],
  ["hel-cav-002","helices","Où la cavitation d'hélice apparaît-elle souvent en premier ?"],
  ["hel-cav-003","helices","La cavitation apparaît : que fait le spectre rayonné ?"],
  ["hel-sil-003","helices","4 barres devant l'hélice : 7 ou 8 pales ?"],
  ["hel-sim-003","helices","Où mesurer l'inception de cavitation d'une hélice et son bruit ?"],
  ["hyd-bruit-001","hydroacoustique","Mer calme, 50 Hz : quelle source domine le bruit ambiant ?"],
  ["hyd-piston-001","hydroacoustique","Petit piston à vitesse fixe : f divisée par 2. La puissance ?"],
  ["hyd-prop-002","hydroacoustique","+1 °C, +1 psu ou +100 m : quoi change le plus la célérité ?"],
  ["hyd-prop-003","hydroacoustique","Vers où se courbent les rayons sonores dans la mer ?"],
  ["hyd-prop-005","hydroacoustique","50 Hz, 100 m de fond, 20 km : quelle méthode de propagation ?"],
  ["hyd-ray-003","hydroacoustique","Source grave près de la surface : effet au loin, en rasant ?"],
  ["hyd-sonar-002","hydroacoustique","Fond réverbérant : émettre plus fort aide-t-il à voir l'écho ?"],
  ["hyd-tl-003","hydroacoustique","Vu de l'eau, à quoi ressemble la surface de la mer pour le son ?"],
  ["mat-av-004","maths","Pourquoi la vitesse acoustique dérive-t-elle d'un potentiel ?"],
  ["mat-edo-003","maths","Oscillateur au repos, force sinus à t = 0 : que voit-on alors ?"],
  ["mat-edo-006","maths","Résonance sans amortissement : comment croît l'amplitude ?"],
  ["mat-edp-001","maths","p = f(x - ct) : comment le profil f évolue-t-il ?"],
  ["mat-edp-004","maths","Helmholtz, paroi rigide : quelle condition sur la pression ?"],
  ["mat-four-001","maths","Signal carré symétrique : quelles harmoniques contient-il ?"],
  ["mat-four-002","maths","Retarder un signal : que devient son spectre ?"],
  ["mat-four-006","maths","TFD d'un sinus sur 10,5 périodes : que montre le spectre ?"],
  ["mat-fs-007","maths","Piston bafflé, ka = 2 : combien de zéros de directivité ?"],
  ["mat-proba-005","maths","Loi normale : quelle part sort de ±3σ ?"],
  ["mat-proba-008","maths","y = x + bruit de même variance : corrélation entre x et y ?"],
  ["mat-sl-001","maths","t en secondes : quelle est l'unité de δ(t) ?"],
  ["mec-ef-003","mecanique","Pièce 3D libre : combien de modes à fréquence nulle ?"],
  ["mec-ef-005","mecanique","Poutre mince, une couche d'hexaèdres linéaires : la flèche ?"],
  ["mec-ef-006","mecanique","La contrainte monte à chaque raffinement dans un angle vif ?"],
  ["mec-ef-009","mecanique","Que signifie « jacobien négatif » dans un élément ?"],
  ["mec-ef-011","mecanique","Poutre épaisse, portée 3 fois la hauteur : quel élément ?"],
  ["mec-ef-012","mecanique","Impact de 2 ms avec contact : schéma implicite ou explicite ?"],
  ["mec-ener-004","mecanique","Poutre sur 1 articulation et 3 rouleaux : hyperstatisme ?"],
  ["mec-mat-003","mecanique","Acier, alu, titane : lequel a le meilleur rapport E/ρ ?"],
  ["mec-rdm-003","mecanique","Hauteur d'une poutre divisée par 2. Sa raideur en flexion ?"],
  ["mec-rdm-006","mecanique","Plaque tendue à 50 MPa, petit trou : contrainte au bord ?"],
  ["mec-rdm-008","mecanique","Barre d'acier tirée : que devient son volume ?"],
  ["mec-rdm-009","mecanique","Poutre sur 2 appuis chargée au milieu : où est la traction ?"],
  ["mec-rdm-010","mecanique","Pourquoi un profil en I est-il si raide en flexion ?"],
  ["mec-rdm-011","mecanique","Planche 20 × 2 cm mise sur chant : combien de fois plus raide ?"],
  ["mec-rdm-015","mecanique","Fonte grise, fragile : quel critère de résistance ?"],
  ["mec-rdm-016","mecanique","Arbre cassé en fatigue à l'épaulement : que modifier d'abord ?"],
  ["mec-rdm-018","mecanique","Traction simple σ : cisaillement maximal, et sur quelles faces ?"],
  ["mec-stab-002","mecanique","Poteau encastré-libre au lieu de bi-articulé. Charge critique ?"],
  ["mec-tor-002","mecanique","Arbre en torsion, diamètre × 2 : angle et contrainte ?"],
  ["mec-tor-004","mecanique","Section rectangulaire, effort V : cisaillement max, et où ?"],
  ["prog-ia-001","programmation","Résumer un rapport interne avec une IA en ligne : que faire ?"],
  ["prog-ia-002","programmation","Une IA te donne cinq références : que faire avant de citer ?"],
  ["prog-ia-003","programmation","Demander un calcul de DSP à une IA : que préciser ?"],
  ["prog-ia-005","programmation","Normaliser avant de séparer train et test : quel défaut ?"],
  ["prog-np-004","programmation","np.vectorize accélère-t-il une boucle Python ?"],
  ["prog-out-001","programmation","Commit fautif déjà poussé et partagé : comment l'annuler ?"],
  ["prog-out-004","programmation","Même code, résultats différents sur 2 postes : comment éviter ?"],
  ["prog-sig-001","programmation","Welch : segments 8 fois plus longs, même durée. Quel effet ?"],
  ["prog-sig-004","programmation","Butterworth d'ordre 10 à 5 Hz en (b, a) : pourquoi ça diverge ?"],
  ["vib-ale-004","vibrations","Bruit large bande, facteur Q ×2 : la réponse efficace ?"],
  ["vib-ale-005","vibrations","Bruit gaussien, 100 Hz, 1 h : dépasse-t-on 3 sigma ?"],
  ["vib-choc-001","vibrations","Choc très bref sur une masse : qui fixe sa vitesse ?"],
  ["vib-choc-003","vibrations","Choc deux fois plus court : la plage de fréquences excitée ?"],
  ["vib-cont-002","vibrations","Onde de flexion : l'énergie va-t-elle plus vite que la phase ?"],
  ["vib-cont-004","vibrations","Poutre console : que vaut f₂/f₁ en flexion ?"],
  ["vib-cont-005","vibrations","Plaque en flexion : la densité modale change-t-elle avec f ?"],
  ["vib-cont-007","vibrations","Poutre sur 2 appuis, mode 3 : où sont les nœuds ?"],
  ["vib-exp-006","vibrations","Capteur de 5 % de la masse modale : baisse de fréquence ?"],
  ["vib-fond-001","vibrations","Cylindre sur ressort : plus lent s'il glisse ou s'il roule ?"],
  ["vib-fond-002","vibrations","Quand peut-on échanger marteau et capteur sans changer la FRF ?"],
  ["vib-fond-004","vibrations","FRF au point direct : que trouve-t-on entre deux résonances ?"],
  ["vib-impedance-002","vibrations","Sous la résonance : l'accélération suit-elle la force ?"],
  ["vib-impedance-003","vibrations","Plaque immense secouée en un point : elle se comporte comme…"],
  ["vib-impedance-004","vibrations","Quel composant électrique ressemble à une masse ?"],
  ["vib-impedance-006","vibrations","Loin au-dessus de f₀, quel élément contrôle la réponse ?"],
  ["vib-iso-001","vibrations","Deux étages de suspension en série : quelle pente d'isolation ?"],
  ["vib-iso-004","vibrations","Un absorbeur accordé supprime-t-il la résonance ?"],
  ["vib-iso-007","vibrations","Pour isoler une pompe : plots souples ou raides ?"],
  ["vib-mdof-002","vibrations","Deux modes φ₁ et φ₂ : quelle relation avec M est assurée ?"],
  ["vib-mdof-009","vibrations","De quoi dépend un mode propre ?"],
  ["vib-rot-002","vibrations","Rotor équilibré à l'arrêt, mais vibrant à 1× : que conclure ?"],
  ["vib-rot-003","vibrations","Rotor bien au-dessus de sa vitesse critique : sa vibration ?"],
  ["vib-rot-005","vibrations","Pignon avec 2 fois plus de dents : la raie d'engrènement ?"],
  ["vib-sdof-001","vibrations","Oscillateur amorti : à quelle pulsation le déplacement culmine ?"],
  ["vib-sdof-004","vibrations","Raideur complexe k(1 + jη) : dans quel régime est-ce valable ?"],
  ["vib-sdof-005","vibrations","Deux machines s'enfoncent de 5 mm : laquelle vibre plus bas ?"],
  ["vib-sdof-007","vibrations","Bien au-dessus de f₀, amortir plus aide-t-il à isoler ?"],
  ["vib-sdof-010","vibrations","À la fréquence propre, quel retard du déplacement sur la force ?"],
  ["vib-sdof-011","vibrations","Même raideur, masse ×4. Que fait la fréquence propre ?"],
  ["vib-sdof-012","vibrations","Amortissement critique (ζ = 1) : que fait le système lâché ?"],
  ["vib-sdof-013","vibrations","À la résonance, qu'est-ce qui limite l'amplitude ?"],
  ["vac-cl-001","vibroacoustique","Bruit d'écoulement, fréquence ×2 : taille des tourbillons ?"],
  ["vac-cl-003","vibroacoustique","Pourquoi un grand hydrophone entend-il moins l'écoulement ?"],
  ["vac-coincidence-001","vibroacoustique","Plaque deux fois plus épaisse : sa fréquence critique ?"],
  ["vac-coq-001","vibroacoustique","Cylindre mince : le rayon double. Sa fréquence d'anneau ?"],
  ["vac-coq-004","vibroacoustique","Raidisseurs deux fois plus écartés : fréquence du panneau ?"],
  ["vac-coq-005","vibroacoustique","Coque plongée dans l'eau : quels modes baissent le plus ?"],
  ["vac-fl-001","vibroacoustique","Tôle dans l'eau : quelle épaisseur d'eau entraîne-t-elle ?"],
  ["vac-fl-002","vibroacoustique","Tôle plongée dans l'eau : où va sa fréquence critique ?"],
  ["vac-fl-003","vibroacoustique","Petit piston dans l'eau, ka = 0,1 : quelle impédance ?"],
  ["vac-num-001","vibroacoustique","Maillage 3D, fréquence max ×2 : nombre d'éléments ?"],
  ["vac-num-004","vibroacoustique","Calculer la coque à vide, puis l'eau : pourquoi est-ce faux ?"],
  ["vac-num-005","vibroacoustique","Mailler une tôle : quelle longueur fixe la taille des éléments ?"],
  ["vac-num-006","vibroacoustique","Vérifier un modèle, ce n'est pas le valider : que fait-on ?"],
  ["vac-num-008","vibroacoustique","Calcul explicite, un seul élément 10 fois plus fin : le pas ?"],
  ["vac-ray-001","vibroacoustique","Plaque finie : où le facteur de rayonnement dépasse-t-il 1 ?"],
  ["vac-ray-002","vibroacoustique","Sous la fréquence critique, par où rayonne une plaque ?"],
  ["vac-ray-003","vibroacoustique","Force ponctuelle sous la coïncidence : que règle le bruit ?"],
  ["vac-sea-001","vibroacoustique","SEA avec 0,8 mode dans la bande : que vaut la prédiction ?"],
  ["vac-sea-002","vibroacoustique","SEA : dans quel sens le facteur de couplage est-il plus grand ?"],
  ["vac-sea-003","vibroacoustique","Tôle deux fois plus épaisse : nombre de modes par hertz ?"],
  ["vac-tl-001","vibroacoustique","Loi de masse : la fréquence double. Que fait l'isolement ?"],
  ["vac-tl-002","vibroacoustique","Amortir une paroi : dans quelle zone cela isole-t-il mieux ?"],
  ["vac-tl-003","vibroacoustique","Cloison double : descendre sa résonance sans l'alourdir ?"],
  ["vac-tl-004","vibroacoustique","Mur à 50 dB, trou de 1 % de la surface. Isolement total ?"],
];
const M = Modifier, { Normal, SemiBold, Bold } = FontWeight, LEAD = 1.22;
// Toujours ColorProvider(jour, nuit), jamais une couleur seule : en thème sombre, le téléphone de Ryan (HyperOS) rend invisible
// un texte blanc sans couleur de nuit. Il noircit aussi les fonds : textes et traits clairs partout.
const P = ColorProvider, K = { ground: P("#1C1E52", "#0F1030"), ink: P("#FFFFFF", "#EDEBFF"), soft: P("#DAD8F7", "#C9C7F0"), line: P("#A9ACF0", "#8C8FDC") };
const DOMAINS = { acoustique: ["Acoustique", "#EDE86A", "Acou."], vibrations: ["Vibrations", "#FFB86B", "Vibr."], vibroacoustique: ["Vibroacoustique", "#6FE0E0", "Vibro"], hydroacoustique: ["Hydroacoustique", "#7FB7FF", "Hydro"], helices: ["Hélices", "#9BE36B", "Hél."], mecanique: ["Mécanique", "#FF8F6B", "Méca"], maths: ["Maths", "#F7A8D8", "Maths"], programmation: ["Programmation", "#C9A2FF", "Code"] };
const domainOf = d => DOMAINS[d] ?? [d, "#C9C7F0", d];
const say = (text, size, weight, color, m = M, more) => Text(text, m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 ? { lineHeight: size * LEAD } : {}), ...more });

// Nombre de lignes d'un texte dans une largeur, compté large ; Infinity si un mot ne tient pas.
const wideOf = w => { let x = 0; for (const c of w) x += /[iîïljtfrI'’.,:;!()\-]/.test(c) ? 0.38 : /[mwMW×]/.test(c) ? 0.93 : /[A-ZÉÀΑ-Ω]/.test(c) ? 0.7 : 0.59; return x; };
const linesOf = (text, size, room) => { let n = 1, x = 0; for (const w of text.split(/ (?![?:;!])|(?<=-)/)) { const l = wideOf(w) * size; if (l > room) return Infinity; if (x && x + size * 0.3 + l > room) { n++; x = l; } else x += (x ? size * 0.3 : 0) + l; } return n; };
// Plus grande taille qui montre la question entière. Sous 15, la taille ne suit plus l'agrandissement du système : le texte doit tenir.
// Ryan préfère une police minuscule à une question coupée (29 déc. 2026) : on descend par demi-point jusqu'à 4, et aucune question n'est écartée.
const fit = (text, room, high, scale) => {
  for (const real of [...[34, 28, 24, 20, 17, 15].map(z => z * scale), ...Array.from({ length: 23 }, (_, i) => 15 - i / 2)]) { const n = linesOf(text, real, room); if (n * real * LEAD <= high) return { size: real / scale, lines: n }; }
  return { size: 4 / scale, lines: 30 };
};

// Place de la question. flat : une ligne, flèche à droite. tight : petite case, ni domaine ni version, « Suivante » devient une flèche. mini : sous 2 cases, la question seule.
const frame = ({ width: W, height: H, fontScale: F }) => {
  const mini = W < 120 || H < 75, flat = !mini && W >= 160 && H < 160, tight = !mini && !flat && (W < 220 || H < 220), E = mini ? 9 : flat || tight ? 12 : 20, head = mini || tight ? 0 : 18 * F + 10;
  return { E, mini, flat, tight, head, room: W - 2 * E - (flat ? 48 : 0), base: mini || flat ? H - 2 * E : tight ? H - E - 46 : H - E - head - 64 };
};

// Ordre pseudo-aléatoire, mêlé par domaine, rebattu toutes les 4 semaines. Fixe entre deux battages : render() doit rester stable.
const dayOf = ms => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000);
const hash = text => { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619); h = Math.imul(h ^ (h >>> 15), 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
const shuffled = (deck, now) => {
  const seed = Math.floor(dayOf(now) / 28), groups = {};
  for (const c of deck) (groups[c[1]] ??= []).push([hash(c[0] + seed), c]);
  return Object.entries(groups).flatMap(([d, g]) => g.sort((a, b) => a[0] - b[0]).map(([, c], i) => [(i + hash(d + i + seed)) / g.length, c])).sort((a, b) => a[0] - b[0]).map(x => x[1]);
};
// La file avance d'une carte par créneau de 3 heures, et d'une carte par « Suivante ».
const current = ctx => {
  const ring = shuffled(ctx.state.cards ?? START, ctx.now);
  return ring[(Math.floor(ctx.now / TURN) + ctx.state.skips) % ring.length];
};

widget = {
  initialState: { cards: null, skips: 0 },
  refreshMinutes: 180,
  // En échec, le widget garde le paquet qu'il a.
  async load(ctx) {
    try {
      const r = await fetch(DECK_URL), data = r.ok ? await r.json() : null;
      const deck = data?.version >= 3 ? data.cards.filter(c => c.length === 3 && c.every(x => typeof x === "string")) : [];
      if (deck.length) ctx.state.cards = deck.slice(0, 300);
    } catch (e) { console.log(String(e)); }
  },
  timeline(ctx) { const first = (Math.floor(ctx.now / TURN) + 1) * TURN; return Array.from({ length: 8 }, (_, i) => ({ at: first + i * TURN + 1000 })); },
  actions: { skip(ctx) { ctx.state.skips += 1; } },
  render(ctx) {
    const F = ctx.fontScale, { E, mini, flat, tight, head, room, base } = frame(ctx), [id, domain, question] = current(ctx), [name, tint, short] = domainOf(domain), mate = P(tint, tint);
    const open = M.clickable(openUrl(cardUrl(id)));
    const shell = child => Surface({ color: K.ground, contentColor: K.ink }, Box(M.fillMaxSize().border(3, mate, WidgetCornerShape), child));
    // Le moteur du widget remonte à 11 toute police plus petite, ce qui coupait le texte. Sous 11 : texte posé à 11 dans une boîte agrandie, puis réduit d'un bloc.
    const ask = () => {
      const q = fit(question, room, base, F), k = Math.min(1, q.size / 11), size = q.size / k;
      const words = say(question, size, Bold, K.ink, M, { maxLines: q.lines + 1, lineHeight: size * LEAD });
      return k < 1 ? Box(M.requiredSize(room / k, base / k).scale(k), { contentAlignment: Alignment.CenterStart }, words) : words;
    };
    const next = (m, words) => Box(m.border(1, K.line, CircleShape).clip(CircleShape).clickable(action("skip")), { contentAlignment: Alignment.Center },
      words ? say("Suivante", 15, SemiBold, K.ink) : Icon("arrowRight", M.size(18), { bold: true, tint: K.ink, contentDescription: "Question suivante" }));

    if (mini) return shell(Box(M.fillMaxSize().then(open).padding(E), { contentAlignment: Alignment.CenterStart }, ask()));
    if (flat) return shell(Row(M.fillMaxSize(), { verticalAlignment: Alignment.CenterVertically },
      Box(M.weight(1).fillMaxHeight().then(open).padding({ start: E, end: 8, vertical: E }), { contentAlignment: Alignment.CenterStart }, ask()), next(M.padding({ end: E }).size(40))));
    if (tight) return shell(Column(M.fillMaxSize(),
      Box(M.weight(1).fillMaxWidth().then(open).padding({ start: E, end: E, top: E }), { contentAlignment: Alignment.CenterStart }, ask()),
      Row(M.fillMaxWidth().padding({ end: E, top: 4, bottom: 10 }), { horizontalArrangement: Arrangement.End }, next(M.size(48, 32)))));

    const caps = name.length * 11 * F <= room - 36;
    return shell(Column(M.fillMaxSize(),
      Column(M.weight(1).fillMaxWidth().then(open).padding({ start: E, end: E, top: E }),
        Row(M.fillMaxWidth().height(head), { verticalAlignment: Alignment.Top },
          caps ? say(name.toUpperCase(), 13, Bold, mate, M.weight(1), { letterSpacing: 1 }) : say(name.length * 9 * F > room - 30 ? short : name, 15, SemiBold, mate, M.weight(1)), say(VERSION, 11, Normal, K.soft)),
        Box(M.weight(1).fillMaxWidth(), { contentAlignment: Alignment.CenterStart }, ask())),
      Row(M.fillMaxWidth().padding({ start: E, end: E, top: 8, bottom: 16 }), next(M.height(40).width(Math.min(room, 130 * F)), true))));
  },
};
