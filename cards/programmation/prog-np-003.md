---
schema_version: 0
id: prog-np-003
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: numpy
notions: [3]
niveau: 2
statut: brouillon
cours: cours-numpy
tags: [int16, débordement, données brutes]
sortie: '[-5536]'
---

## Enonce

Des échantillons bruts d'un convertisseur arrivent en `int16`. On applique un gain de 2.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
x = np.array([30000], np.int16)
print(x * 2)
```

## Formule

$$60\,000 - 65\,536 = -5536$$

## Explication

Le résultat reste en `int16`, dont le maximum est 32 767. 60 000 déborde et revient par le bas : $60\,000 - 2^{16} = -5536$.

NumPy ne lève ni erreur ni avertissement pour un calcul sur tableau.

## En pratique

Convertis d'abord : `x.astype(np.float64) * 2`. Un débordement crée des pics aberrants qui polluent tout le spectre.

## Reference

Documentation NumPy, *Data types*.
