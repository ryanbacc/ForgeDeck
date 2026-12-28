---
schema_version: 0
id: mat-edo-007
type: numerique
domaine: maths
sous_domaine: edo
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-edo-analyse
tags: [pseudo-périodique, décrément logarithmique, amortissement]
reponse: 1.3696
unite: ''
tolerance: 1%
parametres:
  c: [0.4, 0.8, 0.3, 1.2]
  k: [16, 25, 4, 9]
---

## Enonce

On observe la réponse libre de $\ddot{x} + [[c]]\,\dot{x} + [[k]]\,x = 0$. Le régime est pseudo-périodique.

## Question

Que vaut le rapport entre deux maxima successifs, $x_n/x_{n+1}$ ?

## Formule

$$\zeta = \frac{[[c]]}{2\omega_0}$$

$$\delta = \frac{2\pi\zeta}{\sqrt{1 - \zeta^2}}$$

## Explication

L'équation donne $\omega_0 = [[w0]]\,\mathrm{rad/s}$ et $2\zeta\omega_0 = [[c]]$, donc $\zeta = [[z]]$.

Deux maxima successifs sont séparés d'une pseudo-période. L'enveloppe $e^{-\zeta\omega_0 t}$ baisse alors d'un facteur $e^{\delta}$. Ici $\delta = [[d]]$, donc le rapport vaut $[[rap]]$.

Pour $\zeta$ petit, $\delta \approx 2\pi\zeta$. L'erreur est ici de [[err]] %.

## En pratique

On mesure $\zeta$ sur un essai au marteau en sens inverse : $\zeta \approx \ln(x_n/x_{n+N})/(2\pi N)$. Prendre $N$ grand réduit l'erreur de lecture.

## Reference

Rao, *Mechanical Vibrations*.

## Verification

```python
import numpy as np
w0 = np.sqrt(k)
z = c/(2*w0)
d = 2*np.pi*z/np.sqrt(1 - z**2)
reponse = np.exp(d)
affiche = {"w0": f"{w0:.3g}", "z": f"{z:.3g}", "d": f"{d:.4g}", "rap": f"{reponse:.4g}",
           "err": f"{100*(d/(2*np.pi*z) - 1):.2g}"}
```
