---
schema_version: 0
id: cours-modes
type: cours
titre: Tuyaux, cavités et résonateurs
domaine: acoustique
sous_domaine: modes
niveau: 1
statut: brouillon
symboles: {f: frequence, c: son, n_i: rang, L_i: cote, f_0: propre, S: col, V: volume, 'n': entier, L: longueur, delta: bout, a: rayon, f_1: mode, f_2: mode, L_x: cote, L_y: cote, lambda: onde, 'N': modes, T: reverberation}
---

## Tuyaux

1. Ouvert-ouvert : $f_n = n c/(2L')$, toutes les harmoniques.
2. Fermé-ouvert : $f_n = (2n-1) c/(4L')$, harmoniques impaires seulement.
3. Correction de bout : $L' = L + \delta$ par extrémité ouverte.
4. $\delta \approx 0{,}61a$ sans baffle, $\delta \approx 0{,}85a$ avec baffle ($a$ : rayon).

## Exemple : tube fermé d'un côté

1. Tube de 50 cm, rayon 1 cm, un bout fermé, un bout ouvert sans baffle.
2. $L' = 0{,}5 + 0{,}61 \times 0{,}01 \approx 0{,}506$ m.
3. $f_1 = 343/(4 \times 0{,}506) \approx 169$ Hz, puis $f_2 = 3f_1 \approx 508$ Hz, $f_3 = 5f_1$.
4. Sans correction de bout, on trouverait 171,5 Hz : erreur de 1,2 %.

## Cavité rectangulaire

Parois rigides, dimensions $L_x, L_y, L_z$ :

$$f = \frac{c}{2}\sqrt{\sum \left(\frac{n_i}{L_i}\right)^2}$$

1. Modes axiaux : un seul indice non nul.
2. Modes tangentiels : deux indices non nuls.
3. Modes obliques : trois indices non nuls.

## Exemple : petite salle

1. Pièce de 5 × 4 × 2,5 m.
2. Modes axiaux : (1,0,0) à 34 Hz, (0,1,0) à 43 Hz, (2,0,0) et (0,0,1) à 69 Hz.
3. Premier mode tangentiel : (1,1,0) à 55 Hz.
4. Les modes (2,0,0) et (0,0,1) coïncident à 68,6 Hz : ils renforcent la même note. Un mauvais rapport de dimensions (ici 2 entre longueur et hauteur) crée ces coïncidences.

## Résonateur de Helmholtz

Le gaz du col est une masse. Le volume est un ressort.

$$f_0 = \frac{c}{2\pi}\sqrt{\frac{S}{V L'}}$$

1. Valable si toutes les dimensions sont petites devant $\lambda$.
2. $L'$ inclut les corrections de bout des deux côtés du col.

## Exemple : bouteille

1. Volume 0,75 L, col de 2 cm de diamètre et 7 cm de long.
2. $S = 3{,}1\cdot10^{-4}\,\mathrm{m^2}$. $L' \approx 0{,}07 + 0{,}017$, soit $0{,}087$ m.
3. $S/(V L') \approx 4{,}8\,\mathrm{m^{-2}}$, donc $f_0 \approx 55 \times \sqrt{4{,}8} \approx 120$ Hz.
4. On l'entend en soufflant sur le goulot. Remplir à moitié la bouteille divise $V$ par 2 : $f_0$ monte de $\sqrt2$, vers 170 Hz.

## Densité modale

1. Nombre de modes sous $f$ : $N \approx 4\pi V f^3/(3c^3)$.
2. Densité : $\mathrm{d}N/\mathrm{d}f \approx 4\pi V f^2/c^3$.
3. Fréquence de Schroeder : $f_S \approx 2000\sqrt{T/V}$ ($T$ en s, $V$ en m³).
4. Au-dessus de $f_S$, les modes se recouvrent : le champ devient diffus.

## Exemple : où le champ devient diffus

1. Même pièce : $V = 50\,\mathrm{m^3}$, $T = 0{,}5$ s.
2. $f_S \approx 2000\sqrt{0{,}5/50} = 200$ Hz.
3. Environ 40 modes sous 200 Hz : on les traite un par un (pièges à basses, position de l'écoute).
4. Au-dessus de 200 Hz : Sabine et les méthodes statistiques sont valables.
