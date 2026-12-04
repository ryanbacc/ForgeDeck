---
schema_version: 0
id: mat-edo-007
type: numerique
domaine: maths
sous_domaine: edo
notions: [2]
niveau: 1
statut: brouillon
cours: cours-edo-analyse
tags: [pseudo-périodique, décrément logarithmique, amortissement]
reponse: 1.3696
unite: ''
tolerance: 1%
---

## Enonce

On observe la réponse libre de $\ddot{x} + 0{,}4\,\dot{x} + 16\,x = 0$. Le régime est pseudo-périodique.

## Question

Que vaut le rapport entre deux maxima successifs, $x_n/x_{n+1}$ ?

## Formule

$$\zeta = \frac{0{,}4}{2\omega_0}$$

$$\delta = \frac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$$

## Explication

L'équation donne $\omega_0 = 4\,\mathrm{rad/s}$ et $2\zeta\omega_0 = 0{,}4$, donc $\zeta = 0{,}05$.

Deux maxima successifs sont séparés d'une pseudo-période. L'enveloppe $e^{-\zeta\omega_0 t}$ baisse alors d'un facteur $e^{\delta}$. Ici $\delta = 0{,}3146$, donc le rapport vaut $1{,}370$.

Pour $\zeta$ petit, $\delta \approx 2\pi\zeta$. L'erreur est ici de 0,1 %.

## En pratique

On mesure $\zeta$ sur un essai au marteau en sens inverse : $\zeta \approx \ln(x_n/x_{n+N})/(2\pi N)$. Prendre $N$ grand réduit l'erreur de lecture.

## Reference

Rao, *Mechanical Vibrations*.

## Verification

```python
import numpy as np
z = 0.4/(2*4)
reponse = np.exp(2*np.pi*z/np.sqrt(1 - z**2))
```
