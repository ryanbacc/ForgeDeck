---
schema_version: 0
id: mat-fs-006
type: numerique
domaine: maths
sous_domaine: fonctions-speciales
notions: [3]
niveau: 2
statut: brouillon
cours: cours-fonctions-speciales
tags: [piston bafflé, directivité, angle à −3 dB, ouverture]
reponse: 8.457
unite: '{}^\circ'
tolerance: 2%
---

## Enonce

Un piston circulaire de rayon $a = 15\,\mathrm{cm}$ est monté dans un baffle plan infini. Il rayonne à $f = 4\,\mathrm{kHz}$ dans l'air ($c = 343\,\mathrm{m/s}$). La directivité en pression vaut $D(\theta) = 2J_1(x)/x$ avec $x = ka\sin\theta$.

## Question

À quel angle par rapport à l'axe le niveau baisse-t-il de 3 dB, en degrés ?

## Formule

$$\frac{2J_1(x)}{x} = \frac{1}{\sqrt{2}}$$

$$\sin\theta_{3} = \frac{1{,}616}{ka}$$

## Explication

On cherche la racine de $2J_1(x)/x = 0{,}707$. Elle vaut $x = 1{,}616$.

Ici $ka = 2\pi \times 4000 \times 0{,}15/343 = 10{,}99$. Donc $\sin\theta_3 = 0{,}147$ et $\theta_3 = 8{,}46{}^\circ$.

L'ouverture totale à −3 dB vaut environ $17{}^\circ$. Elle se réduit quand $ka$ augmente.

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
ka = 2*np.pi*4000*0.15/343
reponse = np.degrees(np.arcsin(x3/ka))
```
