---
schema_version: 0
id: vib-cont-008
type: numerique
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-continus
tags: [poutre console, encastrée-libre, fréquence propre]
reponse: 16.76
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Une lame en acier est encastrée à un bout et libre à l'autre. Longueur $L = 0{,}5\,\mathrm{m}$. Section rectangulaire : largeur $20\,\mathrm{mm}$, épaisseur $h = 5\,\mathrm{mm}$. Elle fléchit dans le sens de l'épaisseur. $E = 210\,\mathrm{GPa}$, $\rho = 7800\,\mathrm{kg/m^3}$. Modèle d'Euler-Bernoulli.

## Question

Quelle est sa première fréquence propre de flexion ?

## Formule

$$f_1 = \frac{(\beta_1 L)^2}{2\pi L^2}\sqrt{\frac{EI}{\rho A}}$$

$$\beta_1 L = 1{,}875$$

$$\frac{EI}{\rho A} = \frac{E h^2}{12\rho}$$

## Explication

Pour une section rectangulaire, $I/A = h^2/12$ : la largeur disparaît. On trouve $\sqrt{EI/(\rho A)} = 7{,}50\,\mathrm{m^2/s}$.

Avec $(\beta_1 L)^2 = 3{,}516$ et $L^2 = 0{,}25\,\mathrm{m^2}$, on obtient $f_1 \approx 16{,}8\,\mathrm{Hz}$.

$\beta_1 L = 1{,}875$ est la première racine de $\cosh\beta L \cos\beta L = -1$. Le mode suivant est à $6{,}27 f_1$.

## En pratique

La console est le cas le plus souple : à longueur égale, sa première fréquence est 6,3 fois plus basse que celle de la poutre bi-encastrée. Une antenne, un tuyau en porte-à-faux ou une pale suivent ce modèle en première approche.

## Reference

R. D. Blevins, *Formulas for Natural Frequency and Mode Shape*, Krieger.

## Verification

```python
import numpy as np
from scipy.optimize import brentq
b1 = brentq(lambda b: np.cosh(b)*np.cos(b) + 1, 1, 3)
L, h, E, rho = 0.5, 5e-3, 210e9, 7800
reponse = b1**2/(2*np.pi*L**2)*np.sqrt(E*h**2/(12*rho))
```
