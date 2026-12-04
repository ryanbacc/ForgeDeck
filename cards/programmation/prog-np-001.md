---
schema_version: 0
id: prog-np-001
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: numpy
notions: [1]
niveau: 1
statut: brouillon
cours: cours-numpy
tags: [broadcasting, forme]
sortie: '(4, 3)'
---

## Enonce

On additionne deux tableaux de formes différentes.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
a = np.arange(3)
b = np.arange(4).reshape(4, 1)
print((a + b).shape)
```

## Formule

$$(3) \to (1, 3)$$

$$(1, 3) + (4, 1) \to (4, 3)$$

## Explication

NumPy aligne les formes par la droite. `a` devient `(1, 3)`. Chaque dimension égale à 1 est étirée : le résultat est `(4, 3)`.

Chaque élément vaut `a[j] + b[i]` : c'est une table d'addition.

## En pratique

C'est la façon rapide de calculer une grille, par exemple une FRF pour plusieurs fréquences et plusieurs amortissements, sans boucle.

## Reference

Documentation NumPy, *Broadcasting*.
