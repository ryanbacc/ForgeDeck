---
schema_version: 0
id: cours-modes
type: cours
titre: Tuyaux, cavités et résonateurs
domaine: acoustique
sous_domaine: modes
niveau: 1
statut: brouillon
---

## Tuyaux

1. Ouvert-ouvert : $f_n = n c/(2L')$, toutes les harmoniques.
2. Fermé-ouvert : $f_n = (2n-1) c/(4L')$, harmoniques impaires seulement.
3. Correction de bout : $L' = L + \delta$ par extrémité ouverte.
4. $\delta \approx 0{,}61a$ sans baffle, $\delta \approx 0{,}85a$ avec baffle ($a$ : rayon).

## Cavité rectangulaire

Parois rigides, dimensions $L_x, L_y, L_z$ :

$$f = \frac{c}{2}\sqrt{\sum \left(\frac{n_i}{L_i}\right)^2}$$

1. Modes axiaux : un seul indice non nul.
2. Modes tangentiels : deux indices non nuls.
3. Modes obliques : trois indices non nuls.

## Résonateur de Helmholtz

Le gaz du col est une masse. Le volume est un ressort.

$$f_0 = \frac{c}{2\pi}\sqrt{\frac{S}{V L'}}$$

1. Valable si toutes les dimensions sont petites devant $\lambda$.
2. $L'$ inclut les corrections de bout des deux côtés du col.

## Densité modale

1. Nombre de modes sous $f$ : $N \approx 4\pi V f^3/(3c^3)$.
2. Densité : $\mathrm{d}N/\mathrm{d}f \approx 4\pi V f^2/c^3$.
3. Fréquence de Schroeder : $f_S \approx 2000\sqrt{T/V}$ ($T$ en s, $V$ en m³).
4. Au-dessus de $f_S$, les modes se recouvrent : le champ devient diffus.
