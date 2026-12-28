// ForgeDeck : une question de tête sur l'écran d'accueil, avec 3 choix, « pourquoi » et répétition espacée.
// Produit par tools/build_widget.py. main d'abord ; tant que la PR 4 n'est pas fusionnée, sa branche.
const SOURCE = "https://raw.githubusercontent.com/ryanbacc/ForgeDeck/main/app/data/widget.json";
const BRANCH = "https://raw.githubusercontent.com/ryanbacc/ForgeDeck/claude/project-thread-hfp9bc/app/data/widget.json";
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
  ["aco-gr-003", "acoustique", "Son juste audible à 1 kHz : de combien l'air bouge-t-il ?", "D'une fraction d'atome", "Environ 8 picomètres, un dixième d'atome. À pression égale, un grave déplace plus d'air : ω est au dénominateur.", "De l'épaisseur d'un cheveu", "De la taille d'une bactérie"],
  ["vib-cont-005", "vibrations", "Plaque en flexion : la densité modale change-t-elle avec f ?", "Non, elle est constante", "Le nombre de modes croît comme f, donc sa pente est fixe. Dans une salle, la densité croît comme f².", "Oui, elle croît comme f", "Oui, elle croît comme f²"],
  ["aco-mes-005", "acoustique", "De la pression moyenne à la puissance : que faut-il ajouter ?", "10 log de la surface de mesure", "Un arroseur : pluie par m² × surface = débit. Rayon ×2 : la pression perd 6 dB, la surface en rend 6.", "Rien, les niveaux sont égaux", "20 log de la surface de mesure"],
  ["hyd-prop-003", "hydroacoustique", "Vers où se courbent les rayons sonores dans la mer ?", "Vers la faible célérité", "Comme une voiture dont une roue passe dans le sable : elle tourne du côté lent. D'où les zones d'ombre.", "Vers la forte célérité", "Toujours vers le fond"],
  ["vac-num-005", "vibroacoustique", "Mailler une tôle : quelle longueur fixe la taille des éléments ?", "L'onde de flexion la plus courte", "La maille d'un filet se règle sur le plus petit poisson. Fréquence ×4 : onde ÷2, donc 4 fois plus d'éléments.", "L'onde du son dans l'air", "L'onde de flexion la plus longue"],
  ["vib-iso-004", "vibrations", "Un absorbeur accordé supprime-t-il la résonance ?", "Non, il la coupe en deux", "À f₀, l'absorbeur annule le mouvement. Mais le système a gagné un mode : un pic de chaque côté.", "Oui, le pic disparaît", "Oui, il laisse un seul pic plus bas"],
  ["aco-mod-004", "acoustique", "Tu verses de l'eau dans une bouteille sifflante. La note ?", "Plus aiguë", "L'air du goulot est la masse, l'air de la bouteille le ressort. Moins d'air : ressort plus raide. Air ÷2 : f × √2.", "Plus grave", "Inchangée"],
  ["aco-sph-005", "acoustique", "Très près d'une petite source, que fait surtout l'air ?", "Il va et vient en bloc", "Sous λ/6, l'inertie domine : l'air s'écarte et revient, comme une masse accrochée à la source. Peu d'énergie part.", "Il se comprime et part au loin", "Il reste presque immobile"],
  ["vac-cl-001", "vibroacoustique", "Bruit d'écoulement, fréquence ×2 : taille des tourbillons ?", "Divisée par 2", "Des nuages devant le soleil : un petit passe vite, un gros lentement. Vitesse ×2 : taille ×2 à la même fréquence.", "Multipliée par 2", "Inchangée"],
  ["vib-impedance-004", "vibrations", "Quel composant électrique ressemble à une masse ?", "Une inductance", "La masse s'oppose aux variations de vitesse, la bobine aux variations de courant. Le ressort est un condensateur.", "Un condensateur", "Une résistance"],
  ["aco-src-001", "acoustique", "Pourquoi un haut-parleur sans caisse n'a-t-il pas de basses ?", "L'air contourne le bord", "Une rame agitée lentement : l'eau en fait le tour, sans vague. Seul compte le trajet comparé à la longueur d'onde.", "L'air freine trop la membrane", "L'air absorbe les graves"],
  ["mec-mat-003", "mecanique", "Acier, alu, titane : lequel a le meilleur rapport E/ρ ?", "Ils se valent, à 10 % près", "Même rapport, donc même vitesse d'onde : environ 5 km/s. L'alu gagne en flexion, car il est plus épais à masse égale.", "Le titane, nettement", "L'aluminium, nettement"],
  ["prog-ia-005", "programmation", "Normaliser avant de séparer train et test : quel défaut ?", "Une fuite de données", "La moyenne contient déjà le test : le modèle a vu une partie du corrigé. Calcule-la sur le train seul.", "Aucun, c'est la bonne méthode", "Un jeu de test trop petit"],
  ["vib-sdof-012", "vibrations", "Amortissement critique (ζ = 1) : que fait le système lâché ?", "Il revient sans osciller", "C'est le retour le plus rapide sans dépassement, comme un bon ferme-porte. Plus amorti, il revient plus lentement.", "Il oscille une fois, puis s'arrête", "Il ne revient jamais"],
  ["vac-cl-003", "vibroacoustique", "Pourquoi un grand hydrophone entend-il moins l'écoulement ?", "Les tourbillons s'y compensent", "Un grand navire ignore le clapot, mais suit la houle. Le son, plus long que le capteur, reste intact. Côté ×2 : −6 dB.", "Il est lourd, donc il vibre moins", "Il ralentit l'écoulement"],
  ["aco-gr-008", "acoustique", "Dans un son, l'air voyage-t-il avec l'onde ?", "Non, il oscille sur place", "Comme une ola dans un stade : la vague avance, chacun reste à sa place. L'onde transporte l'énergie, pas l'air.", "Oui, à la même vitesse", "Oui, mais bien plus lentement"],
  ["aco-fond-002", "acoustique", "Petite source, même débit, fréquence ×2 : la pression ?", "Elle double (+6 dB)", "C'est l'accélération de l'air qui sonne. Une porte poussée lentement est muette, une porte claquée non.", "Elle ne change pas", "Elle est divisée par 2"],
  ["vib-ale-004", "vibrations", "Bruit large bande, facteur Q ×2 : la réponse efficace ?", "Multipliée par 1,4", "Un tas de sable 4 fois plus haut, 2 fois plus étroit : 2 fois plus de sable. La valeur efficace en est la racine.", "Multipliée par 2", "Multipliée par 4"],
  ["vac-coincidence-001", "vibroacoustique", "Plaque deux fois plus épaisse : sa fréquence critique ?", "Divisée par 2", "Une course : plus raide, l'onde de flexion rattrape le son plus tôt. Repère : 12 Hz·m pour l'acier dans l'air.", "Multipliée par 2", "Inchangée"],
  ["hyd-bruit-001", "hydroacoustique", "Mer calme, 50 Hz : quelle source domine le bruit ambiant ?", "Le trafic maritime lointain", "Les graves sont très peu absorbés, donc ils voyagent loin. Le vent domine au-dessus de quelques centaines de Hz.", "Le vent et les vagues", "L'agitation thermique de l'eau"],
  ["aco-fond-005", "acoustique", "Voiture à 72 km/h : de combien chute la note au passage ?", "Environ 12 %, soit un ton", "La source rattrape ses ondes devant, puis les étire derrière. L'écart relatif vaut environ 2v/c : vitesse ×2, écart ×2.", "Environ 1 %", "Environ 50 %, soit une octave"],
  ["vib-ale-005", "vibrations", "Bruit gaussien, 100 Hz, 1 h : dépasse-t-on 3 sigma ?", "Oui, des milliers de fois", "Un billet presque toujours perdant, acheté 360 000 fois. En bande étroite, 1 cycle sur 90 dépasse 3 sigma.", "Non, jamais", "Oui, une ou deux fois"],
  ["aco-guide-001", "acoustique", "Conduit : quand un mode non plan peut-il se propager ?", "Une demi-onde tient dans la largeur", "L'eau d'une bassine a besoin de place pour balancer d'un bord à l'autre. Diamètre ×2 : coupure ÷2.", "La longueur dépasse une onde", "L'onde est plus longue que la largeur"],
  ["vac-coq-004", "vibroacoustique", "Raidisseurs deux fois plus écartés : fréquence du panneau ?", "Divisée par 4", "Une planche sur deux tréteaux : écarte-les, elle devient vite molle. Épaisseur ×2 : fréquence ×2 seulement.", "Divisée par 2", "Multipliée par 2"],
  ["hel-sil-003", "helices", "4 barres devant l'hélice : 7 ou 8 pales ?", "7 pales", "Avec 8, les pales passent ensemble dans les défauts et la poussée pulse. Avec 7, les efforts se compensent.", "8 pales", "Aucune différence"],
  ["mat-proba-005", "maths", "Loi normale : quelle part sort de ±3σ ?", "Environ 0,3 %", "Soit 1 valeur sur 370. Repères : 68 % dans ±1σ, 95 % dans ±2σ, 99,7 % dans ±3σ.", "Environ 5 %", "Environ 0,003 %"],
  ["aco-guide-003", "acoustique", "Mode juste au-dessus de sa coupure : vitesse de l'énergie ?", "Presque nulle", "Une balle qui rebondit entre deux murs : elle va vite, mais presque sur place. Plus la fréquence monte, plus elle avance.", "Celle du son, c", "Plus grande que c"],
  ["mec-stab-002", "mecanique", "Poteau encastré-libre au lieu de bi-articulé. Charge critique ?", "Divisée par 4", "Il flambe comme un poteau bi-articulé deux fois plus long. La charge varie en 1/L².", "Divisée par 2", "Multipliée par 4"],
  ["vib-choc-001", "vibrations", "Choc très bref sur une masse : qui fixe sa vitesse ?", "L'impulsion divisée par la masse", "Un ballon part avec l'élan reçu, peu importe le détail du coup. Le ressort n'a pas encore eu le temps d'agir.", "La force maximale sur la raideur", "La fréquence propre"],
  ["aco-guide-004", "acoustique", "Chambre d'expansion : qu'est-ce qui fixe la perte maximale ?", "Le rapport des sections", "À chaque changement de largeur, une part de l'onde fait demi-tour. La longueur, elle, choisit les fréquences atténuées.", "La longueur de la chambre", "L'épaisseur des parois"],
  ["vac-fl-002", "vibroacoustique", "Tôle plongée dans l'eau : où va sa fréquence critique ?", "Environ 20 fois plus haut", "La flexion doit rattraper un son 4 fois plus rapide, mais elle n'accélère qu'en racine de f. Il faut donc 4,3² fois plus.", "Environ 4 fois plus haut", "Au même endroit"],
  ["vib-choc-003", "vibrations", "Choc deux fois plus court : la plage de fréquences excitée ?", "Elle monte 2 fois plus haut", "Marteau en caoutchouc : boum. Marteau en acier : ting. Plus c'est bref, plus c'est large. 11 ms : jusqu'à 140 Hz.", "Elle s'arrête 2 fois plus bas", "Elle ne change pas"],
  ["aco-imp-002", "acoustique", "Onde plane, niveau +10 dB : que fait l'intensité ?", "Elle est multipliée par 10", "Chaque tranche de 10 dB ajoute un zéro à l'énergie. La pression, elle, n'est multipliée que par 3,2.", "Elle double", "Elle est multipliée par 3,2"],
  ["vac-num-001", "vibroacoustique", "Maillage 3D, fréquence max ×2 : nombre d'éléments ?", "Multiplié par 8", "Des dés dans une boîte : deux fois plus petits, il en faut 8 fois plus. En surface : ×4 seulement.", "Multiplié par 2", "Multiplié par 4"],
  ["aco-mes-004", "acoustique", "Sonde d'intensité p-p : pourquoi échoue-t-elle en grave ?", "Le déphasage devient trop petit", "Mesurer une pente avec deux piquets trop proches : la moindre erreur fausse tout. Écartement ×2 : marge +3 dB.", "Les micros n'entendent plus le grave", "Un micro fait de l'ombre à l'autre"],
  ["vib-exp-006", "vibrations", "Capteur de 5 % de la masse modale : baisse de fréquence ?", "Environ 2,5 %", "La fréquence suit la racine de la masse : un petit pourcentage est divisé par 2. Capteur ×2 : décalage ×2.", "Environ 5 %", "Environ 0,25 %"],
  ["hyd-sonar-002", "hydroacoustique", "Fond réverbérant : émettre plus fort aide-t-il à voir l'écho ?", "Non, le rapport ne change pas", "La réverbération monte dB pour dB avec l'écho. Comme des pleins phares dans le brouillard.", "Oui, l'écho gagne 6 dB", "Oui, mais de 3 dB seulement"],
  ["aco-mod-003", "acoustique", "Salle rectangulaire : quel est le mode le plus grave ?", "Une demi-onde dans la longueur", "Une harpe : la corde la plus longue donne la note la plus grave. Longueur ×2 : fréquence ÷2. Repère : 5 m, 34 Hz.", "Une demi-onde dans la hauteur", "Une onde entière dans la longueur"],
  ["vib-fond-001", "vibrations", "Cylindre sur ressort : plus lent s'il glisse ou s'il roule ?", "S'il roule", "Le ressort paie deux factures : avancer et tourner. C'est comme une masse 1,5 fois plus grande : −18 %.", "S'il glisse", "C'est pareil, même masse"],
  ["vac-num-008", "vibroacoustique", "Calcul explicite, un seul élément 10 fois plus fin : le pas ?", "Divisé par 10 partout", "Un convoi avance à la vitesse du plus lent. L'onde ne doit pas traverser plus d'un élément par pas.", "Inchangé, il est trop petit", "Divisé par 100 partout"],
  ["aco-ondes-006", "acoustique", "Pourquoi un tonnerre lointain gronde-t-il sans claquer ?", "L'air a absorbé les aigus", "Une taxe à chaque oscillation : un aigu oscille plus de fois par mètre, il paie plus. À 4 kHz : environ 30 dB par km.", "Les aigus vont moins vite", "L'air amplifie les graves"],
  ["mec-ef-006", "mecanique", "La contrainte monte à chaque raffinement dans un angle vif ?", "C'est une singularité", "L'angle parfait donne une contrainte infinie. Modélise le congé réel, ou lis la contrainte à distance.", "Le maillage converge", "La matière plastifie"],
  ["vib-impedance-002", "vibrations", "Sous la résonance : l'accélération suit-elle la force ?", "Non, elle est en opposition", "Une balançoire en haut à droite accélère déjà vers la gauche. Chaque dérivée ajoute un quart de tour.", "Oui, elle est en phase", "Non, elle a 90° d'avance"],
  ["aco-perc-004", "acoustique", "Bruit +3 dB, même dose : que devient la durée permise ?", "Elle est divisée par 2", "Un seau sous un robinet : débit double, seau plein deux fois plus vite. +3 dB, c'est deux fois plus d'énergie.", "Elle ne change presque pas", "Elle est divisée par 10"],
  ["vac-ray-003", "vibroacoustique", "Force ponctuelle sous la coïncidence : que règle le bruit ?", "La masse par m² de la tôle", "Près du poing, seule la masse à pousser compte. Masse ×2 : −6 dB. Raideur et fréquence : aucun effet.", "La raideur de la tôle", "La fréquence de la force"],
  ["prog-np-004", "programmation", "np.vectorize accélère-t-il une boucle Python ?", "Presque pas", "Il appelle toujours la fonction une fois par élément. Le gain vient des vraies opérations NumPy, comme np.where.", "Oui, environ 100 fois", "Oui, sur tous les cœurs"],
  ["aco-refl-003", "acoustique", "Son venu de l'air, à 45° sur l'eau : que fait-il ?", "Il est entièrement réfléchi", "L'eau est 4,3 fois plus rapide : l'onde devrait trop pivoter pour y entrer. Au-delà de 13°, tout repart.", "Il entre et se redresse", "Il entre tout droit"],
  ["vib-impedance-003", "vibrations", "Plaque immense secouée en un point : elle se comporte comme…", "Un amortisseur", "Un caillou dans un lac : les ondes partent et ne reviennent pas. Épaisseur ×2 : puissance injectée −6 dB.", "Une masse", "Un ressort"],
  ["aco-refl-004", "acoustique", "Tube, matériau qui absorbe tout : que voit la sonde ?", "La même amplitude partout", "La digue renvoie les vagues, la plage les avale. Sans réflexion, ni maximum ni minimum. Rapport 3 : 75 % absorbés.", "Des maxima et des zéros nets", "Une pression nulle partout"],
  ["vac-sea-002", "vibroacoustique", "SEA : dans quel sens le facteur de couplage est-il plus grand ?", "Du moins de modes vers le plus", "Un placard qui ouvre sur un hall : on en sort facilement, on y rentre rarement. Le produit densité × facteur est égal.", "Du plus de modes vers le moins", "Il est égal dans les deux sens"],
  ["hel-bruit-003", "helices", "À quoi sert surtout le dévers des pales ?", "À étaler les à-coups du sillage", "Les sections traversent le pic de sillage l'une après l'autre. Comme des ciseaux plutôt qu'une guillotine.", "À augmenter la poussée", "À changer la fréquence de pale"],
  ["mat-four-001", "maths", "Signal carré symétrique : quelles harmoniques contient-il ?", "Les impaires seulement", "Leur amplitude décroît lentement, en 1/n, à cause des sauts. La troisième vaut un tiers du fondamental.", "Toutes", "Les paires seulement"],
  ["vib-rot-003", "vibrations", "Rotor bien au-dessus de sa vitesse critique : sa vibration ?", "Elle baisse et se stabilise", "Une essoreuse tremble puis se calme : elle tourne alors autour de son centre de masse. Raideur ×4 : critique ×2.", "Elle croît avec la vitesse", "Elle reste à son maximum"],
  ["aco-sal-001", "acoustique", "Absorption d'une salle ×2 : le temps de réverbération ?", "Il est divisé par 2", "Une baignoire : le volume est l'eau, l'absorption est la bonde. Volume ×2 : durée ×2. Bonde ×2 : durée ÷2.", "Il ne change pas", "Il est divisé par 4"],
  ["hyd-piston-001", "hydroacoustique", "Petit piston à vitesse fixe : f divisée par 2. La puissance ?", "Divisée par 4 (−6 dB)", "Petit devant la longueur d'onde, il déplace l'eau sans la comprimer. La résistance de rayonnement varie en f².", "Divisée par 2 (−3 dB)", "Inchangée"],
  ["vac-sea-003", "vibroacoustique", "Tôle deux fois plus épaisse : nombre de modes par hertz ?", "Divisé par 2", "Une feuille accepte des dizaines de plis serrés, une planche très peu. Surface ×2 : modes ×2.", "Multiplié par 2", "Inchangé"],
  ["aco-sal-003", "acoustique", "Salle de réunion : où la salle couvre-t-elle le son direct ?", "À environ 1 m", "Une bougie dans une pièce blanche : de loin, tu vois surtout les murs éclairés. Absorption ×4 : distance ×2.", "À environ 10 cm", "À environ 10 m"],
  ["mec-ef-003", "mecanique", "Pièce 3D libre : combien de modes à fréquence nulle ?", "6", "Trois translations et trois rotations, sans déformation. Plus de 6 : une liaison manque dans le modèle.", "0", "3"],
  ["vib-rot-005", "vibrations", "Pignon avec 2 fois plus de dents : la raie d'engrènement ?", "Sa fréquence double", "Une carte dans les rayons d'un vélo : un clic par rayon. Une hélice fait pareil avec ses pales.", "Sa fréquence est divisée par 2", "Elle ne bouge pas"],
  ["aco-src-003", "acoustique", "Haut-parleur courant : quelle part d'énergie devient du son ?", "Environ 0,4 %", "L'air est trop léger : la membrane patine. Le reste chauffe la bobine. Sensibilité +3 dB : rendement ×2.", "Environ 4 %", "Environ 40 %"],
  ["vac-tl-003", "vibroacoustique", "Cloison double : descendre sa résonance sans l'alourdir ?", "Élargir la lame d'air", "L'air est un ressort entre deux chariots : plus il est épais, plus il est mou. Lame ×4 : fréquence ÷2.", "Rétrécir la lame d'air", "Relier les deux plaques"],
  ["vib-sdof-005", "vibrations", "Deux machines s'enfoncent de 5 mm : laquelle vibre plus bas ?", "Aucune, même fréquence", "Un pendule ne dépend que de sa longueur, pas de sa masse. Enfoncement ×4 : fréquence ÷2. Repère : 5 mm, 7 Hz.", "La plus lourde", "La plus légère"],
  ["aco-mat-001", "acoustique", "Mousse collée au mur : pourquoi laisse-t-elle les graves ?", "L'air ne bouge pas contre le mur", "Un frein ne chauffe que si la roue tourne. L'air bouge le plus à un quart d'onde du mur : 86 cm à 100 Hz.", "Les graves ont trop d'énergie", "Ses pores sont trop petits"],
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

widget = {
  initialState: { deck: null, boxes: {}, open: null, recent: [], slot: 0 },
  refreshMinutes: 180,
  leftOut: { small: ["refresh"], tall: ["refresh", "choose"], wide: ["choose"], large: ["choose"] },   // choose : seulement si la question et ses choix ne tiennent pas ensemble
  async load(ctx) {
    let r = await fetch(SOURCE);
    if (r.status === 404) r = await fetch(BRANCH);
    if (r.status === 404) return;                  // fichier pas encore publié : le paquet de départ reste
    if (!r.ok) throw new Error("HTTP " + r.status);
    const { cards, faux } = await r.json(), text = (a, n) => Array.isArray(a) && a.length >= n && a.slice(0, n).every(x => typeof x === "string");
    if (!Array.isArray(cards) || !cards.length || !cards.every(c => text(c, 5))) throw new Error("format");
    const deck = cards.map((c, i) => text(faux?.[i], 2) ? [...c.slice(0, 5), ...faux[i].slice(0, 2)] : null).filter(Boolean);   // sans choix, une question ne s'affiche pas
    if (deck.length) ctx.state.deck = deck.slice(0, 150);
  },
  timeline(ctx) { const first = (Math.floor(ctx.now / TURN) + 1) * TURN; const at = Array.from({ length: 8 }, (_, i) => first + i * TURN + 1000); if (isOpen(ctx.state, ctx.now)) at.push(ctx.state.open.at + TURN + 1000); return at.sort((a, b) => a - b).map(t => ({ at: t, state: {} })); },   // et la réponse se referme après 3 h
  actions: {
    choose(ctx, a) { ctx.state.open = { id: a.id, at: ctx.now }; },
    skip(ctx, a) { played(ctx.state, a.id, ctx.now, true); },   // ne touche pas à la révision
    next(ctx) { ctx.state.open = null; },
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
    const picks = picksOf(s, card), choice = (i, size, lines, m) => Box(m.border(1, K.line, RoundedCornerShape(12)).clip(RoundedCornerShape(12)).clickable(action("pick", { id, pick: i })).padding({ horizontal: 10, vertical: 2 }), { contentAlignment: Alignment.CenterStart }, say(card[i], size, Medium, K.ink, M, { maxLines: lines }));
    const choices = (width, space, sizes, tight = 6) => {
      for (const size of sizes) {
        const n = picks.map(i => linesOf(card[i], size * F, width - 26, 0.6)); if (!n.every(Number.isFinite)) continue;
        const need = n.map(x => Math.max(34, x * size * F * LEAD + 8)), top = Math.max(...need), rows = 3 * top + 2 * tight <= space ? need.map(() => Math.max(top, Math.min(52, Math.floor((space - 2 * tight) / 3)))) : need, total = rows.reduce((a, b) => a + b, 2 * tight);
        if (total <= space) return { high: total, size, node: Column(M.width(width), { verticalArrangement: Arrangement.spacedBy(tight) }, picks.map((i, j) => choice(i, size, n[j], M.fillMaxWidth().height(rows[j])))) };
      }
      return null;
    };
    // Dernier recours, pour les plus petites cases : une liste à faire défiler.
    const scroll = (width, space) => { const n = Math.max(...picks.map(i => Math.min(9, linesOf(card[i], 13 * F, width - 26, 0.6)))), k = Math.max(1, Math.min(3, Math.floor(space / (n * 13 * F * LEAD + 14)))); return LazyColumn(M.fillMaxSize(), items(picks, { key: i => i }, i => Box(M.fillMaxWidth().fillParentMaxHeight(1 / k).padding({ vertical: 3 }), choice(i, 13, n, M.fillMaxSize())))); };

    const says = "Autre question", skip = action("skip", { id }), next = action("next");
    // Bouton « Autre question » : en mots si la largeur le permet, sinon en flèche.
    const other = (onClick, width, m, main) => says.length * 8.6 * F + 24 <= width ? pill(says, onClick, m, high, main) : 8 * 8.6 * F + 20 <= width ? pill("Suivante", onClick, m, high, main) : round("arrowRight", says, onClick, m, high, main);
    const verdictOnly = room < 130, verdict = Row({ ...MID, horizontalArrangement: Arrangement.spacedBy(4) }, Icon(ok ? "check" : "x", M.size(20), { bold: true, tint: ok ? K.good : K.bad, contentDescription: verdictOnly ? (ok ? "Exact" : "Raté") : null }), verdictOnly ? null : say(ok ? "Exact" : "Raté", 15, Bold, ok ? K.good : K.bad)), verdictW = verdictOnly ? 20 : 26 + 5 * 9 * F;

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
        say(name.length * 9 * F > room ? domainOf(domain)[2] ?? name : name, 15, SemiBold, K.mate, M.weight(1)), W >= 250 ? [W >= 300 ? say(status, 13, Medium, K.soft) : null, IconButton(M.size(20).requiredSize(32), { onClick: action("refresh") }, Icon("arrowClockwise", M.size(20), { tint: K.ink, contentDescription: "Actualiser les questions" }))] : null);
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

    if (!done) {
      const w = Math.floor((room - 16) * 0.52), left = room - 16 - w;
      if (f === "wide") {   // question à gauche, choix à droite
        const c = choices(w, all, [15, 13]), q = fit(question, [20, 17, 15, 13], left, base, ctx);
        if (c && q) return page(Row(M.fillMaxSize(), { horizontalArrangement: Arrangement.spacedBy(16) }, Column(M.weight(1).fillMaxHeight(), say(question, q.size, Bold, K.ink, M, { maxLines: q.lines + 1 }), Spacer(M.weight(1)), other(skip, left, M.fillMaxWidth())), c.node));
      } else if (f !== "small") {
        for (const [qs, cs] of [[20, 17], [20, 15], [17, 15], [15, 15], [17, 13], [15, 13], [13, 13]]) {
          const q = fit(question, [qs], room, 999, ctx), c = q && choices(room, base - q.high - 12, [cs], 8);
          if (c) return page(say(question, qs, Bold, K.ink, M, { maxLines: q.lines + 1 }), Spacer(M.height(12)), c.node, ...withMemory(base - q.high - 12 - c.high, other(skip, room, M.fillMaxWidth())));
        }
      }
      if (open) {   // petite case, second temps : les choix, sous la question si elle tient
        const q = fit(question, [15, 13], room, 999, ctx), q13 = fit(question, [13], room, 999, ctx);
        for (const o of [q, q13]) { const c = o && choices(room, all - o.high - 8, [15, 13]); if (c) return page(say(question, o.size, SemiBold, K.soft, M, { maxLines: o.lines }), Spacer(M.weight(1)), c.node); }
        return page(choices(room, all, [15, 13])?.node ?? scroll(room, all));
      }
      // Premier temps : la question seule. « Autre question » garde sa place d'un affichage à l'autre.
      const two = f === "tall" || f === "large", space = two ? base - high - 8 : base, q = fit(question, [28, 20, 17, 15, 13], room, space, ctx) ?? { size: 13, lines: 9 }, show = pill("Choix", action("choose", { id }), two ? M.fillMaxWidth() : M.weight(1), high, true);
      const foot = two ? [show, Spacer(M.height(8)), other(skip, room, M.fillMaxWidth())] : f === "wide" ? Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(16) }, other(skip, left, M.width(left)), show) : Row(M.fillMaxWidth(), gap, show, round("arrowRight", says, skip, M.width(high), high));
      return page(Box(M.weight(1).fillMaxWidth(), say(question, q.size, Bold, K.ink, M, { maxLines: q.lines + 1 })), Spacer(M.height(8)), foot);   // une ligne de marge : la police du téléphone peut être plus large
    }

    // Corrigé : verdict en mots, question, réponse, pourquoi.
    const link = W >= 300, foot = Row(M.fillMaxWidth(), { ...MID, ...gap }, verdict, other(next, room - verdictW - 8 - (link ? high + 8 : 0), M.weight(1), true), link ? round("arrowUpRight", "Ouvrir la carte complète", openUrl(SITE + id + "/verso"), M.width(high), high) : null);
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
