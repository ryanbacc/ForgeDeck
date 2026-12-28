---
schema_version: 0
id: cours-reflexion
type: cours
titre: Réflexion et transmission
domaine: acoustique
sous_domaine: reflexion
niveau: 1
statut: brouillon
symboles: {R: reflexion, Z_2: milieu, Z_1: milieu, tau: transmission, s: tos, alpha: absorption}
---

## Incidence normale

$$R = \frac{Z_2 - Z_1}{Z_2 + Z_1}$$

$$\tau = \frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$$

1. $R$ : rapport des pressions ; $\tau$ : rapport des intensités.
2. Paroi rigide : $R = +1$, ventre de pression sur la paroi.
3. Surface libre (paroi molle) : $R = -1$, nœud de pression sur la surface.

## Exemple : eau contre acier

1. $Z_\text{eau} \approx 1{,}5\cdot10^6$, $Z_\text{acier} \approx 7800 \times 5900 \approx 4{,}6\cdot10^7\,\mathrm{Pa{\cdot}s/m}$.
2. $R \approx 0{,}94$ : l'acier est presque une paroi rigide vue de l'eau.
3. $\tau \approx 0{,}12$ : 12 % de l'intensité entre dans l'acier, soit −9 dB.
4. Comparaison : air contre acier, $\tau \approx 4\cdot10^{-5}$ (−44 dB).

## Interface air-eau

1. Rapport des impédances : environ 3600.
2. L'intensité transmise perd environ $30\,\mathrm{dB}$.
3. Vue de l'eau, la surface est une paroi molle : effet miroir de Lloyd.

## Incidence oblique

$$\frac{\sin\theta_1}{c_1} = \frac{\sin\theta_2}{c_2}$$

1. Si $c_2 > c_1$ : angle critique $\theta_c = \arcsin(c_1/c_2)$.
2. Air vers eau : $\theta_c \approx 13{}^\circ$.

## Exemple : avion au-dessus de la mer

1. Air vers eau : $\theta_c = \arcsin(343/1480) \approx 13^\circ$.
2. Seules les ondes qui arrivent dans un cône de ±13° autour de la verticale entrent dans l'eau.
3. Un hydrophone entend donc un avion surtout quand il passe presque à la verticale.

## Ondes stationnaires

1. Devant une paroi, ondes incidente et réfléchie forment une onde stationnaire.
2. Taux d'onde stationnaire : $s = p_\mathrm{max}/p_\mathrm{min} = (1+|R|)/(1-|R|)$.
3. Coefficient d'absorption : $\alpha = 1 - |R|^2$.

## Exemple : mesure au tube

1. On déplace un micro dans un tube devant un échantillon. On lit $p_\mathrm{max}/p_\mathrm{min} = 3$ (9,5 dB d'écart).
2. $|R| = (s-1)/(s+1) = 0{,}5$.
3. $\alpha = 1 - 0{,}25 = 0{,}75$.
4. Le premier minimum de pression donne en plus la phase de $R$ (sa distance à l'échantillon).
