---
schema_version: 0
id: cours-rdm
type: cours
titre: Résistance des matériaux
domaine: mecanique
sous_domaine: rdm
niveau: 1
statut: brouillon
symboles: {sigma: contrainte, M: flechissant, 'y': fibre, I: quadratique, R: mohr, sigma_x: contrainte, sigma_y: contrainte, E: young, varepsilon: deformation, nu: poisson, A: section, d: diametre, V: volume, W: flexion, b: largeur, h: hauteur, delta: fleche, F: force, L: longueur, tau: cisaillement, c: centre, theta: facette, sigma_1: principale, sigma_2: principale}
---

## Loi de Hooke

1. $\sigma = E\,\varepsilon$. Acier : $E \approx 210\,\mathrm{GPa}$. Aluminium : $70\,\mathrm{GPa}$.
2. Coefficient de Poisson : $\varepsilon_t = -\nu\,\varepsilon_l$. Métaux : $\nu \approx 0{,}3$. $\nu = 0{,}5$ : matériau incompressible.

## Exemple : tige en traction

1. Tige d'acier de 1 m, diamètre 10 mm ($A = 78{,}5\,\mathrm{mm^2}$), effort de 10 kN.
2. $\sigma = 10\,000/78{,}5 \approx 127$ MPa.
3. $\varepsilon = 127/210\,000 \approx 6{,}1\cdot10^{-4}$, soit 0,61 mm d'allongement.
4. Le diamètre diminue de $\nu\,\varepsilon\,d \approx 1{,}8$ µm. Le volume augmente un peu : $\Delta V/V = \varepsilon(1-2\nu)$.

## Flexion simple

$$\sigma = \frac{M\, y}{I}$$

1. La contrainte est maximale sur la fibre la plus éloignée de l'axe neutre.
2. Module de flexion : $W = I/y_\mathrm{max}$.

## Exemple : poutre rectangulaire

1. Section 100 × 200 mm (hauteur 200), moment $M = 20\,\mathrm{kN{\cdot}m}$.
2. $W = b h^2/6 = 0{,}1 \times 0{,}2^2/6 \approx 6{,}67\cdot10^{-4}\,\mathrm{m^3}$.
3. $\sigma_\mathrm{max} = M/W = 30$ MPa : compression en haut, traction en bas si la poutre fléchit vers le bas.
4. Sur l'axe neutre, à mi-hauteur : $\sigma = 0$. Un trou de passage de câbles y affaiblit peu la flexion.

## Moments quadratiques

1. Rectangle : $I = b h^3/12$. Doubler $h$ multiplie $I$ par 8.
2. Cercle plein : $I = \pi d^4/64$.
3. Huygens : $I_\Delta = I_G + A\,d^2$.

## Exemple : profilé en I contre rectangle

1. Profilé en I de hauteur 200 mm : semelles 100 × 10 mm, âme 180 × 6 mm. Aire 3080 mm².
2. Semelles par Huygens : $2\,(8\,333 + 1000 \times 95^2) \approx 18{,}1\cdot10^6\,\mathrm{mm^4}$. Âme : $2{,}9\cdot10^6$. Total : $21\cdot10^6\,\mathrm{mm^4}$.
3. Rectangle de même aire et même hauteur (15,4 × 200 mm) : $10{,}3\cdot10^6\,\mathrm{mm^4}$.
4. Le profilé est 2 fois plus raide pour la même masse. Le terme $A\,d^2$ des semelles fait presque tout.

## Flèches usuelles

1. Console, force en bout : $\delta = F L^3/(3EI)$.
2. Bi-appuyée, force au milieu : $\delta = F L^3/(48EI)$.

## Exemple : effet de la portée et des appuis

1. Une étagère sur deux appuis a une flèche de 4 mm. On écarte les appuis de 2 fois : flèche $\times 8$, soit 32 mm.
2. On fixe la même planche en console, de même longueur : flèche $\times 16$.
3. On ajoute un appui au milieu de la portée initiale : chaque travée fait $L/2$, la flèche tombe sous 0,5 mm.
4. Règle courante pour un plancher : flèche admissible environ $L/300$ à $L/500$.

## Résistance

1. Von Mises : $\sigma_\mathrm{VM} = \sqrt{\sigma^2 + 3\tau^2}$ en traction plus cisaillement.
2. Coefficient de sécurité : $R_e/\sigma_\mathrm{VM}$.
3. Concentration de contrainte : $\sigma_\mathrm{max} = K_t\,\sigma_\mathrm{nom}$. Trou dans une plaque : $K_t \approx 3$.
4. Fatigue : courbe de Wöhler. L'acier a une limite d'endurance vers $10^6$ à $10^7$ cycles.

## Exemple : arbre en flexion et torsion

1. Au point le plus chargé : $\sigma = 100$ MPa (flexion), $\tau = 50$ MPa (torsion).
2. $\sigma_\mathrm{VM} = \sqrt{100^2 + 3 \times 50^2} \approx 132$ MPa.
3. Acier S235 : coefficient de sécurité $235/132 \approx 1{,}8$ en statique.
4. Avec un épaulement de $K_t = 2$, la contrainte locale double. En fatigue, il faut comparer avec la limite d'endurance, pas avec $R_e$.

## Contraintes principales

1. En un point, le tenseur des contraintes est symétrique. Il a trois directions principales, où le cisaillement est nul.
2. État plan : $\sigma_{1,2} = c \pm R$, avec $c = (\sigma_x + \sigma_y)/2$.

$$R = \sqrt{\Big(\frac{\sigma_x - \sigma_y}{2}\Big)^2 + \tau_{xy}^2}$$

3. Cercle de Mohr : centre $c$, rayon $R$. Une rotation $\theta$ de la facette donne une rotation $2\theta$ sur le cercle.
4. Cisaillement maximal dans le plan : $R$, sur des facettes à 45° des directions principales.

## Exemple : cercle de Mohr

1. $\sigma_x = 60$ MPa, $\sigma_y = -20$ MPa, $\tau_{xy} = 30$ MPa.
2. Centre $c = 20$ MPa. Rayon $R = \sqrt{40^2 + 30^2} = 50$ MPa.
3. $\sigma_1 = 70$ MPa, $\sigma_2 = -30$ MPa, $\tau_\mathrm{max} = 50$ MPa.
4. Direction principale : $\tan 2\theta = 2\tau_{xy}/(\sigma_x - \sigma_y) = 0{,}75$, soit $\theta \approx 18{,}4^\circ$.
