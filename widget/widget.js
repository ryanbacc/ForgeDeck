// ForgeDeck : une question sur l'écran d'accueil. La toucher ouvre la carte dans l'appli, où la réponse compte.
// Le paquet vient de tools/build_widget.py (app/data/widget.json), servi par le site de l'appli : un seul hôte à autoriser.
const SITE = "https://ryanbacc.github.io/ForgeDeck/app/", DECK_URL = SITE + "data/widget.json";
const cardUrl = id => SITE + "?jouer#/carte/" + id;
const VERSION = "v13";      // en haut à droite : dit quelle version le téléphone montre
const TURN = 3 * 3600000;   // une nouvelle question toutes les 3 heures
// Copie du paquet, pour afficher une question avant la première lecture du dépôt : id, domaine, question.
const START = [
  ["aco-aero-002","acoustique","Petit appendice dans un courant : la vitesse double. Le bruit ?"],
  ["aco-db-002","acoustique","Deux ondes égales arrivent en phase. Combien de dB en plus ?"],
  ["aco-db-004","acoustique","Un bruit blanc donne 60 dB dans la bande de tiers d'octave centrée sur 1 kHz. Quel niveau donne-t-il dans la bande d'octave centrée sur 1 kHz ?"],
  ["aco-db-009","acoustique","+20 dB de niveau : par combien la pression est-elle multipliée ?"],
  ["aco-fond-002","acoustique","Petite source, même débit, fréquence ×2 : la pression ?"],
  ["aco-fond-005","acoustique","Voiture à 72 km/h : de combien chute la note au passage ?"],
  ["aco-gr-001","acoustique","Un son pur sinusoïdal donne 94 dB re 20 µ Pa dans l'air. Quelle est l'amplitude crête de la pression ?"],
  ["aco-gr-003","acoustique","Son juste audible à 1 kHz : de combien l'air bouge-t-il ?"],
  ["aco-gr-004","acoustique","On considère une onde plane progressive dans un fluide parfait. On compare la densité d'énergie cinétique et la densité d'énergie potentielle. Quelle relation les lie ?"],
  ["aco-gr-007","acoustique","Une onde plane sinusoïdale progresse dans l'air. On regarde l'onde à un instant donné. Où le déplacement particulaire est-il maximal ?"],
  ["aco-gr-008","acoustique","Dans un son, l'air voyage-t-il avec l'onde ?"],
  ["aco-guide-001","acoustique","Conduit : quand un mode non plan peut-il se propager ?"],
  ["aco-guide-002","acoustique","Un ventilateur excite le mode (1,1) dans un conduit circulaire rigide de 0,30 m de diamètre. La fréquence vaut la moitié de la fréquence de coupure de ce mode. Que devient ce mode le long du conduit ?"],
  ["aco-guide-003","acoustique","Mode juste au-dessus de sa coupure : vitesse de l'énergie ?"],
  ["aco-guide-004","acoustique","Chambre d'expansion : qu'est-ce qui fixe la perte maximale ?"],
  ["aco-imp-002","acoustique","Onde plane, niveau +10 dB : que fait l'intensité ?"],
  ["aco-imp-006","acoustique","Le ρc d'une onde plane dépend-il de la fréquence ?"],
  ["aco-mat-001","acoustique","Mousse collée au mur : pourquoi laisse-t-elle les graves ?"],
  ["aco-mat-002","acoustique","Une laine trop comprimée absorbe moins. Pourquoi ?"],
  ["aco-mat-004","acoustique","Un panneau perforé est posé devant une lame d'air d'épaisseur fixe. On double son taux de perforation, à épaisseur et diamètre de trous égaux. Comment varie sa fréquence de résonance ?"],
  ["aco-mes-001","acoustique","On mesure en chambre anéchoïque le bruit d'un équipement jusqu'à 16 kHz. Le micro est à 1 m, dans l'axe de la source. Quel microphone choisir, et comment l'orienter ?"],
  ["aco-mes-003","acoustique","Dans un atelier, un marteau frappe une tôle. Chaque coup dure quelques millisecondes. On veut comparer ce bruit à la valeur limite de pression crête. Quelle grandeur faut-il lire sur le sonomètre ?"],
  ["aco-mes-004","acoustique","Sonde d'intensité p-p : pourquoi échoue-t-elle en grave ?"],
  ["aco-mes-005","acoustique","De la pression moyenne à la puissance : que faut-il ajouter ?"],
  ["aco-mod-002","acoustique","Un tuyau fermé à un bout et ouvert à l'autre a son premier mode à 100 Hz. On néglige la dispersion de la correction de bout. Quelles sont les fréquences des deux modes suivants ?"],
  ["aco-mod-003","acoustique","Salle rectangulaire : quel est le mode le plus grave ?"],
  ["aco-mod-004","acoustique","Tu verses de l'eau dans une bouteille sifflante. La note ?"],
  ["aco-ondes-006","acoustique","Pourquoi un tonnerre lointain gronde-t-il sans claquer ?"],
  ["aco-ondes-008","acoustique","Dans l'air, la formule de Newton (compression isotherme) sous-estime la célérité d'environ 15 %. On applique la même démarche à l'eau à 20 °C. L'erreur de Newton est-elle aussi forte dans l'eau ?"],
  ["aco-ondes-009","acoustique","Pourquoi le son va-t-il plus vite dans l'eau que dans l'air ?"],
  ["aco-ondes-010","acoustique","Le son passe de l'air à l'eau. Qu'est-ce qui ne change pas ?"],
  ["aco-perc-001","acoustique","On trace le seuil d'audition d'un jeune adulte en fonction de la fréquence, en dB SPL. Où l'oreille est-elle la plus sensible ?"],
  ["aco-perc-003","acoustique","On compare deux situations à 80 dB : un son pur à 500 Hz en présence d'un son faible à 1 kHz, puis l'inverse. Quelle situation donne le plus fort masquage ?"],
  ["aco-perc-004","acoustique","Bruit +3 dB, même dose : que devient la durée permise ?"],
  ["aco-refl-002","acoustique","Onde sur un mur rigide : que fait la pression au mur ?"],
  ["aco-refl-003","acoustique","Son venu de l'air, à 45° sur l'eau : que fait-il ?"],
  ["aco-refl-004","acoustique","Tube, matériau qui absorbe tout : que voit la sonde ?"],
  ["aco-refl-006","acoustique","Pourquoi un plongeur entend-il si mal une voix du bord ?"],
  ["aco-sal-001","acoustique","Absorption d'une salle ×2 : le temps de réverbération ?"],
  ["aco-sal-002","acoustique","Dimensions d'une salle ×2, mêmes parois. La réverbération ?"],
  ["aco-sal-003","acoustique","Salle de réunion : où la salle couvre-t-elle le son direct ?"],
  ["aco-sph-001","acoustique","Petite source, champ libre : la distance double. Le niveau ?"],
  ["aco-sph-003","acoustique","Une petite source pulsante rayonne une onde sphérique harmonique. On se place à une distance r telle que kr = 0,1. Que vaut l'impédance spécifique p/u ?"],
  ["aco-sph-004","acoustique","Longue route au trafic dense : la distance double. Le niveau ?"],
  ["aco-sph-005","acoustique","Très près d'une petite source, que fait surtout l'air ?"],
  ["aco-src-001","acoustique","Pourquoi un haut-parleur sans caisse n'a-t-il pas de basses ?"],
  ["aco-src-002","acoustique","Petite source dans un coin : quel gain en champ direct ?"],
  ["aco-src-003","acoustique","Haut-parleur courant : quelle part d'énergie devient du son ?"],
  ["hel-bruit-003","helices","À quoi sert surtout le dévers des pales ?"],
  ["hel-cav-002","helices","Où la cavitation d'hélice apparaît-elle souvent en premier ?"],
  ["hel-cav-003","helices","La cavitation apparaît : que fait le spectre rayonné ?"],
  ["hel-sil-003","helices","4 barres devant l'hélice : 7 ou 8 pales ?"],
  ["hel-sim-003","helices","On veut trouver le nombre de cavitation d'inception d'une hélice, à plusieurs rapports d'avance J. On veut aussi mesurer le bruit associé. Quelle installation convient ?"],
  ["hyd-bruit-001","hydroacoustique","Mer calme, 50 Hz : quelle source domine le bruit ambiant ?"],
  ["hyd-piston-001","hydroacoustique","Petit piston à vitesse fixe : f divisée par 2. La puissance ?"],
  ["hyd-prop-002","hydroacoustique","+1 °C, +1 psu ou +100 m : quoi change le plus la célérité ?"],
  ["hyd-prop-003","hydroacoustique","Vers où se courbent les rayons sonores dans la mer ?"],
  ["hyd-prop-005","hydroacoustique","On veut prédire la perte de propagation à 50 Hz, jusqu'à 20 km. Le fond est plat, à 100 m de profondeur. Le milieu varie peu avec la distance. c ≈ 1500 m/s. Quelle méthode convient le mieux ?"],
  ["hyd-ray-003","hydroacoustique","Une source ponctuelle émet à 20 Hz à 5 m sous une mer calme. Un hydrophone lointain la reçoit sous une rasance faible, environ 10°. c = 1500 m/s. Quel effet a la surface libre sur le niveau reçu ?"],
  ["hyd-sonar-002","hydroacoustique","Fond réverbérant : émettre plus fort aide-t-il à voir l'écho ?"],
  ["hyd-tl-003","hydroacoustique","Vu de l'eau, à quoi ressemble la surface de la mer pour le son ?"],
  ["mat-av-004","maths","Un fluide parfait est au repos, sans vorticité. Une perturbation acoustique y naît. On utilise l'équation d'Euler linéarisée. Pourquoi peut-on écrire la vitesse acoustique sous la forme u = grad φ ?"],
  ["mat-edo-003","maths","Un oscillateur amorti, au repos, reçoit à t = 0 une force sinusoïdale de pulsation ω différente de ω₀. Que contient sa réponse pendant les premières oscillations ?"],
  ["mat-edo-006","maths","Résonance sans amortissement : comment croît l'amplitude ?"],
  ["mat-edp-001","maths","Une solution de l'équation des ondes 1D s'écrit p(x, t) = f(x - ct), avec c > 0 et f une fonction quelconque. Comment évolue le profil f au cours du temps ?"],
  ["mat-edp-004","maths","On résout l'équation de Helmholtz dans une cavité. Une paroi est rigide et immobile. Quelle condition impose-t-on sur cette paroi ?"],
  ["mat-four-001","maths","Signal carré symétrique : quelles harmoniques contient-il ?"],
  ["mat-four-002","maths","Retarder un signal : que devient son spectre ?"],
  ["mat-four-006","maths","On calcule la TFD de N = 64 échantillons d'un sinus pur, sans fenêtre (fenêtre rectangulaire). Le bloc contient exactement 10,5 périodes du sinus. Que montre le module du spectre ?"],
  ["mat-fs-007","maths","Un piston circulaire bafflé rayonne avec ka = 2. Sa directivité vaut D(θ) = 2J₁(x)/x avec x = ka sinθ, pour 0 ≤ θ ≤ 90°. Combien de zéros présente le diagramme de directivité ?"],
  ["mat-proba-005","maths","Loi normale : quelle part sort de ±3σ ?"],
  ["mat-proba-008","maths","Deux voies mesurent x et y = x + n. Le signal x et le bruit n sont indépendants, de moyenne nulle et de même variance σ². Que vaut le coefficient de corrélation entre x et y ?"],
  ["mat-sl-001","maths","Le temps t est exprimé en secondes. On note δ(t) la distribution de Dirac. Quelle est l'unité de δ(t) ?"],
  ["mec-ef-003","mecanique","Pièce 3D libre : combien de modes à fréquence nulle ?"],
  ["mec-ef-005","mecanique","On maille une poutre mince en flexion avec une seule couche d'hexaèdres linéaires (8 nœuds), en intégration complète. Que donne le modèle pour la flèche ?"],
  ["mec-ef-006","mecanique","La contrainte monte à chaque raffinement dans un angle vif ?"],
  ["mec-ef-009","mecanique","Le solveur s'arrête avec le message « jacobien négatif » dans un élément. Que signifie ce message ?"],
  ["mec-ef-011","mecanique","On modélise une poutre en acier épaisse : portée environ 3 fois sa hauteur. On veut sa flèche et ses premiers modes de flexion. Quel élément de poutre choisir ?"],
  ["mec-ef-012","mecanique","On simule l'impact d'un objet sur une tôle. L'événement dure environ 2 ms, avec contact et plasticité. Quel schéma d'intégration en temps choisir ?"],
  ["mec-ener-004","mecanique","Une poutre continue, dans un plan, repose sur quatre appuis : une articulation à gauche et trois appuis simples à rouleau. Quel est son degré d'hyperstatisme ?"],
  ["mec-mat-003","mecanique","Acier, alu, titane : lequel a le meilleur rapport E/ρ ?"],
  ["mec-rdm-003","mecanique","Hauteur d'une poutre divisée par 2. Sa raideur en flexion ?"],
  ["mec-rdm-006","mecanique","Une large plaque est tendue à 50 MPa loin de toute singularité. On y perce un petit trou circulaire. On reste en régime élastique. Quelle contrainte maximale règne au bord du trou ?"],
  ["mec-rdm-008","mecanique","Une barre d'acier (ν = 0,3) est tirée dans le domaine élastique. Sa déformation axiale vaut ε. Que devient son volume ?"],
  ["mec-rdm-009","mecanique","Poutre sur 2 appuis chargée au milieu : où est la traction ?"],
  ["mec-rdm-010","mecanique","Pourquoi un profil en I est-il si raide en flexion ?"],
  ["mec-rdm-011","mecanique","Une planche de 20 × 2 cm sert de poutre. On la pose d'abord à plat (hauteur 2 cm), puis sur chant (hauteur 20 cm). Sur chant, combien de fois est-elle plus raide en flexion ?"],
  ["mec-rdm-015","mecanique","Une pièce en fonte grise est fragile. Elle résiste environ trois fois mieux en compression qu'en traction. Quel critère utiliser pour vérifier sa résistance ?"],
  ["mec-rdm-016","mecanique","Un arbre tournant casse en fatigue à un épaulement. Le congé de raccordement a un petit rayon. Quelle modification améliore le plus sa tenue en fatigue ?"],
  ["mec-rdm-018","mecanique","Une éprouvette est en traction simple, contrainte σ selon son axe. Quel est le cisaillement maximal dans le matériau, et sur quelles facettes ?"],
  ["mec-stab-002","mecanique","Poteau encastré-libre au lieu de bi-articulé. Charge critique ?"],
  ["mec-tor-002","mecanique","Un arbre plein transmet un couple constant. On double son diamètre. Longueur et matériau ne changent pas. Comment varient l'angle de torsion et la contrainte maximale ?"],
  ["mec-tor-004","mecanique","Une poutre de section rectangulaire pleine, d'aire A, subit un effort tranchant V. Quelle est la contrainte de cisaillement maximale, et où se trouve-t-elle ?"],
  ["prog-ia-001","programmation","Tu dois résumer un rapport d'essai interne, non public, qui contient des résultats techniques d'un client. Un assistant IA grand public en ligne le ferait en une minute. Quelle est la bonne conduite ?"],
  ["prog-ia-002","programmation","Un assistant IA te propose cinq références d'articles pour étayer une note technique. Elles ont auteurs, revue, année et pages. Que faire avant de les utiliser ?"],
  ["prog-ia-003","programmation","Tu veux qu'un assistant IA t'écrive une fonction de calcul de densité spectrale pour tes mesures de vibration. Quelle demande a le plus de chances de donner un résultat utilisable ?"],
  ["prog-ia-005","programmation","Normaliser avant de séparer train et test : quel défaut ?"],
  ["prog-np-004","programmation","np.vectorize accélère-t-il une boucle Python ?"],
  ["prog-out-001","programmation","Un commit qui casse le calcul a été poussé sur la branche principale. Deux collègues ont déjà récupéré cette branche. Quelle est la bonne façon d'annuler ce commit ?"],
  ["prog-out-004","programmation","Un script de post-traitement donne des résultats différents sur deux postes. Le code est identique. Les versions de NumPy et SciPy, elles, diffèrent. Quelle pratique évite ce problème ?"],
  ["prog-sig-001","programmation","Welch : segments 8 fois plus longs, même durée. Quel effet ?"],
  ["prog-sig-004","programmation","On conçoit b, a = signal.butter(10, 5, fs=1000) : passe-bas d'ordre 10 à 5 Hz. La sortie de lfilter diverge vers l'infini. Quelle est la cause ?"],
  ["vib-ale-004","vibrations","Bruit large bande, facteur Q ×2 : la réponse efficace ?"],
  ["vib-ale-005","vibrations","Bruit gaussien, 100 Hz, 1 h : dépasse-t-on 3 sigma ?"],
  ["vib-choc-001","vibrations","Choc très bref sur une masse : qui fixe sa vitesse ?"],
  ["vib-choc-003","vibrations","Choc deux fois plus court : la plage de fréquences excitée ?"],
  ["vib-cont-002","vibrations","Onde de flexion : l'énergie va-t-elle plus vite que la phase ?"],
  ["vib-cont-004","vibrations","Une poutre d'Euler-Bernoulli est encastrée à un bout et libre à l'autre (console). Que vaut le rapport f₂/f₁ de ses deux premières fréquences de flexion ?"],
  ["vib-cont-005","vibrations","Plaque en flexion : la densité modale change-t-elle avec f ?"],
  ["vib-cont-007","vibrations","Une poutre d'Euler-Bernoulli de longueur L repose sur deux appuis simples. On regarde son troisième mode de flexion. Où sont les nœuds de ce mode, entre les deux appuis ?"],
  ["vib-exp-006","vibrations","Capteur de 5 % de la masse modale : baisse de fréquence ?"],
  ["vib-fond-001","vibrations","Cylindre sur ressort : plus lent s'il glisse ou s'il roule ?"],
  ["vib-fond-002","vibrations","On mesure une FRF sur une structure : marteau au point A, accéléromètre au point B. Le point A est difficile d'accès pour le capteur. On veut taper en B et mesurer en A. Quand obtient-on la même FRF ?"],
  ["vib-fond-004","vibrations","On mesure la réceptance au point direct d'une structure peu amortie : force et réponse au même point, même direction. Que trouve-t-on entre deux résonances successives ?"],
  ["vib-impedance-002","vibrations","Sous la résonance : l'accélération suit-elle la force ?"],
  ["vib-impedance-003","vibrations","Plaque immense secouée en un point : elle se comporte comme…"],
  ["vib-impedance-004","vibrations","Quel composant électrique ressemble à une masse ?"],
  ["vib-impedance-006","vibrations","Loin au-dessus de f₀, quel élément contrôle la réponse ?"],
  ["vib-iso-001","vibrations","Deux étages de suspension en série : quelle pente d'isolation ?"],
  ["vib-iso-004","vibrations","Un absorbeur accordé supprime-t-il la résonance ?"],
  ["vib-iso-007","vibrations","Pour isoler une pompe : plots souples ou raides ?"],
  ["vib-mdof-002","vibrations","Un système non amorti a une matrice de masse M pleine et une matrice de raideur K. On note φ₁ et φ₂ deux modes propres de fréquences distinctes. Quelle relation est toujours vraie ?"],
  ["vib-mdof-009","vibrations","De quoi dépend un mode propre ?"],
  ["vib-rot-002","vibrations","Un rotor long (L/D = 4) reste immobile dans toutes les positions sur un banc à couteaux. On le monte et il vibre fort à 1×, avec des paliers en opposition de phase. Que conclure ?"],
  ["vib-rot-003","vibrations","Rotor bien au-dessus de sa vitesse critique : sa vibration ?"],
  ["vib-rot-005","vibrations","Pignon avec 2 fois plus de dents : la raie d'engrènement ?"],
  ["vib-sdof-001","vibrations","Un oscillateur (m, k, c) est excité par une force harmonique d'amplitude constante. L'amortissement réduit vaut ζ = 0,2. À quelle pulsation l'amplitude du déplacement est-elle maximale ?"],
  ["vib-sdof-004","vibrations","On modélise l'amortissement d'un matériau par une raideur complexe k(1 + jη), avec un facteur de perte η constant en fréquence. Quelle affirmation est juste ?"],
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
  ["vac-fl-003","vibroacoustique","Un piston circulaire de rayon a, monté dans un baffle rigide, vibre dans l'eau. À la fréquence étudiée, ka = 0,1. Comment est son impédance de rayonnement ?"],
  ["vac-num-001","vibroacoustique","Maillage 3D, fréquence max ×2 : nombre d'éléments ?"],
  ["vac-num-004","vibroacoustique","Calculer la coque à vide, puis l'eau : pourquoi est-ce faux ?"],
  ["vac-num-005","vibroacoustique","Mailler une tôle : quelle longueur fixe la taille des éléments ?"],
  ["vac-num-006","vibroacoustique","On distingue vérification et validation d'un modèle numérique. Quelle action relève de la vérification ?"],
  ["vac-num-008","vibroacoustique","Calcul explicite, un seul élément 10 fois plus fin : le pas ?"],
  ["vac-ray-001","vibroacoustique","Une plaque finie, bafflée, est excitée en champ réverbérant de vibration. On trace son facteur de rayonnement σ en fonction de la fréquence. Où σ dépasse-t-il nettement 1 ?"],
  ["vac-ray-002","vibroacoustique","Sous la fréquence critique, par où rayonne une plaque ?"],
  ["vac-ray-003","vibroacoustique","Force ponctuelle sous la coïncidence : que règle le bruit ?"],
  ["vac-sea-001","vibroacoustique","On prédit par SEA la vibration d'un panneau dans la bande de tiers d'octave à 63 Hz. La bande contient en moyenne 0,8 mode de ce panneau. Que penser de cette prédiction ?"],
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
const linesOf = (text, size, room) => { let n = 1, x = 0; for (const w of text.split(/ (?![?:;!])|(?<=-)/)) { const l = w.length * size * 0.56; if (l > room) return Infinity; if (x && x + size * 0.3 + l > room) { n++; x = l; } else x += (x ? size * 0.3 : 0) + l; } return n; };
const fit = (text, room, high, scale) => { for (const size of [34, 28, 24, 20, 17, 15, 13]) { const n = linesOf(text, size * scale, room); if (n * size * scale * LEAD <= high) return { size, lines: n }; } return null; };

// Place de la question. flat : téléphone couché. bare : trop bas pour le nom du domaine.
const frame = ({ width: W, height: H, fontScale: F }) => {
  const E = W < 150 || H < 130 ? 16 : 20, flat = W >= 250 && H < 160, bare = H < 190, head = bare ? 0 : 18 * F + 10;
  return { E, flat, bare, head, room: W - 2 * E - (flat ? 60 : 0), base: flat ? H - 24 : H - E - head - 64 };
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
// Seules les questions qui tiennent entières dans la case entrent dans la file.
const current = ctx => {
  const { room, base } = frame(ctx), order = shuffled(ctx.state.cards ?? START, ctx.now), whole = order.filter(c => fit(c[2], room, base, ctx.fontScale)), ring = whole.length ? whole : order;
  return ring[(Math.floor(ctx.now / TURN) + ctx.state.skips) % ring.length];
};

widget = {
  initialState: { cards: null, skips: 0 },
  refreshMinutes: 180,
  // En échec, le widget garde le paquet qu'il a.
  async load(ctx) {
    try {
      const r = await fetch(DECK_URL), data = r.ok ? await r.json() : null;
      const deck = data?.version === 2 ? data.cards.filter(c => c.length === 3 && c.every(x => typeof x === "string")) : [];
      if (deck.length) ctx.state.cards = deck.slice(0, 300);
    } catch (e) { console.log(String(e)); }
  },
  timeline(ctx) { const first = (Math.floor(ctx.now / TURN) + 1) * TURN; return Array.from({ length: 8 }, (_, i) => ({ at: first + i * TURN + 1000 })); },
  actions: { skip(ctx) { ctx.state.skips += 1; } },
  render(ctx) {
    const F = ctx.fontScale, { E, flat, bare, head, room, base } = frame(ctx), [id, domain, question] = current(ctx), [name, tint, short] = domainOf(domain), mate = P(tint, tint);
    const open = M.clickable(openUrl(cardUrl(id)));
    const shell = child => Surface({ color: K.ground, contentColor: K.ink }, Box(M.fillMaxSize().border(3, mate, WidgetCornerShape), child));
    const ask = () => { const q = fit(question, room, base, F) ?? { size: 13, lines: 12 }; return say(question, q.size, Bold, K.ink, M, { maxLines: q.lines + 1 }); };
    const next = (wide, m) => Box(m.height(40).border(1, K.line, CircleShape).clip(CircleShape).clickable(action("skip")), { contentAlignment: Alignment.Center },
      wide ? say("Suivante", 15, SemiBold, K.ink) : Icon("arrowRight", M.size(20), { bold: true, tint: K.ink, contentDescription: "Question suivante" }));

    if (flat) return shell(Row(M.fillMaxSize(), { verticalAlignment: Alignment.CenterVertically },   // téléphone couché
      Box(M.weight(1).fillMaxHeight().then(open).padding({ start: E, end: 12, vertical: 12 }), { contentAlignment: Alignment.CenterStart }, ask()), next(false, M.padding({ end: E }).width(48))));

    const caps = name.length * 11 * F <= room - 36, words = 8 * 0.56 * 15 * F + 28, wide = words <= room;
    return shell(Column(M.fillMaxSize(),
      Column(M.weight(1).fillMaxWidth().then(open).padding({ start: E, end: E, top: E }),
        bare ? null : Row(M.fillMaxWidth().height(head), { verticalAlignment: Alignment.Top },
          caps ? say(name.toUpperCase(), 13, Bold, mate, M.weight(1), { letterSpacing: 1 }) : say(name.length * 9 * F > room - 30 ? short : name, 15, SemiBold, mate, M.weight(1)), say(VERSION, 11, Normal, K.soft)),
        Box(M.weight(1).fillMaxWidth(), { contentAlignment: Alignment.CenterStart }, ask())),
      Row(M.fillMaxWidth().padding({ start: E, end: E, top: 8, bottom: 16 }), next(wide, wide ? M.widthIn({ min: words }).width(Math.min(room, 130 * F)) : M.fillMaxWidth()))));
  },
};
