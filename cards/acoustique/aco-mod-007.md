---
schema_version: 0
id: aco-mod-007
type: qcm
domaine: acoustique
sous_domaine: modes
notions: [1]
niveau: 2
statut: brouillon
symboles: {p: pression, x: position, L: longueur, f_1: mode, u: vitesse, lambda: onde}
cle: true
cours: cours-modes
tags: [onde stationnaire, nœud de pression, tuyau fermé-ouvert]
widget_verso: tuyau-modes
widget_params: {bouts: ferme-ouvert, n: 2}
choix:
  - texte: À L/2 et au bout ouvert
    pourquoi: "Des nœuds à L/2 et en L imposent L = λ/2 entre deux nœuds, donc un nœud aussi au fond. C'est un mode de tuyau ouvert-ouvert, impossible avec un fond fermé."
  - texte: À L/3 et au bout ouvert
    correct: true
  - texte: Au fond fermé et à 2L/3
    pourquoi: Le fond fermé impose une vitesse nulle, donc un ventre de pression, pas un nœud.
  - texte: À L/3 et à 2L/3
    pourquoi: "Ce sont les nœuds internes du mode 3 d'un tuyau ouvert-ouvert. Ici, il manque le nœud du bout ouvert."
---

## Enonce

Un tuyau de longueur $L$ est fermé au fond ($x = 0$) et ouvert en $x = L$. On néglige la correction de bout. Le tuyau résonne sur son deuxième mode, à $3 f_1$.

## Question

Où sont les nœuds de pression, en partant du fond ?

## Formule

$$p(x) \propto \cos\frac{3\pi x}{2L}$$

## Explication

Le fond rigide impose $u = 0$ : ventre de pression. Le bout ouvert impose $p \approx 0$ : nœud de pression. Le deuxième mode contient trois quarts de longueur d'onde : $L = 3\lambda/4$. Le cosinus s'annule en $3\pi x/(2L) = \pi/2$ et $3\pi/2$, soit $x = L/3$ et $x = L$. La vitesse particulaire a ses ventres à ces mêmes points.

## En pratique

Pour exciter un mode, placer la source sur un ventre de pression. Pour l'amortir, placer l'absorbant là où la vitesse est forte.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
L = 1.0
x = np.linspace(0, L, 30001)
p = np.cos(3 * np.pi * x / (2 * L))
s = np.sign(p)
noeuds = x[1:][s[1:] != s[:-1]]
assert abs(noeuds[0] - L / 3) < 1e-3
assert abs(p[-1]) < 1e-9
correct = 1
```
