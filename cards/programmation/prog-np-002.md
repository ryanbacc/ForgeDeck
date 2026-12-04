---
schema_version: 0
id: prog-np-002
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: numpy
notions: [2]
niveau: 2
statut: brouillon
cours: cours-numpy
tags: [vue, copie, indexation avancée]
sortie: '[0. 7. 7. 0. 0.]'
---

## Enonce

On modifie deux extraits d'un même tableau, obtenus de deux façons.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
x = np.zeros(5)
v = x[1:3]
v[:] = 7
f = x[[0, 4]]
f[:] = 9
print(x)
```

## Formule

$$\texttt{x[1:3]} \to \text{vue}$$

$$\texttt{x[[0, 4]]} \to \text{copie}$$

## Explication

`x[1:3]` est une vue : écrire 7 dedans modifie `x`. `x[[0, 4]]` utilise une liste d'indices : c'est une copie. Écrire 9 dedans ne touche pas `x`.

Résultat : `[0. 7. 7. 0. 0.]`.

## En pratique

Pour modifier par indices, écris directement `x[[0, 4]] = 9`. Là, NumPy modifie bien `x`.

## Reference

Documentation NumPy, *Copies and views*.
