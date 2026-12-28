---
schema_version: 0
id: aco-gr-007
type: qcm
domaine: acoustique
sous_domaine: grandeurs
notions: [2]
niveau: 1
statut: brouillon
symboles: {p: pression, rho: fluide, c: son, u: vitesse, xi: deplacement, t: temps}
cle: true
cours: cours-grandeurs
tags: [déplacement particulaire, vitesse particulaire, quadrature, onde plane]
widget_verso: onde-plane
choix:
  - texte: Aux maxima de pression (compressions)
    pourquoi: "C'est là que la vitesse particulaire est maximale. Le déplacement y est nul : les voisins arrivent des deux côtés."
  - texte: Aux minima de pression (détentes)
    pourquoi: "La vitesse y est maximale vers l'arrière. Le déplacement y est nul, comme aux compressions."
  - texte: Là où la pression est nulle
    correct: true
  - texte: Partout, avec la même amplitude au même instant
    pourquoi: "L'amplitude est la même partout, mais pas la valeur instantanée : le déplacement varie le long de l'onde."
---

## Enonce

Une onde plane sinusoïdale progresse dans l'air. On regarde l'onde à un instant donné.

## Question

Où le déplacement particulaire est-il maximal ?

## Formule

$$p = \rho c\, u$$

$$u = \frac{\partial \xi}{\partial t}$$

## Explication

Dans une onde progressive, $p$ et $u$ sont en phase. Le déplacement $\xi$ est l'intégrale de $u$ : il est en quadrature, décalé d'un quart de longueur d'onde. Il est donc maximal là où $p$ et $u$ sont nuls. Autre lecture : une compression se forme là où les particules voisines se rapprochent. Le point central de la compression ne bouge pas à cet instant.

## En pratique

Un capteur de vitesse et un capteur de pression voient le même signal en onde plane. Un capteur de déplacement le voit décalé de $90{}^\circ$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
x = np.linspace(0, 1, 1001)
k = 2 * np.pi
p = np.cos(k * x)        # p et u en phase
xi = -np.sin(k * x)      # xi en quadrature
i = np.argmax(abs(xi))
assert abs(p[i]) < 1e-2
correct = 2
```
