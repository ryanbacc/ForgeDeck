---
schema_version: 0
id: mat-alg-001
type: numerique
domaine: maths
sous_domaine: algebre-lineaire
notions: [1]
niveau: 1
statut: brouillon
symboles: {A: matrice, lambda: propre, I: identite}
cours: cours-algebre-edp
tags: [valeurs propres, matrice 2x2, polynôme caractéristique]
reponse: 3
unite: ''
tolerance: 1%
---

## Enonce

On considère la matrice $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.

## Question

Quelle est sa plus grande valeur propre ?

## Formule

$$\det(A - \lambda I) = (2 - \lambda)^2 - 1 = 0$$

## Explication

$(2 - \lambda)^2 = 1$ donne $\lambda = 1$ ou $\lambda = 3$.

Vecteurs propres : $(1, 1)$ pour 3, $(1, -1)$ pour 1. Ils sont orthogonaux, car $A$ est symétrique.

Contrôle rapide : somme = trace = 4, produit = déterminant = 3.

## En pratique

Ce sont les deux modes de deux masses égales couplées : en phase et en opposition de phase.

## Reference

Strang, *Introduction to Linear Algebra*, 5e éd.

## Verification

```python
import numpy as np
reponse = np.linalg.eigvalsh([[2, 1], [1, 2]]).max()
```
