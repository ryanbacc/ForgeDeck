---
schema_version: 0
id: mat-fs-003
type: numerique
domaine: maths
sous_domaine: fonctions-speciales
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-fonctions-speciales
tags: [piston bafflé, directivité, zéro de J1, lobe principal]
reponse: 24.73
unite: '{}^\circ'
tolerance: 2%
---

## Enonce

Un piston circulaire de rayon $a = 10\,\mathrm{cm}$ est monté dans un baffle plan infini. Il rayonne à $f = 5\,\mathrm{kHz}$ dans l'air ($c = 343\,\mathrm{m/s}$).

## Question

À quel angle par rapport à l'axe se trouve le premier zéro de directivité, en degrés ?

## Formule

$$D(\theta) = \frac{2J_1(x)}{x}$$

$$x = ka\sin\theta$$

## Explication

Le nombre d'onde vaut $k = 2\pi f/c = 91{,}6\,\mathrm{rad/m}$. Donc $ka = 9{,}16$.

Le premier zéro de $J_1$ est $3{,}832$. On écrit $ka\sin\theta = 3{,}832$, d'où $\sin\theta = 0{,}418$.

$\theta = \arcsin(0{,}418) \approx 24{,}7{}^\circ$. Le lobe principal a donc une ouverture totale d'environ $49{}^\circ$ entre zéros.

Si $ka < 3{,}832$, il n'y a aucun zéro : le piston rayonne sans zéro dans tout le demi-espace.

## En pratique

Pour un transducteur sonar, la même formule donne la largeur du faisceau. Doubler le diamètre divise environ par deux l'ouverture du lobe.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
from scipy.special import jn_zeros
ka = 2 * math.pi * 5000 / 343 * 0.1
reponse = math.degrees(math.asin(jn_zeros(1, 1)[0] / ka))
```
