---
schema_version: 0
id: mat-alg-005
type: code
mode: sortie
langage: python
domaine: maths
sous_domaine: algebre-lineaire
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-algebre-edp
tags: [lstsq, droite de régression]
sortie: '2.0 1.0'
---

## Enonce

On ajuste une droite $y = a\,x + b$ sur quatre points avec `numpy`.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
x = np.array([0, 1, 2, 3.])
y = np.array([1, 3, 5, 7.])
A = np.c_[x, np.ones(4)]
(a, b), *_ = np.linalg.lstsq(A, y)
print(round(a, 2), round(b, 2))
```

## Formule

$$\begin{pmatrix} x & 1 \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix} \approx y$$

## Explication

Les points sont exactement sur $y = 2x + 1$. Les moindres carrés retrouvent $a = 2$, $b = 1$, avec un résidu nul.

La colonne de 1 dans $A$ porte l'ordonnée à l'origine. Sans elle, on forcerait la droite à passer par 0.

## En pratique

`lstsq` résout par décomposition en valeurs singulières : c'est plus stable que de former $A^TA$.

## Reference

Documentation NumPy, `numpy.linalg.lstsq`.
