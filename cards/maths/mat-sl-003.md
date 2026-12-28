---
schema_version: 0
id: mat-sl-003
type: numerique
domaine: maths
sous_domaine: systemes-lineaires
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-systemes-lineaires
tags: [Laplace, pôles, amortissement réduit]
reponse: 0.06353
unite: ''
tolerance: 1%
---

## Enonce

Une identification modale donne une paire de pôles :

$$s = -20 \pm j\,314{,}16\ \mathrm{s^{-1}}$$

## Question

Quel est l'amortissement réduit $\zeta$ du mode ?

## Formule

$$s = -\zeta\omega_0 \pm j\omega_0\sqrt{1-\zeta^2}$$

$$\omega_0 = |s|, \quad \zeta = -\mathrm{Re}(s)/|s|$$

## Explication

Le module du pôle donne la pulsation propre non amortie : $\omega_0 = \sqrt{20^2 + 314{,}16^2} = 314{,}8\,\mathrm{rad/s}$, soit $50{,}1\,\mathrm{Hz}$.

La partie réelle vaut $-\zeta\omega_0$. Donc $\zeta = 20/314{,}8 = 0{,}0635$, soit environ $6{,}4\,\%$.

La partie imaginaire est la pulsation amortie, ici exactement $2\pi \times 50\,\mathrm{Hz}$. La partie réelle négative indique un mode stable.

## En pratique

$1/|\mathrm{Re}(s)| = 50\,\mathrm{ms}$ est la constante de temps de décroissance de l'enveloppe.

## Reference

Ewins, *Modal Testing: Theory, Practice and Application*, 2e éd.

## Verification

```python
import math
re, im = -20.0, 2 * math.pi * 50
reponse = -re / math.hypot(re, im)
```
