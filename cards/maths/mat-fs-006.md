---
schema_version: 0
id: mat-fs-006
type: numerique
domaine: maths
sous_domaine: fonctions-speciales
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-fonctions-speciales
tags: [piston bafflé, directivité, angle à −3 dB, ouverture]
reponse: 8.457
unite: '{}^\circ'
tolerance: 2%
parametres:
  a: [15, 10, 5, 20]
  f: [4, 8, 20, 2]
---

## Enonce

Un piston circulaire de rayon $a = [[a]]\,\mathrm{cm}$ est monté dans un baffle plan infini. Il rayonne à $f = [[f]]\,\mathrm{kHz}$ dans l'air ($c = 343\,\mathrm{m/s}$). La directivité en pression vaut $D(\theta) = 2J_1(x)/x$ avec $x = ka\sin\theta$.

## Question

À quel angle par rapport à l'axe le niveau baisse-t-il de 3 dB, en degrés ?

## Formule

$$\frac{2J_1(x)}{x} = \frac{1}{\sqrt{2}}$$

$$\sin\theta_{3} = \frac{1{,}616}{ka}$$

## Explication

On cherche la racine de $2J_1(x)/x = 0{,}707$. Elle vaut $x = 1{,}616$.

Ici $ka = 2\pi \times [[fHz]] \times [[am]]/343 = [[ka]]$. Donc $\sin\theta_3 = [[s]]$ et $\theta_3 = [[th]]{}^\circ$.

L'ouverture totale à −3 dB vaut environ $[[ouv]]{}^\circ$. Elle se réduit quand $ka$ augmente.

## En pratique

Retiens $x_{3\,\mathrm{dB}} = 1{,}616$ et $x_{0} = 3{,}832$ (premier zéro). Ces deux nombres donnent vite l'ouverture d'un transducteur plan, en air comme en sonar.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
from scipy.special import j1
from scipy.optimize import brentq
x3 = brentq(lambda x: 2*j1(x)/x - 2**-0.5, 0.5, 3)
ka = 2*np.pi*f*1000*a/100/343
reponse = np.degrees(np.arcsin(x3/ka))
affiche = {"fHz": f*1000, "am": a/100, "ka": f"{ka:.4g}", "s": f"{x3/ka:.3g}",
           "th": f"{reponse:.3g}", "ouv": f"{2*reponse:.2g}"}
```
