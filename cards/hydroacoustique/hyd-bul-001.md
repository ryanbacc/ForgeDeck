---
schema_version: 0
id: hyd-bul-001
type: numerique
domaine: hydroacoustique
sous_domaine: bulles
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-bulles
tags: [équation de Wood, mélange eau-air, célérité]
reponse: 361.7
unite: '\mathrm{m/s}'
tolerance: 2%
---

## Enonce

De l'eau contient des petites bulles d'air près de la surface. La fraction volumique d'air vaut $\phi = 10^{-3}$. On prend pour l'eau $\rho_e = 1000\,\mathrm{kg/m^3}$ et $c_e = 1500\,\mathrm{m/s}$. On prend pour l'air $\rho_a = 1{,}2\,\mathrm{kg/m^3}$ et $c_a = 340\,\mathrm{m/s}$. La fréquence est très inférieure à la résonance des bulles.

## Question

Quelle est la célérité du son dans le mélange, en m/s ?

## Formule

$$\frac{1}{\rho c^2} = \frac{1-\phi}{\rho_e c_e^2} + \frac{\phi}{\rho_a c_a^2}$$

$$\rho = (1-\phi)\rho_e + \phi\rho_a$$

## Explication

La compressibilité de l'eau vaut $4{,}4 \times 10^{-10}\,\mathrm{Pa^{-1}}$. Celle de l'air vaut $7{,}2 \times 10^{-6}\,\mathrm{Pa^{-1}}$, soit 16 000 fois plus.

Avec $\phi = 10^{-3}$, la part de l'air vaut $7{,}2 \times 10^{-9}$. Elle domine celle de l'eau. La masse volumique reste presque celle de l'eau : $999\,\mathrm{kg/m^3}$.

$c = 1/\sqrt{999 \times 7{,}65 \times 10^{-9}} \approx 362\,\mathrm{m/s}$.

L'air donne la souplesse, l'eau donne l'inertie. La célérité chute d'un facteur 4 pour un millième d'air.

## En pratique

Près de la surface par mer forte, ou dans un sillage, la célérité locale peut changer fortement. Cela fausse un modèle de propagation qui suppose de l'eau pure.

## Reference

Leighton, *The Acoustic Bubble*.

## Verification

```python
import math
phi = 1e-3
K = (1 - phi) / (1000 * 1500**2) + phi / (1.2 * 340**2)
rho = (1 - phi) * 1000 + phi * 1.2
reponse = 1 / math.sqrt(rho * K)
```
