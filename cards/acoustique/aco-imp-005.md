---
schema_version: 0
id: aco-imp-005
type: qcm
domaine: acoustique
sous_domaine: impedance
notions: [1]
niveau: 2
statut: brouillon
symboles: {rho: fluide, t: temps, p: pression, x: position, f: profil, c: son, "f'": derivee, u: vitesse}
cours: cours-ondes-planes
tags: [onde régressive, signe, équation d'Euler]
choix:
  - texte: '$p = -\rho c\, u_x$'
    correct: true
  - texte: '$p = \rho c\, u_x$'
    pourquoi: "C'est la relation de l'onde qui va vers les x croissants."
  - texte: '$p = j\rho c\, u_x$'
    pourquoi: Une onde plane progressive n'a pas de déphasage entre p et u. Un terme en j apparaît en champ proche ou en onde stationnaire.
  - texte: '$p = \rho c\, |u_x|$'
    pourquoi: La pression change de signe au cours d'une période. Elle ne peut pas suivre un module.
---

## Enonce

Une onde plane progresse vers les $x$ **décroissants** : $p = f(t + x/c)$. On note $u_x$ la composante de la vitesse particulaire selon $+x$.

## Question

Quelle relation lie $p$ et $u_x$ ?

## Formule

$$\rho\frac{\partial u_x}{\partial t} = -\frac{\partial p}{\partial x}$$

## Explication

Avec $p = f(t + x/c)$, on a $\partial p/\partial x = f'/c$. L'équation d'Euler donne $\rho\,\partial u_x/\partial t = -f'/c$, donc $u_x = -p/(\rho c)$. Une surpression pousse les particules dans le sens de propagation, ici vers $-x$. La relation $p = \rho c\,u$ reste vraie si on projette $u$ sur le sens de propagation.

## En pratique

Dans un tube de Kundt, ondes aller et retour se superposent. Le rapport $p/u_x$ n'est égal à $\rho c$ que si l'onde réfléchie est nulle. La méthode à deux microphones sépare les deux ondes avec ces signes.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
rho, c = 1.2, 343.0
x, t, h = 0.3, 1e-3, 1e-7
f = lambda s: np.sin(2 * np.pi * 500 * s)
p = lambda x, t: f(t + x / c)
dpdx = (p(x + h, t) - p(x - h, t)) / (2 * h)
dudt = -dpdx / rho
dpdt = (p(x, t + h) - p(x, t - h)) / (2 * h)
assert abs(dudt + dpdt / (rho * c)) < 1e-3 * abs(dpdt / (rho * c))
correct = 0
```
