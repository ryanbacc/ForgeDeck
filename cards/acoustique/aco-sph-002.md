---
schema_version: 0
id: aco-sph-002
type: numerique
domaine: acoustique
sous_domaine: ondes-spheriques
notions: [3]
niveau: 2
statut: brouillon
symboles: {I: intensite, W: puissance, r: distance, rho: fluide, c: son, p: pression}
cours: cours-ondes-planes
tags: [puissance acoustique, champ libre, Lw]
graphe: {y: "W - 20*log10(r) - 11", x: [r, 1, 100, distance (m), log], p: [W, 80, 120, 100, puissance L_W (dB)], axe: niveau (dB), en: 10}
schema: [source, 100 dB, micro, 10 m]
reponse: 69.1
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Une source omnidirectionnelle a un niveau de puissance $L_W = 100\,\mathrm{dB}$ re 1 pW. Elle rayonne dans l'air en champ libre ($\rho c = 413\,\mathrm{Pa{\cdot}s/m}$).

## Question

Quel niveau de pression mesure-t-on à $10\,\mathrm{m}$ ?

## Formule

$$I = \frac{W}{4\pi r^2}, \qquad p_\mathrm{eff}^2 = I\,\rho c$$

$$L_p \approx L_W - 20\log_{10} r - 11$$

## Explication

$W = 10^{-2}\,\mathrm{W}$. $I = 10^{-2}/(4\pi \cdot 100) = 7{,}96\cdot10^{-6}\,\mathrm{W/m^2}$. $p^2 = 3{,}29\cdot10^{-3}\,\mathrm{Pa^2}$, d'où $L_p = 69{,}1\,\mathrm{dB}$.

La formule rapide donne $100 - 20 - 11 = 69\,\mathrm{dB}$. Le terme $-11$ vient de $10\log_{10}(4\pi)$.

## En pratique

Source posée sur un sol réfléchissant : elle rayonne dans un demi-espace, $+3\,\mathrm{dB}$. Dans un coin de pièce : jusqu'à $+9\,\mathrm{dB}$.

## Reference

Bies, Hansen, *Engineering Noise Control*, 5e éd., chap. 5.

## Verification

```python
import numpy as np
W, r = 1e-12*10**(100/10), 10
p2 = W/(4*np.pi*r**2)*413
reponse = 10*np.log10(p2/(20e-6)**2)
assert abs(reponse - (100 - 20*np.log10(r) - 11)) < 0.3
```
