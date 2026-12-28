---
schema_version: 0
id: mat-edo-005
type: numerique
domaine: maths
sous_domaine: edo
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-edo-analyse
tags: [premier ordre, régime sinusoïdal, déphasage, filtre passe-bas]
reponse: 72.34
unite: '{}^\circ'
tolerance: 1%
parametres:
  tau: [10, 5, 2, 20]
  f: [50, 50, 100, 5]
---

## Enonce

Un système du premier ordre obéit à $\tau\dot{y} + y = x(t)$, avec $\tau = [[tau]]\,\mathrm{ms}$. L'entrée vaut $x(t) = \cos(\omega t)$ à $f = [[f]]\,\mathrm{Hz}$. On attend la fin du régime transitoire.

## Question

De combien de degrés la sortie est-elle en retard sur l'entrée ?

## Formule

$$H(j\omega) = \frac{1}{1 + j\omega\tau}$$

$$\varphi = \arctan(\omega\tau)$$

## Explication

En régime permanent, on cherche $y = \mathrm{Re}(Y e^{j\omega t})$. L'équation donne $Y = X/(1 + j\omega\tau)$.

Ici $\omega\tau = 2\pi \times [[f]] \times [[taus]] = [[wt]]$. Le retard vaut $\arctan([[wt]]) = [[phi]]{}^\circ$. Le gain vaut $1/\sqrt{1 + [[wt]]^2} = [[g]]$.

Le retard tend vers $90{}^\circ$ quand $\omega\tau \gg 1$. Il vaut $45{}^\circ$ à la fréquence de coupure $1/(2\pi\tau) = [[fc]]\,\mathrm{Hz}$.

## En pratique

Un capteur ou un filtre anti-repliement du premier ordre décale la phase bien avant de réduire l'amplitude. Corrige-le avant de calculer une fonction de transfert entre deux voies.

## Reference

Kreyszig, *Advanced Engineering Mathematics*.

## Verification

```python
import numpy as np
wt = 2*np.pi*f*tau/1000
reponse = np.degrees(np.arctan(wt))
affiche = {"taus": tau/1000, "wt": f"{wt:.3g}", "phi": f"{reponse:.3g}",
           "g": f"{1/np.sqrt(1 + wt**2):.2g}", "fc": f"{1000/(2*np.pi*tau):.3g}"}
```
