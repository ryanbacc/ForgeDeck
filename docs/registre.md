# Registre des cartes

Fichier généré par `tools/build.py`. Ne pas modifier à la main.
Avant un lot : lire la section du chapitre visé. Viser les notions « ○ », éviter de reposer une question existante.

## acoustique

### acoustique / ondes — Équation des ondes et célérité  (fiche : cours-ondes)

- 1. · linéarisation : petites perturbations, équations d'Euler et de continuité — aco-ondes-004, aco-ondes-005
- 2. · équation des ondes, célérité adiabatique (Laplace) contre isotherme (Newton) — aco-ondes-002, aco-ondes-008
- 3. · célérité dans l'air selon la température, dans l'eau, dans les solides — aco-ondes-001, aco-ondes-007, aco-ondes-009
- 4. · longueur d'onde, nombre d'onde, période, pulsation — aco-ondes-003, aco-ondes-010
- 5. · absorption dans l'air : viscosité, conduction thermique, relaxation de O₂ et N₂ — aco-ondes-006
  - `aco-ondes-001` numerique n1 [3] : [célérité, gaz parfait] Calculer la célérité du son à $20\,{}^\circ\mathrm{C}$. — **masquée**
  - `aco-ondes-002` qcm n1 [2] : [célérité, Laplace, Newton, adiabatique] D'où vient son erreur ?
  - `aco-ondes-003` ordre-grandeur n1 [4] : [longueur d'onde, eau] Ordre de grandeur de la longueur d'onde ?
  - `aco-ondes-004` numerique n1 [1] : [linéarisation, nombre de Mach acoustique, petites perturbations] Que vaut le nombre de Mach acoustique $u/c$ (valeurs efficaces) ? — **masquée**
  - `aco-ondes-005` qcm n2 [1] : [linéarisation, équation d'Euler, terme convectif] Quel terme disparaît ?
  - `aco-ondes-006` qcm n1 [5] : [compréhension, absorption atmosphérique, relaxation, fréquence] Où sont passés les aigus ?
  - `aco-ondes-007` ordre-grandeur n1 [3] : [célérité, solide, onde longitudinale, acier] Quel est l'ordre de grandeur de la célérité des ondes longitudinales,… — **masquée**
  - `aco-ondes-008` qcm n2 [2] : [Newton, Laplace, adiabatique, eau] L'erreur de Newton est-elle aussi forte dans l'eau ?
  - `aco-ondes-009` qcm n1 [3] : [compréhension, célérité, compressibilité, eau] Pourquoi le son va-t-il plus vite dans l'eau ?
  - `aco-ondes-010` qcm n1 [4] : [compréhension, fréquence, longueur d'onde, changement de milieu] Quelle grandeur reste la même des deux côtés de l'interface ?

### acoustique / grandeurs — Grandeurs acoustiques  (fiche : cours-grandeurs)

- 1. · pression acoustique, valeur efficace, valeur crête — aco-gr-001
- 2. · vitesse particulaire, déplacement particulaire — aco-gr-002, aco-gr-003, aco-gr-007, aco-gr-008
- 3. · intensité, puissance, densité d'énergie — aco-gr-004
- 4. · moyennes temporelles, notation complexe — aco-gr-005, aco-gr-006
  - `aco-gr-001` qcm n1 [1] : [valeur efficace, valeur crête, sinus] Quelle est l'amplitude crête de la pression ?
  - `aco-gr-002` numerique n1 [2] : [déplacement particulaire, vitesse particulaire, onde plane] Quel est le déplacement particulaire efficace, en micromètres ? — **masquée**
  - `aco-gr-003` qcm n1 [2] : [compréhension, seuil d'audition, déplacement particulaire, ordre de grandeur] Quelle est la taille de ce mouvement ?
  - `aco-gr-004` qcm n2 [3] : [densité d'énergie, énergie cinétique, énergie potentielle] Quelle relation les lie ?
  - `aco-gr-005` qcm n3 [4] : [notation complexe, intensité active, moyenne temporelle] Quelle expression donne l'intensité active $\langle p\,u \rangle$ ?
  - `aco-gr-006` code n2 [4] : [intensité active, intensité apparente, numpy] Qu'affiche ce code ? — **masquée**
  - `aco-gr-007` qcm n1 [2] : [déplacement particulaire, vitesse particulaire, quadrature, onde plane] Où le déplacement particulaire est-il maximal ?
  - `aco-gr-008` qcm n1 [2] : [compréhension, vitesse particulaire, célérité] Que désigne la vitesse particulaire $u$ ?

### acoustique / decibels — Niveaux en décibels  (fiche : cours-decibels)

- 1. · niveaux de pression, d'intensité, de puissance ; références dans l'air et dans l'eau — aco-db-003, aco-db-006, aco-db-009
- 2. · addition de sources incohérentes et cohérentes — aco-db-001, aco-db-002, aco-db-008
- 3. · bandes d'octave et de tiers d'octave, niveau spectral — aco-db-004, aco-db-007
- 4. · pondération A, niveau équivalent — aco-db-005
  - `aco-db-001` numerique n1 [2] : [addition de niveaux, sources incohérentes] Quel est le niveau total quand elles tournent ensemble ? — **masquée**
  - `aco-db-002` qcm n1 [2] : [cohérence, interférences, addition de niveaux] Quel niveau mesure-t-on avec les deux haut-parleurs ?
  - `aco-db-003` numerique n2 [1] : [air, eau, référence, intensité] De combien le niveau de pression dans l'eau (dB re 1 µPa) dépasse-t-i… — **masquée**
  - `aco-db-004` qcm n2 [3] : [bande d'octave, tiers d'octave, bruit blanc] Quel niveau donne-t-il dans la bande d'octave centrée sur $1\,\mathrm…
  - `aco-db-005` code n1 [4] : [niveau équivalent, Leq, moyenne énergétique] Quelle ligne contient l'erreur ?
  - `aco-db-006` code n1 [1] : [valeur efficace, valeur crête, niveau de pression, numpy] Qu'affiche ce code ? — **masquée**
  - `aco-db-007` numerique n1 [3] : [niveau spectral, tiers d'octave, bruit blanc, largeur de bande] Quel est le niveau dans cette bande, en dB re $20\,\mu\mathrm{Pa}$ ? — **masquée**
  - `aco-db-008` numerique n1 [2] : [bruit de fond, soustraction de niveaux, correction] Quel est le niveau dû à la machine seule ? — **masquée**
  - `aco-db-009` qcm n1 [1] : [compréhension, niveau de pression, logarithme] Que devient la pression efficace ?

### acoustique / impedance — Ondes planes et impédance  (fiche : cours-ondes-planes)

- 1. · onde plane progressive : p = ρc u — aco-imp-001, aco-imp-005
- 2. · impédance caractéristique, impédance spécifique, impédance acoustique — aco-imp-003, aco-imp-006
- 3. · intensité d'une onde plane — aco-imp-002
- 4. · valeurs de ρc dans l'air et dans l'eau — aco-imp-004
  - `aco-imp-001` numerique n1 [1] : [vitesse particulaire, impédance caractéristique] Calculer la vitesse particulaire efficace. — **masquée**
  - `aco-imp-002` qcm n1 [3] : [compréhension, intensité, décibels, onde plane] Que fait son intensité ?
  - `aco-imp-003` qcm n2 [2] : [impédance acoustique, impédance spécifique, unités] Laquelle s'exprime en $\mathrm{Pa{\cdot}s/m^3}$ ?
  - `aco-imp-004` ordre-grandeur n1 [4] : [impédance caractéristique, air, eau] Quel est l'ordre de grandeur du rapport $(\rho c)_\mathrm{eau}/(\rho …
  - `aco-imp-005` qcm n2 [1] : [onde régressive, signe, équation d'Euler] Quelle relation lie $p$ et $u_x$ ?
  - `aco-imp-006` qcm n1 [2] : [compréhension, impédance caractéristique, onde plane] De quoi dépend cette impédance ?

### acoustique / ondes-spheriques — Ondes sphériques et divergence  (fiche : cours-ondes-spheriques)

- 1. · onde sphérique : décroissance en 1/r, −6 dB par doublement de distance — aco-sph-001
- 2. · champ proche (kr ≪ 1) et champ lointain — aco-sph-003, aco-sph-005
- 3. · lien entre puissance et pression en champ libre, facteur de directivité — aco-sph-002
- 4. · divergence cylindrique, −3 dB par doublement de distance — aco-sph-004
  - `aco-sph-001` qcm n1 [1] : [divergence sphérique, champ libre] Comment varie le niveau de pression ?
  - `aco-sph-002` numerique n2 [3] : [puissance acoustique, champ libre, Lw] Quel niveau de pression mesure-t-on à $10\,\mathrm{m}$ ?
  - `aco-sph-003` qcm n2 [2] : [champ proche, impédance de rayonnement, onde sphérique] Que vaut l'impédance spécifique $p/u$ ?
  - `aco-sph-004` qcm n1 [4] : [divergence cylindrique, source linéique, bruit routier] Quel niveau attend-on à $80\,\mathrm{m}$ ?
  - `aco-sph-005` qcm n1 [2] : [compréhension, champ proche, champ lointain, kr] Cherche d'abord ta propre image. Puis choisis : que fait surtout l'ai…

### acoustique / reflexion — Réflexion et transmission  (fiche : cours-reflexion)

- 1. · coefficients de réflexion et de transmission en incidence normale — aco-refl-001, aco-refl-006
- 2. · paroi rigide, surface libre (paroi molle) — aco-refl-002, aco-refl-005
- 3. · interface air-eau — aco-refl-001, aco-refl-006
- 4. · incidence oblique : loi de Snell-Descartes, angle critique — aco-refl-003
- 5. · ondes stationnaires, taux d'onde stationnaire — aco-refl-004
  - `aco-refl-001` numerique n2 [1, 3] : [transmission, interface air-eau, impédance] De combien de décibels l'intensité transmise est-elle inférieure à l'… — **masquée**
  - `aco-refl-002` qcm n1 [2] : [paroi rigide, réflexion, onde stationnaire] Que vaut l'amplitude de la pression **sur la paroi** ?
  - `aco-refl-003` qcm n1 [4] : [compréhension, angle critique, réfraction, interface air-eau] Que fait-il ?
  - `aco-refl-004` qcm n1 [5] : [compréhension, ondes stationnaires, tube de Kundt, absorption] Que trouve-t-elle ?
  - `aco-refl-005` qcm n2 [2] : [surface libre, paroi molle, Lloyd, hydrophone] Quel niveau mesure-t-il, par rapport à l'onde incidente seule ? — **masquée**
  - `aco-refl-006` qcm n1 [1, 3] : [compréhension, interface air-eau, désadaptation d'impédance] Pourquoi presque tout le son est-il réfléchi à la surface ?

### acoustique / modes — Tuyaux, cavités et résonateurs  (fiche : cours-modes)

- 1. · modes d'un tuyau ouvert ou fermé, correction de bout — aco-mod-001, aco-mod-002, aco-mod-007
- 2. · modes d'une cavité rectangulaire — aco-mod-003
- 3. · résonateur de Helmholtz — aco-mod-004
- 4. · densité modale, fréquence de Schroeder — aco-mod-005, aco-mod-006
  - `aco-mod-001` numerique n2 [1] : [tuyau quart d'onde, correction de bout] Quelle est la fréquence du premier mode, avec la correction de bout ? — **masquée**
  - `aco-mod-002` qcm n1 [1] : [tuyau fermé-ouvert, harmoniques impaires] Quelles sont les fréquences des deux modes suivants ?
  - `aco-mod-003` qcm n1 [2] : [compréhension, modes de salle, cavité rectangulaire, sens physique] Quel est son mode le plus grave ?
  - `aco-mod-004` qcm n1 [3] : [compréhension, résonateur de Helmholtz, masse-ressort, tendance] Que fait la note ?
  - `aco-mod-005` ordre-grandeur n2 [4] : [fréquence de Schroeder, champ diffus] Quel est l'ordre de grandeur de sa fréquence de Schroeder ? — **masquée**
  - `aco-mod-006` qcm n3 [4] : [densité modale, tiers d'octave] Combien de modes la bande à 1 kHz contient-elle, par rapport à celle …
  - `aco-mod-007` qcm n2 [1] : [onde stationnaire, nœud de pression, tuyau fermé-ouvert] Où sont les nœuds de pression, en partant du fond ?

### acoustique / salles — Acoustique des salles  (fiche : cours-salles)

- 1. · absorption, coefficient d'absorption, aire d'absorption équivalente — aco-sal-001
- 2. · formule de Sabine, temps de réverbération — aco-sal-001, aco-sal-002
- 3. · champ direct et champ diffus, distance critique — aco-sal-003
  - `aco-sal-001` qcm n1 [1, 2] : [compréhension, Sabine, temps de réverbération, tendance] Que fait le temps de réverbération ?
  - `aco-sal-002` qcm n2 [2] : [Sabine, similitude, temps de réverbération] Comment varie le temps de réverbération ?
  - `aco-sal-003` qcm n1 [3] : [compréhension, distance critique, champ diffus, ordre de grandeur] À partir de quelle distance entends-tu surtout la salle, et non la pe…

### acoustique / sources — Sources sonores et directivité  (fiche : cours-sources)

- 1. · monopôle, dipôle : rayonnement et puissance en basse fréquence — aco-src-001
- 2. · directivité, facteur et indice de directivité — aco-src-002
- 3. · puissance acoustique d'une source, rendement acoustique — aco-src-003
  - `aco-src-001` qcm n1 [1] : [compréhension, dipôle, court-circuit acoustique, analogie] Cherche d'abord ta propre image. Puis choisis : que fait l'air dans l…
  - `aco-src-002` qcm n1 [2] : [facteur de directivité, coin, source image] Quel gain de niveau de pression obtient-on par rapport au champ libre…
  - `aco-src-003` qcm n1 [3] : [compréhension, rendement acoustique, haut-parleur, ordre de grandeur] Quelle part de l'électricité devient du son ?

### acoustique / materiaux — Matériaux et traitements acoustiques  (fiche : cours-traitements)

- 1. · matériaux poreux : résistivité au passage de l'air, épaisseur et règle du quart d'onde — aco-mat-001, aco-mat-002
- 2. · absorbants résonants : membranes, panneaux perforés — aco-mat-003, aco-mat-004
- 3. · mesure de l'absorption : tube d'impédance, salle réverbérante — aco-mat-005
  - `aco-mat-001` qcm n1 [1] : [compréhension, matériau poreux, quart d'onde, vitesse particulaire] Pourquoi laisse-t-elle passer les graves ?
  - `aco-mat-002` qcm n2 [1] : [résistivité, impédance de surface, matériau poreux] Quelle est la cause principale ?
  - `aco-mat-003` numerique n2 [2] : [absorbant à membrane, résonance, lame d'air] À quelle fréquence ce panneau absorbe-t-il le mieux ? — **masquée**
  - `aco-mat-004` qcm n2 [2] : [panneau perforé, Helmholtz, taux de perforation] Comment varie sa fréquence de résonance ?
  - `aco-mat-005` qcm n2 [3] : [salle réverbérante, ISO 354, coefficient de Sabine] Cette valeur prouve-t-elle une erreur de mesure ?

### acoustique / perception — Perception et pondérations  (fiche : cours-perception)

- 1. · champ auditif : seuil d'audition, seuil de douleur, sensibilité selon la fréquence — aco-perc-001
- 2. · sonie, phones, sones ; une hausse de 10 dB double environ la sonie perçue — aco-perc-002
- 3. · masquage fréquentiel et temporel — aco-perc-003
- 4. · exposition au bruit au travail : niveau d'exposition quotidien, valeurs d'action — aco-perc-004
  - `aco-perc-001` qcm n1 [1] : [seuil d'audition, sensibilité, conduit auditif] Où l'oreille est-elle la plus sensible ?
  - `aco-perc-002` numerique n1 [2] : [sonie, sones, phones] Par quel facteur sa sonie perçue, en sones, est-elle multipliée ?
  - `aco-perc-003` qcm n2 [3] : [masquage fréquentiel, asymétrie, membrane basilaire] Quelle situation donne le plus fort masquage ?
  - `aco-perc-004` qcm n1 [4] : [compréhension, exposition au bruit, dose, règle des 3 dB] Que faut-il faire de la durée d'exposition ?

### acoustique / mesure — Mesures acoustiques  (fiche : cours-mesure)

- 1. · microphones : types, sensibilité, champ libre, pression, diffus — aco-mes-001, aco-mes-002
- 2. · sonomètre : classes, pondérations temporelles et fréquentielles, étalonnage — aco-mes-003
- 3. · intensimétrie : sonde p-p, erreur de phase, indice pression-intensité — aco-mes-004
- 4. · détermination de la puissance acoustique : pression (ISO 3744) et intensité (ISO 9614) — aco-mes-005
  - `aco-mes-001` qcm n1 [1] : [microphone, champ libre, incidence] Quel microphone choisir, et comment l'orienter ?
  - `aco-mes-002` numerique n1 [1] : [sensibilité, microphone, tension] Quel est le niveau de pression acoustique, en dB re 20 µPa ? — **masquée**
  - `aco-mes-003` qcm n2 [2] : [sonomètre, bruit impulsionnel, niveau crête] Quelle grandeur faut-il lire sur le sonomètre ?
  - `aco-mes-004` qcm n1 [3] : [compréhension, intensimétrie, sonde p-p, erreur de phase] Pourquoi ?
  - `aco-mes-005` qcm n1 [4] : [compréhension, puissance acoustique, surface de mesure, méthode] Que faut-il ajouter au niveau moyen ?

### acoustique / fondements — Théorèmes fondamentaux  (fiche : cours-fondements)

- 1. · conservation de l'énergie acoustique : ∂e/∂t + div I = 0 — aco-fond-001
- 2. · fonction de Green en champ libre : e^{−jkr}/4πr, source ponctuelle — aco-fond-002
- 3. · intégrale de Kirchhoff-Helmholtz, intégrale de Rayleigh pour une surface plane bafflée — aco-fond-003
- 4. · réciprocité acoustique (Rayleigh) : échange de la source et du récepteur — aco-fond-004
- 5. · effet Doppler : source mobile, récepteur mobile — aco-fond-005
  - `aco-fond-001` qcm n2 [1] : [conservation de l'énergie, intensité active, flux, intensimétrie] Que donne le flux net de l'intensité active sur la surface ?
  - `aco-fond-002` qcm n1 [2] : [compréhension, monopôle, débit volumique, tendance] Que fait la pression rayonnée ?
  - `aco-fond-003` qcm n2 [3] : [intégrale de Rayleigh, baffle, source image, Kirchhoff-Helmholtz] D'où vient cette différence ?
  - `aco-fond-004` qcm n2 [4] : [réciprocité, mesure indirecte, écoulement] Quelle condition rend cette méthode fausse ?
  - `aco-fond-005` qcm n1 [5] : [compréhension, effet Doppler, ordre de grandeur] De combien la note chute-t-elle entre l'approche et l'éloignement ?

### acoustique / guides — Guides d'ondes et conduits  (fiche : cours-guides)

- 1. · modes d'un conduit rectangulaire ou circulaire, fréquence de coupure — aco-guide-001
- 2. · mode plan, modes évanescents sous la coupure — aco-guide-002
- 3. · vitesse de phase et vitesse de groupe d'un mode guidé — aco-guide-003
- 4. · matrices de transfert, perte en transmission d'une chambre d'expansion — aco-guide-004
  - `aco-guide-001` qcm n1 [1] : [compréhension, fréquence de coupure, conduit, sens physique] Quand un autre mode peut-il se propager ?
  - `aco-guide-002` qcm n2 [2] : [mode évanescent, onde plane, conduit] Que devient ce mode le long du conduit ?
  - `aco-guide-003` qcm n1 [3] : [compréhension, vitesse de groupe, mode guidé, coupure] À quelle vitesse son énergie avance-t-elle ?
  - `aco-guide-004` qcm n1 [4] : [compréhension, silencieux, chambre d'expansion, rapport de sections] Qu'est-ce qui fixe sa perte **maximale** ?

### acoustique / aeroacoustique — Aéroacoustique  (fiche : cours-aeroacoustique)

- 1. · analogie de Lighthill : équation des ondes avec un terme source, tenseur de Lighthill — aco-aero-001
- 2. · lois de puissance : monopôle en U⁴, dipôle en U⁶, quadripôle en U⁸ (Lighthill, Curle) — aco-aero-002
- 3. · surfaces mobiles (Ffowcs Williams-Hawkings) : bruit d'épaisseur, bruit de charge — aco-aero-003
  - `aco-aero-001` qcm n2 [1] : [analogie de Lighthill, tenseur de Lighthill] Quelle affirmation est juste ?
  - `aco-aero-002` qcm n1 [2] : [compréhension, loi en U puissance 6, dipôle, tendance] De combien monte le bruit rayonné ?
  - `aco-aero-003` qcm n3 [3] : [Ffowcs Williams-Hawkings, bruit de charge, bruit d'épaisseur, hélice marine] Quel terme de l'équation de Ffowcs Williams-Hawkings domine ces raies…

## vibrations

### vibrations / sdof — Oscillateur à un degré de liberté  (fiche : cours-sdof)

- 1. · réponse libre : pulsation propre, amortissement réduit, décrément logarithmique — vib-sdof-002, vib-sdof-003, vib-sdof-005, vib-sdof-008, vib-sdof-011, vib-sdof-012
- 2. · réponse forcée harmonique : amplification, phase, bande passante, facteur de qualité — vib-sdof-001, vib-sdof-003, vib-sdof-009, vib-sdof-010, vib-sdof-013
- 3. · amortissement visqueux et structural (hystérétique), facteur de perte — vib-sdof-004
- 4. · transmissibilité en force et en déplacement, isolation au-dessus de √2·f₀ — vib-sdof-006, vib-sdof-007
  - `vib-sdof-001` qcm n2 [2] : [résonance, pic de réponse, amortissement] À quelle pulsation l'amplitude du **déplacement** est-elle maximale ?
  - `vib-sdof-002` numerique n2 [1] : [décrément logarithmique, réponse libre, identification] Calculer l'amortissement réduit $\zeta$, en pourcents. — **masquée**
  - `vib-sdof-003` numerique n2 [1, 2] : [bande passante, temps de décroissance, facteur de qualité] Après un choc, combien de temps faut-il pour que l'amplitude de ce mo… — **masquée**
  - `vib-sdof-004` qcm n3 [3] : [amortissement structural, hystérétique, causalité] Quelle affirmation est juste ?
  - `vib-sdof-005` qcm n1 [1] : [compréhension, flèche statique, fréquence propre, suspension] Laquelle a la fréquence propre la plus basse ?
  - `vib-sdof-006` numerique n2 [4] : [transmissibilité, isolation, suspension] Quelle fraction de la force de balourd est transmise au sol ? Réponse… — **masquée**
  - `vib-sdof-007` qcm n2 [4] : [transmissibilité, amortissement, isolation] Comment évolue la force transmise au sol à la vitesse de service ?
  - `vib-sdof-008` numerique n2 [1] : [identification, masse ajoutée, fréquence propre] Quelle est la masse modale du sous-ensemble ? — **masquée**
  - `vib-sdof-009` code n2 [2] : [phase, FRF, arctan2] Touche la ligne qui contient le bug.
  - `vib-sdof-010` qcm n1 [2] : [phase, résonance, quadrature, identification] Quel est le déphasage du déplacement par rapport à la force ?
  - `vib-sdof-011` qcm n1 [1] : [compréhension, fréquence propre, masse, raideur] Que fait la fréquence propre ?
  - `vib-sdof-012` qcm n1 [1] : [compréhension, amortissement critique, réponse libre] Que se passe-t-il ?
  - `vib-sdof-013` qcm n1 [2] : [compréhension, résonance, amortissement] Qu'est-ce qui limite l'amplitude de la réponse ?

### vibrations / impedance — Impédance et mobilité  (fiche : cours-impedance-mecanique)

- 1. · impédance mécanique, mobilité, accélérance, réceptance — vib-impedance-002
- 2. · régimes raideur / amortissement / masse — vib-impedance-001, vib-impedance-006
- 3. · puissance injectée, mobilité ponctuelle d'une plaque et d'une poutre infinies — vib-impedance-003
- 4. · analogies électriques, couplage de sous-systèmes par les mobilités — vib-impedance-004, vib-impedance-005
  - `vib-impedance-001` numerique n2 [2] : Calculer le module de l'impédance mécanique $|Z|$ à $f = 150\,\mathrm… — **masquée**
  - `vib-impedance-002` qcm n1 [1] : [compréhension, accélérance, réceptance, phase] Et son accélération ?
  - `vib-impedance-003` qcm n1 [3] : [compréhension, mobilité, plaque infinie, puissance injectée] Vue du point d'excitation, à quoi ressemble cette plaque ?
  - `vib-impedance-004` qcm n1 [4] : [analogie électrique, analogie impédance, masse] À quel composant électrique correspond une masse ?
  - `vib-impedance-005` numerique n2 [4] : [couplage, mobilité de source, vitesse libre] Quelle vitesse prend le point de liaison ? — **masquée**
  - `vib-impedance-006` qcm n1 [2] : [compréhension, régime de masse, régime de raideur] Quel élément contrôle surtout la réponse ?

### vibrations / mdof — Systèmes à plusieurs degrés de liberté  (fiche : cours-mdof)

- 1. · matrices de masse et de raideur, problème aux valeurs propres généralisé — vib-mdof-001, vib-mdof-008, vib-mdof-009
- 2. · orthogonalité, masses et raideurs modales, normalisation — vib-mdof-002, vib-mdof-005
- 3. · amortissement de Rayleigh, amortissement modal, hypothèse de Basile — vib-mdof-003, vib-mdof-006
- 4. · superposition modale, troncature, correction statique — vib-mdof-004, vib-mdof-007
  - `vib-mdof-001` numerique n2 [1] : [valeurs propres, 2 DDL, système en chaîne] Quelle est la première fréquence propre ? — **masquée**
  - `vib-mdof-002` qcm n2 [2] : [orthogonalité, modes propres, masse modale] Quelle relation est toujours vraie ?
  - `vib-mdof-003` numerique n2 [3] : [amortissement de Rayleigh, amortissement modal] Quel amortissement réduit obtient-on à $31{,}6\,\mathrm{Hz}$, en pour… — **masquée**
  - `vib-mdof-004` qcm n3 [4] : [troncature modale, correction statique, superposition modale] Que dire du déplacement calculé ?
  - `vib-mdof-005` numerique n2 [2] : [masse modale, normalisation, mode propre] On normalise ce mode à masse modale unitaire. Que vaut sa composante … — **masquée**
  - `vib-mdof-006` qcm n2 [3] : [amortissement proportionnel à la raideur, Rayleigh, modes élevés] Quel amortissement réduit ce modèle donne-t-il à un mode à $200\,\mat…
  - `vib-mdof-007` qcm n2 [4] : [masse modale effective, troncature, excitation par la base] Quel critère faut-il utiliser pour choisir les modes à garder ?
  - `vib-mdof-008` numerique n2 [1] : [quotient de Rayleigh, vecteur d'essai, borne supérieure] Quelle fréquence le quotient de Rayleigh donne-t-il ? — **masquée**
  - `vib-mdof-009` qcm n1 [1] : [compréhension, mode propre, déformée modale] Qu'est-ce qu'un mode propre ?

### vibrations / continus — Milieux continus  (fiche : cours-continus)

- 1. · corde, barre, poutre d'Euler-Bernoulli et de Timoshenko — vib-cont-003, vib-cont-009
- 2. · relations de dispersion, vitesse de phase et de groupe des ondes de flexion — vib-cont-002, vib-cont-010
- 3. · conditions aux limites, fréquences propres de poutres et de plaques simples — vib-cont-001, vib-cont-004, vib-cont-007, vib-cont-008, vib-cont-011, vib-cont-012, vib-cont-013
- 4. · densité modale — vib-cont-005
- 5. · ondes dans les solides : compression, cisaillement, ondes de Rayleigh et de Lamb — vib-cont-006
  - `vib-cont-001` numerique n1 [3] : [poutre bi-appuyée, Euler-Bernoulli, fréquence propre] Quelle est sa première fréquence propre de flexion ? — **masquée**
  - `vib-cont-002` qcm n2 [2] : [ondes de flexion, dispersion, vitesse de groupe] Que vaut la vitesse de groupe ?
  - `vib-cont-003` ordre-grandeur n1 [1] : [barre, ondes longitudinales, mode libre-libre] Ordre de grandeur de la première fréquence propre longitudinale ? — **masquée**
  - `vib-cont-004` qcm n2 [3] : [poutre console, conditions aux limites, rapport de fréquences] Que vaut le rapport $f_2/f_1$ de ses deux premières fréquences de fle…
  - `vib-cont-005` qcm n2 [4] : [densité modale, plaque, flexion] Comment varie la densité modale avec la fréquence ?
  - `vib-cont-006` qcm n2 [5] : [ondes de compression, ondes de cisaillement, ondes de Rayleigh, ondes de Lamb] Quel classement des célérités est juste ?
  - `vib-cont-007` qcm n1 [3] : [poutre bi-appuyée, nœuds, déformée modale] Où sont les nœuds de ce mode, entre les deux appuis ?
  - `vib-cont-008` numerique n2 [3] : [poutre console, encastrée-libre, fréquence propre] Quelle est sa première fréquence propre de flexion ? — **masquée**
  - `vib-cont-009` qcm n2 [1] : [Timoshenko, Euler-Bernoulli, cisaillement, inertie de rotation] Que donne le modèle d'Euler-Bernoulli pour ce mode, par rapport au mo…
  - `vib-cont-010` numerique n2 [2] : [longueur d'onde de flexion, plaque, rigidité de flexion] Quelle est la longueur d'onde de flexion, en mètres ? — **masquée**
  - `vib-cont-011` qcm n3 [3] : [poutre libre-libre, bi-encastrée, modes de corps rigide] Comment se compare la première fréquence propre **élastique** du cas …
  - `vib-cont-012` ordre-grandeur n1 [3] : [plaque appuyée, premier mode, fréquence propre] Quel est l'ordre de grandeur de sa première fréquence propre de flexi… — **masquée**
  - `vib-cont-013` code n2 [3] : [poutre bi-appuyée, pulsation, fréquence] Touche la ligne qui contient le bug.

### vibrations / aleatoire — Vibrations aléatoires  (fiche : cours-aleatoire)

- 1. · densité spectrale de puissance, valeur efficace, bruit blanc à bande limitée — vib-ale-001, vib-ale-002
- 2. · réponse d'un système linéaire : |H|² · DSP — vib-ale-003
- 3. · formule de Miles, facteurs de crête — vib-ale-004, vib-ale-005
- 4. · stationnarité, ergodicité, fenêtrage et moyennage — vib-ale-006
  - `vib-ale-001` numerique n1 [1] : [DSP, valeur efficace, spécification d'essai] Quelle est la valeur efficace de l'accélération ? — **masquée**
  - `vib-ale-002` code n1 [1] : [DSP, intégration, pas en fréquence] Quelle ligne contient l'erreur ?
  - `vib-ale-003` qcm n1 [2] : [fonction de transfert, DSP de sortie] Quelle est la DSP de la réponse ?
  - `vib-ale-004` qcm n1 [3] : [compréhension, Miles, bruit aléatoire, facteur de qualité] Que fait la valeur efficace de sa réponse ?
  - `vib-ale-005` qcm n1 [3] : [compréhension, loi gaussienne, 3 sigma, ordre de grandeur] Son niveau dépasse-t-il 3 fois sa valeur efficace ?
  - `vib-ale-006` qcm n2 [4] : [stationnarité, DSP moyenne, essai routier] Que vaut cette DSP comme spécification ?

### vibrations / isolation — Isolation et contrôle des vibrations  (fiche : cours-isolation)

- 1. · suspension simple et double étage, plots élastomères — vib-iso-001, vib-iso-002, vib-iso-007
- 2. · absorbeur dynamique accordé (Den Hartog), réglage optimal — vib-iso-003, vib-iso-004
- 3. · traitements amortissants : couche libre, couche contrainte — vib-iso-005
- 4. · effet des masses de fondation non infinies — vib-iso-006
  - `vib-iso-001` qcm n1 [1] : [double étage, transmissibilité, pente] De combien la transmissibilité décroît-elle par octave ?
  - `vib-iso-002` numerique n2 [1] : [plot élastomère, raideur dynamique, flèche statique] Quelle est la fréquence propre verticale réelle de la suspension ? — **masquée**
  - `vib-iso-003` numerique n2 [2] : [absorbeur dynamique, Den Hartog, amortissement optimal] Quel amortissement réduit faut-il donner à l'absorbeur, en pourcentag… — **masquée**
  - `vib-iso-004` qcm n1 [2] : [absorbeur dynamique, antirésonance, deux pics] Que devient la réponse de la structure autour de $f_0$ ?
  - `vib-iso-005` qcm n2 [3] : [couche contrainte, cisaillement, traitement amortissant] Pourquoi la couche contrainte est-elle efficace malgré sa faible épai…
  - `vib-iso-006` qcm n3 [4] : [fondation souple, mobilité, efficacité d'isolation] Que dire du calcul ?
  - `vib-iso-007` qcm n1 [1] : [compréhension, suspension, fréquence propre, isolation] Comment choisir la fréquence propre de la pompe sur ses plots ?

### vibrations / experimental — Mesure et identification  (fiche : cours-experimental)

- 1. · fonctions de réponse en fréquence, estimateurs H1 et H2, cohérence — vib-exp-001, vib-exp-002
- 2. · excitation au marteau et au pot, fenêtres, résolution — vib-exp-003, vib-exp-004
- 3. · analyse modale expérimentale : identification, MAC — vib-exp-005, vib-exp-007
- 4. · capteurs : accéléromètres, chaîne de mesure, effets de masse ajoutée — vib-exp-006
  - `vib-exp-001` qcm n2 [1] : [estimateur H1, estimateur H2, bruit d'entrée] Quel estimateur de FRF faut-il préférer à la résonance ?
  - `vib-exp-002` numerique n2 [1] : [cohérence, rapport signal sur bruit] Quel est le rapport signal sur bruit de la sortie à cette fréquence, … — **masquée**
  - `vib-exp-003` ordre-grandeur n1 [2] : [marteau de choc, durée d'impact, bande utile] Ordre de grandeur de la fréquence maximale correctement excitée ? — **masquée**
  - `vib-exp-004` qcm n2 [2] : [fenêtre exponentielle, amortissement apparent, marteau] Que dire de l'amortissement identifié ?
  - `vib-exp-005` numerique n2 [3] : [MAC, corrélation calcul-essai, déformée] Quelle est la valeur du MAC entre ces deux vecteurs ? — **masquée**
  - `vib-exp-006` qcm n1 [4] : [compréhension, masse ajoutée, accéléromètre, ordre de grandeur] De combien la fréquence mesurée baisse-t-elle ?
  - `vib-exp-007` qcm n2 [3] : [diagramme de Nyquist, mobilité, cercle modal, identification] Quelle forme a la courbe, et où se trouve $f_0$ ?

### vibrations / rotors — Dynamique des machines tournantes  (fiche : cours-rotors)

- 1. · balourd, force tournante, équilibrage statique et dynamique — vib-rot-001, vib-rot-002
- 2. · vitesse critique, rotor de Jeffcott — vib-rot-003
- 3. · effets gyroscopiques, diagramme de Campbell — vib-rot-004
- 4. · raies caractéristiques : 1×, 2×, engrènement, roulements — vib-rot-005
  - `vib-rot-001` numerique n1 [1] : [balourd, force tournante, vitesse de rotation] Quelle force tournante ce balourd exerce-t-il sur les paliers ? — **masquée**
  - `vib-rot-002` qcm n1 [1] : [équilibrage dynamique, balourd de couple, plans de correction] Que conclure ?
  - `vib-rot-003` qcm n1 [2] : [compréhension, vitesse critique, balourd, autocentrage] Que fait sa vibration ?
  - `vib-rot-004` qcm n2 [3] : [effet gyroscopique, Campbell, précession directe et rétrograde] Quel phénomène cause cette séparation ?
  - `vib-rot-005` qcm n1 [4] : [compréhension, engrènement, raie, dents] Que fait la raie d'engrènement ?

### vibrations / chocs — Chocs et transitoires  (fiche : cours-chocs)

- 1. · réponse d'un oscillateur à une impulsion, réponse indicielle — vib-choc-001
- 2. · spectre de réponse au choc (SRS) — vib-choc-002
- 3. · durée d'impulsion et contenu fréquentiel — vib-choc-003
  - `vib-choc-001` qcm n1 [1] : [compréhension, choc, impulsion, réponse libre] Qu'est-ce qui fixe la vitesse de la masse juste après le choc ?
  - `vib-choc-002` qcm n2 [2] : [SRS, spectre de réponse au choc, haute fréquence] Vers quoi tend le SRS pour des fréquences propres très supérieures à …
  - `vib-choc-003` qcm n1 [3] : [compréhension, choc demi-sinus, spectre, tendance] Que devient la plage de fréquences excitée ?

### vibrations / fondements — Principes de la dynamique  (fiche : cours-dynamique)

- 1. · équations de Lagrange, principe de Hamilton — vib-fond-001
- 2. · réciprocité de Maxwell-Betti : symétrie des fonctions de transfert, H_ij = H_ji — vib-fond-002
- 3. · intégrale de Duhamel : réponse par convolution avec la réponse impulsionnelle — vib-fond-003, vib-fond-005
- 4. · FRF comme somme modale : résidus, antirésonances — vib-fond-004
  - `vib-fond-001` qcm n1 [1] : [compréhension, masse équivalente, roulement sans glissement, énergie] Dans quel cas oscille-t-il le plus lentement ?
  - `vib-fond-002` qcm n2 [2] : [Maxwell-Betti, réciprocité, gyroscopique] Quand obtient-on la même FRF ?
  - `vib-fond-003` numerique n2 [3] : [Duhamel, impulsion rectangulaire, spectre de choc] Quel est le déplacement maximal, en mm ? — **masquée**
  - `vib-fond-004` qcm n2 [4] : [somme modale, résidus, antirésonance, point direct] Que trouve-t-on entre deux résonances successives ?
  - `vib-fond-005` code n1 [3] : [Duhamel, convolution discrète, pas de temps] Quelle ligne contient l'erreur ?

## maths

### maths / complexes — Nombres complexes et notation harmonique  (fiche : cours-complexes)

- 1. · forme algébrique et exponentielle, module, argument — mat-cplx-001
- 2. · notation complexe d'un signal harmonique, convention e^{jωt} — mat-cplx-002, mat-cplx-005
- 3. · dérivation et intégration en notation complexe — mat-cplx-003
- 4. · moyenne d'un produit de grandeurs harmoniques : ½ Re(a b*) — mat-cplx-004
  - `mat-cplx-001` numerique n1 [1] : [argument, quadrant, atan2] Quel est son argument, en degrés, entre $-180{}^\circ$ et $180{}^\cir…
  - `mat-cplx-002` qcm n1 [2] : [notation complexe, convention, phase] Quel est le signal temporel $x(t)$ ?
  - `mat-cplx-003` qcm n2 [3] : [dérivation, convention des physiciens] Par quoi faut-il multiplier $P$ pour obtenir l'amplitude complexe de …
  - `mat-cplx-004` numerique n1 [4] : [valeur efficace, notation complexe, somme de sinusoïdes] Quelle est sa valeur efficace ? — **masquée**
  - `mat-cplx-005` numerique n1 [2] : [battements, somme de sinusoïdes, enveloppe] Quelle est la période des battements que l'on entend, en secondes ?

### maths / edo — Équations différentielles linéaires  (fiche : cours-edo-analyse)

- 1. · équations du premier et du second ordre à coefficients constants — mat-edo-002, mat-edo-006
- 2. · équation caractéristique, régimes apériodique, critique, pseudo-périodique — mat-edo-001, mat-edo-007
- 3. · solution particulière en régime sinusoïdal, régime transitoire — mat-edo-003, mat-edo-005, mat-edo-006
- 4. · systèmes différentiels linéaires — mat-edo-004, mat-edo-008
  - `mat-edo-001` qcm n1 [2] : [équation caractéristique, régime critique] Quel est le régime de la solution ?
  - `mat-edo-002` numerique n1 [1] : [premier ordre, constante de temps, décroissance exponentielle] Au bout de combien de temps $x$ vaut-il 1 % de $x_0$ ? — **masquée**
  - `mat-edo-003` qcm n1 [3] : [régime transitoire, solution particulière, régime permanent] Que contient sa réponse pendant les premières oscillations ?
  - `mat-edo-004` qcm n2 [4] : [système différentiel, valeurs propres, stabilité] Quel est le comportement des solutions ?
  - `mat-edo-005` numerique n1 [3] : [premier ordre, régime sinusoïdal, déphasage, filtre passe-bas] De combien de degrés la sortie est-elle en retard sur l'entrée ? — **masquée**
  - `mat-edo-006` qcm n2 [1, 3] : [résonance, solution particulière, terme séculaire, sans amortissement] Comment se comporte la solution particulière ?
  - `mat-edo-007` numerique n1 [2] : [pseudo-périodique, décrément logarithmique, amortissement] Que vaut le rapport entre deux maxima successifs, $x_n/x_{n+1}$ ? — **masquée**
  - `mat-edo-008` code n2 [4] : [solve_ivp, système du premier ordre, vecteur d'état] Quelle ligne contient l'erreur ?

### maths / analyse — Analyse pour le physicien

- 1. · développements limités usuels, approximations au premier ordre — mat-ana-001
- 2. · ordres de grandeur, analyse dimensionnelle — mat-ana-002
- 3. · intégrales usuelles, valeur moyenne, valeur efficace — mat-ana-003
- 4. · logarithmes et décibels — mat-ana-001, mat-ana-004
  - `mat-ana-001` numerique n1 [1, 4] : [développement limité, décibels, petite erreur] Quelle erreur cela fait-il sur le niveau en dB ? — **masquée**
  - `mat-ana-002` ordre-grandeur n2 [2] : [analyse dimensionnelle, bulle, Minnaert] Ordre de grandeur de la fréquence de résonance ? — **masquée**
  - `mat-ana-003` numerique n1 [3] : [valeur moyenne, sinus redressé, intégrale] Quelle est sa valeur moyenne ? — **masquée**
  - `mat-ana-004` numerique n1 [4] : [logarithmes, calcul mental, décibels] Quel est ce gain ?

### maths / fourier — Séries et transformée de Fourier  (fiche : cours-fourier)

- 1. · série de Fourier d'un signal périodique, spectre de raies — mat-four-001
- 2. · transformée de Fourier, propriétés, Parseval — mat-four-002
- 3. · échantillonnage, critère de Shannon, repliement — mat-four-003
- 4. · résolution fréquentielle et durée d'observation — mat-four-004, mat-four-005, mat-four-006
  - `mat-four-001` qcm n1 [1] : [série de Fourier, signal carré, harmoniques] Quel est le rapport entre l'amplitude de la raie à $300\,\mathrm{Hz}$…
  - `mat-four-002` qcm n2 [2] : [transformée de Fourier, retard, phase linéaire] Comment le spectre de $y$ se déduit-il de celui de $x$ ?
  - `mat-four-003` numerique n1 [3] : [repliement, Shannon, échantillonnage] À quelle fréquence apparaît-il dans le spectre (entre 0 et $f_s/2$) ?
  - `mat-four-004` numerique n1 [4] : [résolution fréquentielle, durée d'observation] Combien de points faut-il par bloc ? — **masquée**
  - `mat-four-005` code n1 [4] : [axe des fréquences, rfftfreq, numpy] Quelle ligne contient l'erreur ?
  - `mat-four-006` qcm n2 [4] : [fuite spectrale, fenêtre rectangulaire, Hann, erreur de crête] Que montre le module du spectre ?

### maths / edp — Équation des ondes  (fiche : cours-algebre-edp)

- 1. · équation de d'Alembert, solutions progressives — mat-edp-001
- 2. · séparation de variables, ondes stationnaires, modes — mat-edp-002
- 3. · équation de Helmholtz — mat-edp-003
- 4. · conditions aux limites usuelles — mat-edp-004
  - `mat-edp-001` qcm n1 [1] : [d'Alembert, onde progressive, sens de propagation] Comment évolue le profil $f$ au cours du temps ?
  - `mat-edp-002` numerique n1 [2] : [corde vibrante, séparation de variables, modes] Quelle est la célérité des ondes transverses sur la corde ? — **masquée**
  - `mat-edp-003` qcm n1 [3] : [équation de Helmholtz, régime harmonique] Quelle équation vérifie l'amplitude complexe $\hat p$ ?
  - `mat-edp-004` qcm n1 [4] : [conditions aux limites, Neumann, paroi rigide] Quelle condition impose-t-on sur cette paroi ?

### maths / algebre-lineaire — Algèbre linéaire

- 1. · valeurs et vecteurs propres, diagonalisation — mat-alg-001
- 2. · matrices symétriques, base orthonormée de vecteurs propres — mat-alg-002
- 3. · problème aux valeurs propres généralisé K x = ω² M x — mat-alg-003
- 4. · produit scalaire, projection, moindres carrés — mat-alg-004, mat-alg-005
  - `mat-alg-001` numerique n1 [1] : [valeurs propres, matrice 2x2, polynôme caractéristique] Quelle est sa plus grande valeur propre ?
  - `mat-alg-002` qcm n1 [2] : [matrice symétrique, théorème spectral, orthogonalité] Que garantit le théorème spectral ?
  - `mat-alg-003` qcm n2 [3] : [problème généralisé, eigh, symétrie] Pourquoi préférer le premier ?
  - `mat-alg-004` numerique n1 [4] : [moindres carrés, régression par l'origine] Que vaut $a$ ? — **masquée**
  - `mat-alg-005` code n1 [4] : [lstsq, droite de régression] Qu'affiche ce code ? — **masquée**

### maths / probabilites — Probabilités et statistiques  (fiche : cours-probabilites)

- 1. · moyenne, variance, écart-type, loi normale — mat-proba-002, mat-proba-005
- 2. · incertitudes de mesure, propagation des incertitudes — mat-proba-003, mat-proba-006
- 3. · moyennage et réduction du bruit en racine de N — mat-proba-001, mat-proba-007
- 4. · corrélation — mat-proba-004, mat-proba-008
  - `mat-proba-001` numerique n2 [3] : [moyennage synchrone, rapport signal sur bruit, racine de N] Combien d'essais faut-il pour gagner $20\,\mathrm{dB}$ de rapport sig…
  - `mat-proba-002` numerique n1 [1] : [variance, somme de variables indépendantes, écart-type] Quel est l'écart-type de leur somme ?
  - `mat-proba-003` numerique n2 [2] : [propagation des incertitudes, intensité, incertitude relative] Quelle est l'incertitude relative sur $I$ ? — **masquée**
  - `mat-proba-004` code n2 [4] : [intercorrélation, estimation de retard] Qu'affiche ce code ? — **masquée**
  - `mat-proba-005` qcm n1 [1] : [loi normale, trois sigma, valeurs aberrantes] Quelle part des échantillons sort de l'intervalle $\pm 3\sigma$ ?
  - `mat-proba-006` numerique n2 [2] : [propagation des incertitudes, niveau de pression, décibel] Quelle est l'incertitude-type sur $L_p$, en décibels ? — **masquée**
  - `mat-proba-007` ordre-grandeur n2 [3] : [densité spectrale, Welch, erreur aléatoire, durée d'acquisition] Quelle durée d'enregistrement faut-il, en secondes ? — **masquée**
  - `mat-proba-008` qcm n2 [4] : [coefficient de corrélation, bruit additif, rapport signal sur bruit] Que vaut le coefficient de corrélation entre $x$ et $y$ ?

### maths / analyse-vectorielle — Analyse vectorielle  (fiche : cours-analyse-vectorielle)

- 1. · gradient, divergence, rotationnel, laplacien en coordonnées cartésiennes, cylindriques, sphériques — mat-av-001
- 2. · théorème de Green-Ostrogradski (flux-divergence) — mat-av-002
- 3. · théorème de Stokes, champs irrotationnels et potentiel des vitesses — mat-av-003
- 4. · identités : rot grad = 0, div rot = 0, rot rot = grad div − Δ — mat-av-004
  - `mat-av-001` qcm n2 [1] : [laplacien sphérique, onde sphérique, d'Alembert] Pourquoi cette forme est-elle une solution exacte de l'équation des o…
  - `mat-av-002` ordre-grandeur n1 [2] : [Green-Ostrogradski, flux, débit volumique, monopole] Quel est l'ordre de grandeur de l'amplitude du débit volumique de la … — **masquée**
  - `mat-av-003` numerique n1 [3] : [théorème de Stokes, circulation, rotationnel, tourbillon] Quelle est la circulation de la vitesse sur ce cercle, en $\mathrm{m^… — **masquée**
  - `mat-av-004` qcm n2 [4] : [rot grad, potentiel des vitesses, équation d'Euler linéarisée, vorticité] Pourquoi peut-on écrire la vitesse acoustique sous la forme $\mathbf{…

### maths / systemes-lineaires — Systèmes linéaires et transformées  (fiche : cours-systemes-lineaires)

- 1. · distribution de Dirac, réponse impulsionnelle — mat-sl-001
- 2. · produit de convolution, théorème de convolution — mat-sl-002
- 3. · transformée de Laplace : fonction de transfert, pôles, stabilité — mat-sl-003
- 4. · autocorrélation, intercorrélation, théorème de Wiener-Khintchine — mat-sl-004, mat-sl-005
  - `mat-sl-001` qcm n1 [1] : [Dirac, dimension, réponse impulsionnelle] Quelle est l'unité de $\delta(t)$ ?
  - `mat-sl-002` numerique n2 [2] : [convolution, FFT, convolution circulaire, zéro-padding] Quelle longueur minimale de FFT évite le repliement circulaire ? — **masquée**
  - `mat-sl-003` numerique n2 [3] : [Laplace, pôles, amortissement réduit] Quel est l'amortissement réduit $\zeta$ du mode ? — **masquée**
  - `mat-sl-004` qcm n3 [4] : [Wiener-Khintchine, autocorrélation, bruit à bande limitée] Quelle est la forme de son autocorrélation $R_{xx}(\tau)$ ?
  - `mat-sl-005` ordre-grandeur n2 [4] : [intercorrélation, retard, localisation de fuite] À quelle distance de A se trouve la fuite ? — **masquée**

### maths / fonctions-speciales — Fonctions spéciales  (fiche : cours-fonctions-speciales)

- 1. · fonctions de Bessel J₀, J₁ : zéros, modes d'une membrane circulaire — mat-fs-001, mat-fs-004
- 2. · fonctions de Hankel : onde cylindrique sortante, comportement asymptotique en 1/√r — mat-fs-002, mat-fs-005
- 3. · directivité du piston : 2J₁(x)/x — mat-fs-003, mat-fs-006, mat-fs-007
  - `mat-fs-001` numerique n1 [1] : [Bessel, zéro de J0, membrane circulaire] Quelle est la fréquence de son premier mode, en hertz ? — **masquée**
  - `mat-fs-002` qcm n2 [2] : [Hankel, onde cylindrique, convention temporelle, champ lointain] Quelle fonction décrit la pression rayonnée, et comment décroît son a…
  - `mat-fs-003` numerique n2 [3] : [piston bafflé, directivité, zéro de J1, lobe principal] À quel angle par rapport à l'axe se trouve le premier zéro de directi… — **masquée**
  - `mat-fs-004` numerique n2 [1] : [Bessel, membrane circulaire, mode (1, 1)] Que vaut le rapport $f_{11}/f_{01}$ ? — **masquée**
  - `mat-fs-005` qcm n2 [2] : [Hankel, source linéique, champ proche, singularité logarithmique] Comment varie l'amplitude de la pression avec $r$ dans cette zone ?
  - `mat-fs-006` numerique n2 [3] : [piston bafflé, directivité, angle à −3 dB, ouverture] À quel angle par rapport à l'axe le niveau baisse-t-il de 3 dB, en de… — **masquée**
  - `mat-fs-007` qcm n3 [3] : [piston bafflé, basse fréquence, lobes secondaires, zéro de J1] Combien de zéros présente le diagramme de directivité ?

## vibroacoustique

### vibroacoustique / rayonnement-plaques — Rayonnement des structures  (fiche : cours-rayonnement)

- 1. · nombre d'onde de flexion, fréquence critique (coïncidence) — vac-coincidence-001
- 2. · facteur de rayonnement : sous et au-dessus de la fréquence critique, effets de bord et de coin — vac-ray-001
- 3. · court-circuit acoustique, modes de bord et de coin — vac-ray-002
- 4. · puissance rayonnée par une plaque excitée ponctuellement — vac-ray-003
- 5. · réciprocité vibroacoustique (Lyamshev) : mesure indirecte du rayonnement — vac-ray-004
  - `vac-coincidence-001` qcm n1 [1] : [compréhension, fréquence critique, ondes de flexion, tendance] Que devient sa fréquence critique ?
  - `vac-ray-001` qcm n1 [2] : [facteur de rayonnement, fréquence critique] Où $\sigma$ dépasse-t-il nettement 1 ?
  - `vac-ray-002` qcm n2 [3] : [court-circuit acoustique, modes de coin, modes de bord] Par où la plaque rayonne-t-elle surtout ?
  - `vac-ray-003` qcm n1 [4] : [compréhension, excitation ponctuelle, plaque, masse surfacique] Quelle propriété de la tôle règle ce rayonnement ?
  - `vac-ray-004` qcm n2 [5] : [réciprocité, Lyamshev, mesure indirecte, fonction de transfert] Quelle mesure donne la même fonction de transfert $p_A/F_B$ ?

### vibroacoustique / transmission — Transmission sonore  (fiche : cours-transmission)

- 1. · loi de masse, incidence normale et champ diffus — vac-tl-001
- 2. · creux de coïncidence, rôle de l'amortissement — vac-tl-002
- 3. · paroi double : fréquence masse-air-masse, ponts phoniques — vac-tl-003
- 4. · indice d'affaiblissement, isolement, transmissions latérales — vac-tl-004
  - `vac-tl-001` qcm n1 [1] : [compréhension, loi de masse, indice d'affaiblissement, tendance] Que fait l'indice d'affaiblissement $R$ ?
  - `vac-tl-002` qcm n2 [2] : [coïncidence, amortissement, revêtement amortissant] Dans quelle zone l'indice d'affaiblissement s'améliore-t-il ?
  - `vac-tl-003` qcm n1 [3] : [compréhension, paroi double, masse-air-masse, tendance] Que fais-tu ?
  - `vac-tl-004` numerique n2 [4] : [indice composite, ouverture, fuite] Quel est l'indice d'affaiblissement de l'ensemble ?

### vibroacoustique / sea — Analyse statistique de l'énergie  (fiche : cours-sea)

- 1. · hypothèses de la SEA, sous-systèmes, énergie modale — vac-sea-001
- 2. · facteurs de perte interne et de couplage, réciprocité — vac-sea-002
- 3. · densités modales de plaques, poutres et cavités — vac-sea-003, vac-sea-004
- 4. · bilan de puissance, limites basse fréquence — vac-sea-001, vac-sea-005
  - `vac-sea-001` qcm n1 [1, 4] : [hypothèses SEA, recouvrement modal, basse fréquence] Que penser de cette prédiction ?
  - `vac-sea-002` qcm n1 [2] : [compréhension, SEA, facteur de couplage, réciprocité] Dans quel sens le facteur de couplage est-il le plus grand ?
  - `vac-sea-003` qcm n1 [3] : [compréhension, densité modale, plaque, tendance] Que devient le nombre de modes par hertz ?
  - `vac-sea-004` ordre-grandeur n1 [3] : [densité modale, cavité, croissance en f²] Quelle est sa densité modale acoustique à $500\,\mathrm{Hz}$ ? — **masquée**
  - `vac-sea-005` numerique n2 [4] : [bilan de puissance, deux sous-systèmes, rapport d'énergie] Quel est le rapport $E_2/E_1$, en dB ? — **masquée**

### vibroacoustique / fluide-lourd — Couplage avec un fluide lourd

- 1. · masse ajoutée, chargement fluide d'une plaque dans l'eau — vac-fl-001
- 2. · baisse des fréquences propres en immersion — vac-fl-001
- 3. · rayonnement dans l'eau : fréquence critique haute, efficacité faible en basse fréquence — vac-fl-002
- 4. · impédance de rayonnement d'une structure immergée — vac-fl-003
  - `vac-fl-001` qcm n1 [1, 2] : [compréhension, masse ajoutée, immersion, ordre de grandeur] Quelle épaisseur d'eau la tôle entraîne-t-elle avec elle ?
  - `vac-fl-002` qcm n1 [3] : [compréhension, fréquence critique, eau, ordre de grandeur] Où se retrouve sa fréquence critique ?
  - `vac-fl-003` qcm n2 [4] : [impédance de rayonnement, masse ajoutée, résistance de rayonnement] Comment est son impédance de rayonnement ?

### vibroacoustique / coques — Coques cylindriques  (fiche : cours-coques)

- 1. · fréquence d'anneau, modes circonférentiels et axiaux — vac-coq-001, vac-coq-002
- 2. · effet de la courbure sur la raideur et le rayonnement — vac-coq-002, vac-coq-003
- 3. · coques raidies, modes de panneau — vac-coq-004
- 4. · coques immergées : couplage avec le fluide — vac-coq-005
  - `vac-coq-001` qcm n1 [1] : [compréhension, fréquence d'anneau, cylindre, sens physique] Que se passe-t-il à cette fréquence ?
  - `vac-coq-002` qcm n2 [1, 2] : [modes circonférentiels, courbure, raideur membranaire] Pourquoi ?
  - `vac-coq-003` qcm n2 [2] : [fréquence d'anneau, isolation, creux de transmission] À quelle fréquence se trouve ce second creux ?
  - `vac-coq-004` qcm n1 [3] : [compréhension, coque raidie, modes de panneau, tendance] Que devient cette fréquence ?
  - `vac-coq-005` qcm n2 [4] : [coque immergée, masse ajoutée, ordre circonférentiel] Quels modes voient leur fréquence baisser le plus ?

### vibroacoustique / numerique — Méthodes numériques  (fiche : cours-simulation)

- 1. · éléments finis : critère de maillage (éléments par longueur d'onde), erreur de dispersion — vac-num-001
- 2. · éléments de frontière, problème de l'unicité (fréquences irrégulières) — vac-num-002
- 3. · conditions de non-réflexion, PML, éléments infinis — vac-num-003
- 4. · couplage fluide-structure en formulation déplacement-pression — vac-num-004
- 5. · maillage vibratoire : éléments par longueur d'onde de flexion, pas seulement acoustique — vac-num-005
- 6. · vérification et validation : convergence en maillage, cas analytique, bilan d'énergie — vac-num-006
- 7. · calcul harmonique : pas en fréquence et amortissement, résonances manquées — vac-num-007
- 8. · calcul temporel : pas de temps, condition CFL, durée et résolution fréquentielle — vac-num-008
  - `vac-num-001` qcm n1 [1] : [compréhension, maillage, longueur d'onde, coût de calcul] Que devient le nombre d'éléments ?
  - `vac-num-002` qcm n3 [2] : [éléments de frontière, fréquences irrégulières, Burton-Miller] Où se trouvent ces fréquences ?
  - `vac-num-003` qcm n2 [3] : [PML, couche absorbante, réflexions parasites] Quelle est la cause la plus probable ?
  - `vac-num-004` qcm n2 [4] : [couplage fluide-structure, eau, formulation déplacement-pression] Pourquoi cette méthode découplée est-elle fausse dans l'eau ?
  - `vac-num-005` qcm n1 [5] : [compréhension, maillage, longueur d'onde de flexion, méthode] Que calcules-tu d'abord pour choisir la taille des éléments ?
  - `vac-num-006` qcm n1 [6] : [vérification, validation, convergence] Quelle action relève de la **vérification** ?
  - `vac-num-007` numerique n2 [7] : [calcul harmonique, pas en fréquence, résonance manquée] Quelle est la largeur de bande à −3 dB de ce mode ?
  - `vac-num-008` qcm n1 [8] : [compréhension, CFL, calcul explicite, pas de temps] Que devient le pas de temps stable ?

### vibroacoustique / couche-limite — Excitation par écoulement turbulent  (fiche : cours-couche-limite)

- 1. · pression pariétale sous couche limite turbulente : niveau, vitesse de convection — vac-cl-001
- 2. · modèle de Corcos : longueurs de corrélation longitudinale et transversale — vac-cl-001, vac-cl-002
- 3. · pic convectif et domaine sous-convectif, filtrage en nombre d'onde par la structure — vac-cl-002
- 4. · bruit d'écoulement sur un hydrophone : effet de la taille du capteur, moyennage spatial — vac-cl-003
  - `vac-cl-001` qcm n1 [1, 2] : [compréhension, Corcos, longueur de corrélation, tendance] Que devient la taille des tourbillons concernés ?
  - `vac-cl-002` qcm n3 [2, 3] : [pic convectif, domaine sous-convectif, filtrage en nombre d'onde, Corcos] Quelle est la cause la plus probable de cet écart ?
  - `vac-cl-003` qcm n1 [4] : [compréhension, hydrophone, moyennage spatial, bruit d'écoulement] Pourquoi ?

## mecanique

### mecanique / rdm — Résistance des matériaux  (fiche : cours-rdm)

- 1. · contrainte, déformation, loi de Hooke, module d'Young, coefficient de Poisson — mec-rdm-001, mec-rdm-008
- 2. · traction, flexion simple : moment, contrainte de flexion σ = M y / I, module de flexion — mec-rdm-002, mec-rdm-009, mec-rdm-019
- 3. · moments quadratiques usuels, théorème de Huygens — mec-rdm-003, mec-rdm-010, mec-rdm-011
- 4. · flèches usuelles de poutres (console, bi-appuyée) — mec-rdm-004, mec-rdm-012, mec-rdm-013
- 5. · critères de résistance : von Mises, limite élastique, coefficient de sécurité — mec-rdm-005, mec-rdm-014, mec-rdm-015
- 6. · concentrations de contraintes et fatigue : courbe de Wöhler, limite d'endurance — mec-rdm-006, mec-rdm-016, mec-rdm-017
- 7. · tenseur des contraintes, contraintes principales, cercle de Mohr — mec-rdm-007, mec-rdm-018
  - `mec-rdm-001` numerique n1 [1] : [traction, loi de Hooke, allongement] De combien s'allonge-t-elle ? — **masquée**
  - `mec-rdm-002` numerique n1 [2] : [flexion, contrainte de flexion, console] Quelle est la contrainte maximale de flexion à l'encastrement ? — **masquée**
  - `mec-rdm-003` qcm n1 [3] : [moment quadratique, raideur en flexion, hauteur de section] Comment varie la raideur en flexion $EI$ ?
  - `mec-rdm-004` numerique n1 [4] : [flèche, console, rigidité] Quelle est la flèche en bout ? — **masquée**
  - `mec-rdm-005` numerique n2 [5] : [von Mises, contrainte équivalente, coefficient de sécurité] Quelle est la contrainte équivalente de von Mises ? — **masquée**
  - `mec-rdm-006` qcm n2 [6] : [concentration de contrainte, fatigue, trou] Quelle contrainte maximale règne au bord du trou ?
  - `mec-rdm-007` numerique n1 [7] : [cercle de Mohr, contraintes principales, état plan] Quelle est la plus grande contrainte principale $\sigma_1$, en MPa ? — **masquée**
  - `mec-rdm-008` qcm n2 [1] : [coefficient de Poisson, variation de volume, traction] Que devient son volume ?
  - `mec-rdm-009` qcm n1 [2] : [flexion, axe neutre, traction et compression] Comment se répartit la contrainte normale dans la section du milieu ?
  - `mec-rdm-010` qcm n1 [3] : [profilé en I, moment quadratique, Huygens] Pourquoi le profilé en I est-il beaucoup plus raide en flexion ?
  - `mec-rdm-011` qcm n2 [3] : [moment quadratique, planche, orientation de la section] Sur chant, combien de fois est-elle plus raide en flexion ?
  - `mec-rdm-012` qcm n1 [4] : [flèche, console, poutre bi-appuyée, conditions aux limites] Combien de fois la flèche de la console dépasse-t-elle celle de la po… — **masquée**
  - `mec-rdm-013` numerique n1 [4] : [flèche, poutre bi-appuyée, plat en acier] Quelle est la flèche au milieu ? — **masquée**
  - `mec-rdm-014` qcm n2 [5] : [von Mises, cisaillement pur, limite élastique] Selon von Mises, à quelle contrainte de cisaillement commence-t-il à … — **masquée**
  - `mec-rdm-015` qcm n1 [5] : [critère de résistance, matériau fragile, fonte] Quel critère utiliser pour vérifier sa résistance ?
  - `mec-rdm-016` qcm n2 [6] : [fatigue, congé de raccordement, concentration de contrainte] Quelle modification améliore le plus sa tenue en fatigue ?
  - `mec-rdm-017` qcm n1 [6] : [courbe de Wöhler, limite d'endurance, aluminium] Que signifie cela pour la conception d'une pièce en aluminium ?
  - `mec-rdm-018` qcm n2 [7] : [cercle de Mohr, cisaillement maximal, traction simple] Quel est le cisaillement maximal dans le matériau, et sur quelles fac…
  - `mec-rdm-019` ordre-grandeur n1 [2] : [flexion, console, module de flexion, section carrée] Quel est l'ordre de grandeur de la contrainte maximale de flexion, en… — **masquée**

### mecanique / elements-finis — Méthode des éléments finis  (fiche : cours-ef-dynamique, cours-ef-elements, cours-ef-gauss, cours-ef-methode, cours-elements-finis)

- 1. · formulation faible, principe des travaux virtuels — mec-ef-001
- 2. · fonctions de forme, éléments linéaires et quadratiques, intégration de Gauss — mec-ef-002, mec-ef-010
- 3. · assemblage, conditions aux limites, mouvements de corps rigide — mec-ef-003
- 4. · matrice de masse cohérente et concentrée — mec-ef-004
- 5. · convergence en maillage, verrouillage (cisaillement, incompressibilité) — mec-ef-005, mec-ef-006
- 6. · qualité de maillage : distorsion, rapport d'aspect, raffinement local — mec-ef-006, mec-ef-009
- 7. · élément isoparamétrique, jacobien, intégration réduite et modes parasites (hourglass), contraintes aux points de Gauss — mec-ef-007, mec-ef-008, mec-ef-009, mec-ef-010
- 8. · poutres, plaques et coques : Euler-Bernoulli, Timoshenko, Kirchhoff, Mindlin ; choix d'un élément — mec-ef-011
- 9. · dynamique : analyse modale, superposition modale, amortissement de Rayleigh, schémas implicite et explicite — mec-ef-012, mec-ef-013
  - `mec-ef-001` qcm n2 [1] : [formulation faible, conditions aux limites, Neumann] Comment cette condition entre-t-elle dans la formulation ?
  - `mec-ef-002` numerique n1 [2] : [intégration de Gauss, quadrature] Combien de points de Gauss faut-il au minimum ?
  - `mec-ef-003` qcm n1 [3] : [modes de corps rigide, structure libre, analyse modale] Combien de modes à fréquence nulle (ou quasi nulle) doit-on trouver ?
  - `mec-ef-004` code n2 [4] : [masse cohérente, masse concentrée, barre] Qu'affiche ce code ? — **masquée**
  - `mec-ef-005` qcm n2 [5] : [verrouillage en cisaillement, éléments linéaires, flexion] Que donne le modèle pour la flèche ?
  - `mec-ef-006` qcm n1 [6, 5] : [convergence, raffinement local, singularité] Que conclure ?
  - `mec-ef-007` qcm n1 [7] : [post-traitement, contraintes, points de Gauss, barre] Où l'effort normal calculé est-il exact ?
  - `mec-ef-008` qcm n2 [7] : [intégration réduite, hourglass, quadrangle] Quelle est la cause la plus probable ?
  - `mec-ef-009` qcm n1 [7, 6] : [jacobien, élément isoparamétrique, qualité de maillage] Que signifie ce message ?
  - `mec-ef-010` numerique n1 [7, 2] : [quadrature de Gauss, jacobien, intégration numérique] Quelle valeur donne la quadrature ? — **masquée**
  - `mec-ef-011` qcm n2 [8] : [poutre, Timoshenko, Euler-Bernoulli, cisaillement] Quel élément de poutre choisir ?
  - `mec-ef-012` qcm n1 [9] : [schéma explicite, schéma implicite, choc, pas de temps] Quel schéma d'intégration en temps choisir ?
  - `mec-ef-013` qcm n2 [9] : [amortissement de Rayleigh, modes élevés, réglage] Quel amortissement obtient-on à 300 Hz ? — **masquée**

### mecanique / stabilite — Flambement et stabilité  (fiche : cours-stabilite)

- 1. · flambement d'Euler : charge critique, longueur de flambement selon les appuis — mec-stab-001, mec-stab-002
- 2. · élancement, domaine de validité d'Euler, flambement plastique — mec-stab-003
- 3. · voilement des plaques et coques minces (principe) — mec-stab-004
  - `mec-stab-001` numerique n1 [1] : [flambement, Euler, charge critique] Quelle est la charge critique de flambement d'Euler ? — **masquée**
  - `mec-stab-002` qcm n1 [1] : [longueur de flambement, conditions d'appui, console] Comment varie la charge critique d'Euler ?
  - `mec-stab-003` numerique n2 [2] : [élancement, élancement limite, flambement plastique] Quel est l'élancement limite $\lambda_\mathrm{lim}$ ? — **masquée**
  - `mec-stab-004` qcm n2 [3] : [voilement, plaque mince, épaisseur] Comment varie la contrainte critique de voilement ?

### mecanique / torsion-cisaillement — Torsion et cisaillement  (fiche : cours-torsion)

- 1. · torsion d'un arbre circulaire : contrainte, angle, moment quadratique polaire — mec-tor-001, mec-tor-002
- 2. · sections ouvertes et fermées : rigidité en torsion très différente — mec-tor-003
- 3. · cisaillement en flexion, effort tranchant, contrainte moyenne et maximale — mec-tor-004
  - `mec-tor-001` numerique n1 [1] : [torsion, arbre plein, contrainte de cisaillement] Quelle est la contrainte de cisaillement maximale ? — **masquée**
  - `mec-tor-002` qcm n1 [1] : [angle de torsion, diamètre, moment polaire] Comment varient l'angle de torsion et la contrainte maximale ?
  - `mec-tor-003` ordre-grandeur n2 [2] : [section ouverte, section fermée, rigidité en torsion] Par quel facteur la rigidité en torsion du tube fermé dépasse-t-elle … — **masquée**
  - `mec-tor-004` qcm n1 [3] : [effort tranchant, cisaillement en flexion, section rectangulaire] Quelle est la contrainte de cisaillement maximale, et où se trouve-t-…

### mecanique / energie — Méthodes énergétiques et hyperstatisme  (fiche : cours-energie)

- 1. · énergie de déformation, théorème de Castigliano — mec-ener-001
- 2. · systèmes hyperstatiques : degré d'hyperstatisme, équations de compatibilité — mec-ener-002, mec-ener-004
- 3. · méthode de Rayleigh : estimation d'une fréquence propre par l'énergie — mec-ener-003
  - `mec-ener-001` numerique n3 [1] : [Castigliano, effort tranchant, poutre courte] Que vaut la flèche due à l'effort tranchant, en pourcentage de la flè… — **masquée**
  - `mec-ener-002` numerique n2 [2] : [hyperstatique, compatibilité, poutre encastrée-appuyée] Quelle est la réaction de l'appui simple ? — **masquée**
  - `mec-ener-003` code n2 [3] : [Rayleigh, console, fréquence propre] Qu'affiche ce code ? — **masquée**
  - `mec-ener-004` qcm n1 [2] : [degré d'hyperstatisme, poutre continue, appuis] Quel est son degré d'hyperstatisme ?

### mecanique / materiaux — Matériaux et thermique  (fiche : cours-materiaux)

- 1. · essai de traction : limite élastique, résistance, allongement, ductile et fragile — mec-mat-001, mec-mat-002
- 2. · ordres de grandeur : E, ρ, limite élastique de l'acier, de l'aluminium, du titane, des composites — mec-mat-002, mec-mat-003
- 3. · dilatation thermique, contraintes d'origine thermique — mec-mat-004, mec-mat-005
- 4. · assemblages : boulons, précharge, soudures (principes) — mec-mat-006, mec-mat-007
  - `mec-mat-001` qcm n1 [1] : [essai de traction, limite conventionnelle, aluminium] Quelle grandeur sert de limite élastique pour le dimensionnement ?
  - `mec-mat-002` ordre-grandeur n1 [1, 2] : [déformation élastique, limite élastique, acier] Quelle est la déformation au moment où il atteint sa limite élastique… — **masquée**
  - `mec-mat-003` qcm n2 [2] : [module spécifique, aluminium, titane] Lequel a le module spécifique nettement le plus élevé ?
  - `mec-mat-004` numerique n1 [3] : [contrainte thermique, dilatation empêchée, acier] Quelle contrainte de compression apparaît ? — **masquée**
  - `mec-mat-005` qcm n2 [3] : [contrainte thermique, longueur, dilatation empêchée] Comment varie la contrainte d'origine thermique ?
  - `mec-mat-006` qcm n2 [4] : [boulon, précharge, fatigue] Pourquoi la précharge protège-t-elle le boulon en fatigue ?
  - `mec-mat-007` numerique n1 [4] : [couple de serrage, précharge, coefficient K] Quel couple de serrage faut-il appliquer ? — **masquée**

## programmation

### programmation / numpy — NumPy  (fiche : cours-numpy)

- 1. · broadcasting, formes, axes — prog-np-001
- 2. · vues et copies, indexation avancée — prog-np-002
- 3. · types : entiers qui débordent, float32 contre float64 — prog-np-003
- 4. · vectorisation contre boucles — prog-np-004
  - `prog-np-001` code n1 [1] : [broadcasting, forme] Qu'affiche ce code ?
  - `prog-np-002` code n2 [2] : [vue, copie, indexation avancée] Qu'affiche ce code ?
  - `prog-np-003` code n2 [3] : [int16, débordement, données brutes] Qu'affiche ce code ?
  - `prog-np-004` qcm n2 [4] : [vectorisation, np.vectorize, performance] Qu'a-t-on gagné en vitesse par rapport à une boucle `for` ?

### programmation / traitement-signal — Traitement du signal  (fiche : cours-traitement-signal)

- 1. · normalisation de la FFT, spectre d'amplitude et de puissance — prog-fft-001
- 2. · Welch, fenêtres, recouvrement — prog-sig-001, prog-sig-002
- 3. · filtres numériques : conception, filtfilt, stabilité — prog-sig-003, prog-sig-004
- 4. · décibels : grandeurs de champ et de puissance, références — prog-db-001
  - `prog-db-001` code n1 [4] : [décibels, niveau de pression] Touche la ligne qui contient le bug.
  - `prog-fft-001` code n1 [1] : [FFT, normalisation, numpy] Qu'affiche ce code ? — **masquée**
  - `prog-sig-001` qcm n1 [2] : [Welch, résolution, variance] Quel est l'effet sur la DSP ?
  - `prog-sig-002` numerique n2 [2] : [Welch, recouvrement, nombre de moyennes] Combien de segments sont moyennés ? — **masquée**
  - `prog-sig-003` code n1 [3] : [butter, fréquence normalisée, scipy] Quelle ligne contient l'erreur ?
  - `prog-sig-004` qcm n3 [3] : [stabilité, sos, filtre IIR] Quelle est la cause ?

### programmation / numerique — Calcul numérique  (fiche : cours-calcul-numerique)

- 1. · précision des flottants, epsilon machine, annulation catastrophique — prog-num-001
- 2. · conditionnement d'un problème — prog-num-003
- 3. · intégration et dérivation numériques — prog-num-004, prog-num-005
- 4. · résolution d'ODE : pas, stabilité, raideur — prog-num-002
  - `prog-num-001` code n2 [1] : [annulation catastrophique, flottants, cosinus] Qu'affiche ce code ?
  - `prog-num-002` numerique n2 [4] : [Euler explicite, stabilité, équation raide] Au-delà de quel pas la solution numérique diverge-t-elle ? — **masquée**
  - `prog-num-003` qcm n2 [2] : [conditionnement, système linéaire, chiffres significatifs] Combien de chiffres significatifs de $x$ peut-on espérer justes ?
  - `prog-num-004` ordre-grandeur n2 [3] : [différence finie, pas optimal, erreur d'arrondi] Ordre de grandeur du pas $h$ qui minimise l'erreur totale ? — **masquée**
  - `prog-num-005` code n1 [3] : [méthode des trapèzes, intégration numérique] Qu'affiche ce code ? — **masquée**

### programmation / python — Python avancé  (fiche : cours-python)

- 1. · mutabilité, arguments par défaut mutables — prog-py-001
- 2. · portée des variables, fermetures — prog-py-003
- 3. · générateurs, itérateurs, décorateurs — prog-py-004, prog-py-005
- 4. · pièges classiques : égalité et identité, copie superficielle — prog-py-002
  - `prog-py-001` code n1 [1] : [argument par défaut mutable] Qu'affiche ce code ?
  - `prog-py-002` code n2 [4] : [copie superficielle, liste de listes] Qu'affiche ce code ?
  - `prog-py-003` code n2 [2] : [fermeture, liaison tardive, lambda] Qu'affiche ce code ?
  - `prog-py-004` code n1 [3] : [générateur, épuisement, itérateur] Qu'affiche ce code ?
  - `prog-py-005` code n1 [3] : [décorateur, fonction d'ordre supérieur] Qu'affiche ce code ?

### programmation / algorithmes — Algorithmes

- 1. · complexité, notation grand O — prog-alg-001
- 2. · structures de données : listes, dictionnaires, ensembles, tas — prog-alg-001, prog-alg-002
- 3. · tri, recherche, récursivité — prog-alg-003
- 4. · programmation dynamique — prog-alg-004
  - `prog-alg-001` qcm n1 [1, 2] : [complexité, liste, ensemble] Quelle modification change l'ordre de complexité ?
  - `prog-alg-002` code n1 [2] : [tas, heapq, file de priorité] Qu'affiche ce code ?
  - `prog-alg-003` numerique n1 [3] : [recherche dichotomique, logarithme, bisect] Combien de comparaisons faut-il au plus ?
  - `prog-alg-004` code n2 [4] : [mémoïsation, lru_cache, Fibonacci] Qu'affiche ce code ? (Bonus : combien de temps faudrait-il sans le ca…

### programmation / ia — Bonnes pratiques de l'IA  (fiche : cours-ia)

- 1. · confidentialité : données sensibles, outils externes, règles de l'organisation — prog-ia-001
- 2. · hallucinations : vérifier les faits, les références et les calculs — prog-ia-002
- 3. · rédiger une demande : contexte, contraintes, format attendu, exemples — prog-ia-003
- 4. · relire et tester le code généré — prog-ia-004
- 5. · apprentissage automatique : jeux d'entraînement, de validation et de test, fuite de données, surapprentissage — prog-ia-005
  - `prog-ia-001` qcm n1 [1] : [confidentialité, données sensibles, outil externe] Quelle est la bonne conduite ?
  - `prog-ia-002` qcm n1 [2] : [hallucination, références, vérification] Que faire avant de les utiliser ?
  - `prog-ia-003` qcm n1 [3] : [rédiger une demande, contexte, format] Quelle demande a le plus de chances de donner un résultat utilisable ?
  - `prog-ia-004` code n1 [4] : [code généré, test sur cas connu, spectre d'amplitude] Quelle ligne contient l'erreur ?
  - `prog-ia-005` qcm n2 [5] : [fuite de données, normalisation, jeu de test] Quel est le défaut de la méthode ?

### programmation / outils — Outils du développeur  (fiche : cours-outils)

- 1. · versionnage avec git : commit, branche, fusion, historique — prog-out-001, prog-out-002
- 2. · tests automatiques : pytest, cas de référence, tolérances sur les flottants — prog-out-003
- 3. · environnements virtuels et dépendances — prog-out-004
- 4. · profilage : trouver la partie lente avant d'optimiser — prog-out-005
  - `prog-out-001` qcm n1 [1] : [git, revert, historique partagé] Quelle est la bonne façon d'annuler ce commit ?
  - `prog-out-002` numerique n1 [1] : [git bisect, dichotomie, régression] Combien de commits faut-il tester au plus pour trouver le fautif ?
  - `prog-out-003` code n1 [2] : [pytest, flottants, tolérance] Quelle ligne contient l'erreur ?
  - `prog-out-004` qcm n1 [3] : [environnement virtuel, dépendances, reproductibilité] Quelle pratique évite ce problème ?
  - `prog-out-005` numerique n2 [4] : [profilage, loi d'Amdahl, optimisation] Quel est le gain de vitesse global du calcul ? — **masquée**

## hydroacoustique

### hydroacoustique / propagation — Propagation dans l'océan  (fiche : cours-propagation)

- 1. · célérité : formules empiriques (Mackenzie, Medwin), dépendance en T, S, z — hyd-prop-001, hyd-prop-002
- 2. · profils de célérité, réfraction, loi de Snell-Descartes — hyd-prop-003
- 3. · chenal SOFAR, zones d'ombre, zones de convergence, chenal de surface — hyd-prop-004
- 4. · théorie des rayons, modes normaux : domaines de validité — hyd-prop-005
  - `hyd-prop-001` numerique n2 [1] : [célérité, Mackenzie] Quelle est la célérité du son ? — **masquée**
  - `hyd-prop-002` qcm n1 [1] : [célérité, sensibilité, température] Laquelle change le plus la célérité du son ?
  - `hyd-prop-003` qcm n1 [2] : [réfraction, gradient de célérité, zone d'ombre] Comment se courbent les rayons émis presque horizontalement ?
  - `hyd-prop-004` numerique n2 [3] : [chenal SOFAR, angle limite, Snell-Descartes] Quel est l'angle maximal, par rapport à l'horizontale, d'un rayon qui… — **masquée**
  - `hyd-prop-005` qcm n2 [4] : [théorie des rayons, modes normaux, eau peu profonde] Quelle méthode convient le mieux ?

### hydroacoustique / pertes — Pertes de propagation

- 1. · divergence sphérique et cylindrique, transition — hyd-tl-001
- 2. · absorption : relaxations de l'acide borique et du sulfate de magnésium (Thorp, Francois-Garrison) — hyd-tl-002
- 3. · réflexion sur la surface et le fond, coefficient de Rayleigh, perte au fond — hyd-tl-003
- 4. · diffusion, réverbération de volume et de surface — hyd-tl-004
  - `hyd-tl-001` numerique n1 [1] : [divergence cylindrique, transition, guide d'onde] Quelle est la perte de propagation à $10\,\mathrm{km}$ ?
  - `hyd-tl-002` ordre-grandeur n2 [2] : [absorption, Thorp, sulfate de magnésium] Ordre de grandeur de la perte due à la seule absorption, sur ce traje… — **masquée**
  - `hyd-tl-003` qcm n1 [3] : [surface libre, coefficient de réflexion, paroi molle] Que vaut le coefficient de réflexion en pression ?
  - `hyd-tl-004` numerique n2 [4] : [réverbération de volume, indice de rétrodiffusion, sonar actif] Quel est le niveau de réverbération de volume à $1\,\mathrm{km}$ ? — **masquée**

### hydroacoustique / bruit — Bruit ambiant et bruit propre  (fiche : cours-bruit-ambiant)

- 1. · courbes de Wenz : trafic, vent, agitation thermique — hyd-bruit-001
- 2. · niveau spectral, bande de 1 Hz, conversions de bandes — hyd-bruit-002
- 3. · bruit rayonné et bruit propre d'un porteur — hyd-bruit-003
- 4. · signature : raies et large bande — hyd-bruit-004
  - `hyd-bruit-001` qcm n1 [1] : [courbes de Wenz, trafic maritime, bruit ambiant] Quelle source domine le bruit ambiant à cette fréquence ?
  - `hyd-bruit-002` numerique n1 [2] : [niveau spectral, tiers d'octave, conversion de bande] Quel est le niveau dans le tiers d'octave centré sur $1\,\mathrm{kHz}… — **masquée**
  - `hyd-bruit-003` qcm n2 [3] : [bruit propre, bruit d'écoulement, dôme sonar] Quelle est la cause la plus probable de la hausse sur l'antenne ?
  - `hyd-bruit-004` numerique n2 [4] : [signature, raies, moteur diesel, fréquence d'allumage] Quelle est la fréquence d'allumage du moteur ? — **masquée**

### hydroacoustique / rayonnement — Sources et rayonnement  (fiche : cours-rayonnement-sous-marin)

- 1. · monopôle, dipôle, quadripôle : directivité et puissance — hyd-ray-001
- 2. · piston bafflé : directivité, impédance de rayonnement, masse ajoutée — hyd-piston-001
- 3. · champ proche, distance de Rayleigh — hyd-ray-002
- 4. · sources image, effet de la surface libre (dipôle de Lloyd) — hyd-ray-003
  - `hyd-piston-001` qcm n3 [2] : [piston bafflé, impédance de rayonnement, basses fréquences] Comment varie la puissance rayonnée ?
  - `hyd-ray-001` numerique n2 [1] : [dipôle, monopôle, efficacité de rayonnement] De combien de dB la puissance du dipôle est-elle inférieure ? — **masquée**
  - `hyd-ray-002` numerique n1 [3] : [champ proche, distance de Rayleigh, piston] Quelle est la distance de Rayleigh ? — **masquée**
  - `hyd-ray-003` qcm n2 [4] : [miroir de Lloyd, surface libre, source image] Quel effet a la surface libre sur le niveau reçu ?

### hydroacoustique / antennes — Antennes  (fiche : cours-antennes)

- 1. · antenne linéaire continue et discrète, lobe principal, lobes secondaires — hyd-ant-001
- 2. · indice de directivité, gain d'antenne — hyd-ant-002
- 3. · formation de voies, pondérations, dépointage — hyd-ant-003
- 4. · lobes de réseau, critère d'échantillonnage spatial (λ/2) — hyd-ant-004
  - `hyd-ant-001` numerique n1 [1] : [antenne linéaire, lobe principal, ouverture] Quelle est l'ouverture du lobe principal à −3 dB, en degrés ? — **masquée**
  - `hyd-ant-002` numerique n2 [2] : [indice de directivité, gain d'antenne, bruit isotrope] Quel est l'indice de directivité de l'antenne ? — **masquée**
  - `hyd-ant-003` qcm n2 [3] : [formation de voies, dépointage, largeur de lobe] Comment évolue la largeur du lobe principal ?
  - `hyd-ant-004` numerique n1 [4] : [lobes de réseau, échantillonnage spatial, demi-longueur d'onde] Jusqu'à quelle fréquence l'antenne reste-t-elle sans lobe de réseau ? — **masquée**

### hydroacoustique / sonar — Équation du sonar  (fiche : cours-sonar)

- 1. · sonar passif : SL − TL − (NL − DI) ≥ DT — hyd-sonar-001
- 2. · sonar actif : index de cible, réverbération ou bruit limitant — hyd-sonar-002, hyd-sonar-003
- 3. · seuil de détection, ROC, temps d'intégration — hyd-sonar-004
- 4. · portée de détection, figure de mérite — hyd-sonar-001
  - `hyd-sonar-001` numerique n1 [1, 4] : [sonar passif, figure de mérite, portée] Quelle est la portée de détection ? — **masquée**
  - `hyd-sonar-002` qcm n2 [2] : [sonar actif, réverbération, niveau d'émission] Comment évolue le rapport signal sur bruit de l'écho ?
  - `hyd-sonar-003` code n1 [2] : [sonar actif, aller-retour, excès de signal] Quelle ligne contient l'erreur ?
  - `hyd-sonar-004` numerique n2 [3] : [indice de détection, ROC, probabilité de fausse alarme] Quel indice de détection $d$ faut-il, en dB ? — **masquée**

### hydroacoustique / transducteurs — Transducteurs  (fiche : cours-transducteurs)

- 1. · piézoélectricité, coefficients d, g, k — hyd-trans-001
- 2. · transducteur Tonpilz, résonance, bande passante — hyd-trans-002
- 3. · schéma électrique équivalent (Van Dyke), coefficient de couplage — hyd-trans-003
- 4. · sensibilité en émission et en réception, hydrophones — hyd-trans-004
  - `hyd-trans-001` numerique n1 [1] : [piézoélectricité, coefficient d33, PZT-4] De combien varie son épaisseur ? — **masquée**
  - `hyd-trans-002` numerique n1 [2] : [Tonpilz, résonance, bande passante] Quelle est la bande passante à −3 dB ? — **masquée**
  - `hyd-trans-003` numerique n2 [3] : [Van Dyke, coefficient de couplage, résonance, antirésonance] Quel est le coefficient de couplage effectif $k_\mathrm{eff}$ ? — **masquée**
  - `hyd-trans-004` numerique n1 [4] : [hydrophone, sensibilité en réception, dB re 1 V/µPa] Quelle tension efficace délivre-t-il ? — **masquée**

### hydroacoustique / bulles — Acoustique des bulles  (fiche : cours-bulles)

- 1. · fréquence de Minnaert d'une bulle — hyd-bul-002
- 2. · célérité d'un mélange eau-bulles : équation de Wood — hyd-bul-001, hyd-bul-002
- 3. · sillage et rideau de bulles : atténuation, masquage — hyd-bul-003
  - `hyd-bul-001` numerique n1 [2] : [équation de Wood, mélange eau-air, célérité] Quelle est la célérité du son dans le mélange, en m/s ? — **masquée**
  - `hyd-bul-002` qcm n3 [1, 2] : [Minnaert, équation de Wood, domaine de validité, sonar] Cette valeur est-elle valable pour le signal du sonar ?
  - `hyd-bul-003` numerique n2 [3] : [rideau de bulles, sillage, équation de Wood, masquage] Quelle perte en transmission le rideau apporte-t-il, en dB ? — **masquée**

## helices

### helices / geometrie — Géométrie et performances  (fiche : cours-helice)

- 1. · pas, rapport pas/diamètre, rapport de surface, dévers, inclinaison — hel-geo-005
- 2. · rapport d'avance J, coefficients KT, KQ, rendement en eau libre — hel-geo-001, hel-geo-002, hel-geo-003
- 3. · théorie de la quantité de mouvement, de l'élément de pale, de la ligne portante — hel-geo-006
- 4. · interaction hélice-coque : coefficient de sillage, de succion, rendement de carène — hel-geo-004
  - `hel-geo-001` code n1 [2] : [rapport d'avance, unités, tours par seconde] Quelle ligne contient l'erreur ?
  - `hel-geo-002` numerique n1 [2] : [coefficient de poussée, KT, poussée] Quelle poussée développe-t-elle ? — **masquée**
  - `hel-geo-003` numerique n1 [2] : [rendement en eau libre, KQ] Quel est le rendement en eau libre ? — **masquée**
  - `hel-geo-004` qcm n2 [4] : [rendement de carène, sillage, succion] Le rendement de carène $\eta_H = (1 - t)/(1 - w)$ peut-il dépasser 1 ?
  - `hel-geo-005` numerique n1 [1] : [pas, rapport pas/diamètre, angle de pas] Quel est l'angle de pas géométrique de cette section ? — **masquée**
  - `hel-geo-006` numerique n2 [3] : [disque actif, quantité de mouvement, rendement idéal] Quel est le rendement idéal ? — **masquée**

### helices / sillage — Sillage  (fiche : cours-sillage)

- 1. · sillage nominal et effectif — hel-sil-001
- 2. · décomposition en harmoniques circonférentielles — hel-sil-002
- 3. · influence des appendices et des lignes d'arbres — hel-sil-003
- 4. · sillage et fluctuations d'angle d'incidence — hel-sil-004
  - `hel-sil-001` qcm n2 [1] : [sillage nominal, sillage effectif, égalité de poussée] Pourquoi le sillage effectif est-il plus faible ?
  - `hel-sil-002` numerique n2 [2] : [harmoniques de sillage, série de Fourier, défaut de sillage] Quelle est l'amplitude de l'harmonique d'ordre 5 de la vitesse axiale… — **masquée**
  - `hel-sil-003` qcm n2 [3] : [appendices, barres en croix, choix du nombre de pales] Quel nombre de pales limite le mieux la fluctuation de poussée ?
  - `hel-sil-004` numerique n2 [4] : [angle d'incidence, défaut de sillage, angle d'avance] De combien varie l'angle d'incidence de la section ? — **masquée**

### helices / efforts-instationnaires — Efforts instationnaires  (fiche : cours-efforts-instationnaires)

- 1. · efforts aux paliers : poussée et couple (harmoniques mZ), efforts transverses (mZ ± 1) — hel-efforts-paliers-001
- 2. · pression rayonnée vers la coque (hull pressure) — hel-eff-001
- 3. · fonction de Sears, réponse instationnaire d'un profil — hel-eff-002
- 4. · transmission vers la structure par la ligne d'arbres — hel-eff-003
  - `hel-eff-001` qcm n2 [2] : [pression sur la coque, hull pressure, cavitation de poche] Comment évoluent les pressions sur la coque au-dessus de l'hélice, à …
  - `hel-eff-002` numerique n3 [3] : [fonction de Sears, fréquence réduite, portance instationnaire] Quelle est la fréquence réduite $k$ vue par la section ? — **masquée**
  - `hel-eff-003` qcm n2 [4] : [ligne d'arbres, butée, résonance axiale, resonance changer] Quel remède agit sur la cause de cette raie ?
  - `hel-efforts-paliers-001` qcm n3 [1] : [sillage, harmoniques, efforts aux paliers, fréquence de pale] Quelles harmoniques du sillage créent la fluctuation de poussée sur l…

### helices / cavitation — Cavitation  (fiche : cours-cavitation)

- 1. · nombre de cavitation, indice de cavitation local, pression de vapeur — hel-cav-001
- 2. · formes : poche, bulle, tourbillon de bout de pale, tourbillon de moyeu — hel-cav-002
- 3. · inception, effets d'échelle, teneur en gaz — hel-cav-004
- 4. · bruit de cavitation : spectre, vitesse critique — hel-cav-003
  - `hel-cav-001` numerique n1 [1] : [nombre de cavitation, immersion, pression de vapeur] Quel est le nombre de cavitation basé sur la vitesse d'avance ? — **masquée**
  - `hel-cav-002` qcm n1 [2] : [tourbillon de bout de pale, inception] Quelle forme de cavitation apparaît en général la première ?
  - `hel-cav-003` qcm n2 [4] : [bruit de cavitation, vitesse critique, large bande] Comment évolue le spectre rayonné au passage de cette vitesse ?
  - `hel-cav-004` qcm n2 [3] : [inception, effets d'échelle, teneur en gaz, Reynolds] Comment se compare l'inception de la cavitation de tourbillon sur le …

### helices / bruit — Bruit d'hélice  (fiche : cours-bruit-helice)

- 1. · raies à la fréquence de passage de pale et ses harmoniques — hel-bruit-001
- 2. · bruit large bande : turbulence incidente, bord de fuite — hel-bruit-004
- 3. · chant d'hélice (singing), lâchers tourbillonnaires, Strouhal — hel-bruit-002
- 4. · hélices à pas variable et à faible bruit : leviers de conception — hel-bruit-003
  - `hel-bruit-001` numerique n1 [1] : [fréquence de passage de pale, raies] Quelle est la fréquence de passage de pale ?
  - `hel-bruit-002` ordre-grandeur n2 [3] : [chant d'hélice, Strouhal, bord de fuite] Ordre de grandeur de la fréquence des lâchers tourbillonnaires ? — **masquée**
  - `hel-bruit-003` qcm n2 [4] : [dévers, skew, efforts instationnaires] Qu'est-ce que le dévers réduit surtout ?
  - `hel-bruit-004` qcm n2 [2] : [bruit large bande, turbulence incidente, bord d'attaque] Quel mécanisme domine ce bruit large bande en basse fréquence ?

### helices / similitude — Essais et similitude  (fiche : cours-similitude)

- 1. · nombres de Froude, de Reynolds, de cavitation, d'avance — hel-sim-001
- 2. · impossibilité de les respecter tous : choix et corrections — hel-sim-002
- 3. · tunnel de cavitation, bassin des carènes, essais en mer — hel-sim-003
- 4. · extrapolation modèle-réel (ITTC) — hel-sim-004
  - `hel-sim-001` numerique n1 [1] : [similitude de Froude, échelle, vitesse du modèle] À quelle vitesse faut-il tracter la maquette ? — **masquée**
  - `hel-sim-002` numerique n2 [2] : [Reynolds, Froude, effet d'échelle] Quel est le rapport des nombres de Reynolds, navire sur modèle ? — **masquée**
  - `hel-sim-003` qcm n1 [3] : [tunnel de cavitation, bassin des carènes, essais] Quelle installation convient ?
  - `hel-sim-004` numerique n2 [4] : [ITTC 1957, facteur de forme, extrapolation] De combien faut-il réduire le coefficient de résistance totale pour p… — **masquée**

