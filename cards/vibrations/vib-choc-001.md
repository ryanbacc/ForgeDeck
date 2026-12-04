---
schema_version: 0
id: vib-choc-001
type: code
mode: sortie
langage: python
domaine: vibrations
sous_domaine: chocs
notions: [1]
niveau: 1
statut: brouillon
cours: cours-chocs
tags: [réponse impulsionnelle, impulsion, déplacement maximal]
sortie: '1.59'
---

## Enonce

Un oscillateur non amorti de masse $2\,\mathrm{kg}$ et de fréquence propre $50\,\mathrm{Hz}$ reçoit une impulsion brève de $1\,\mathrm{N{\cdot}s}$. Le code trace sa réponse et affiche le déplacement maximal en mm.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
m, f, I = 2.0, 50.0, 1.0
w = 2*np.pi*f
t = np.linspace(0, 0.05, 50001)
x = I/(m*w)*np.sin(w*t)
print(round(1000*x.max(), 2))
```

## Formule

$$x_\mathrm{max} = \frac{I}{m\,\omega_0}$$

## Explication

L'impulsion donne une vitesse initiale $v_0 = I/m = 0{,}5\,\mathrm{m/s}$. La masse oscille ensuite librement.

$x_\mathrm{max} = v_0/\omega_0 = 0{,}5/314{,}2 = 1{,}59\,\mathrm{mm}$.

La grille de 0 à 50 ms couvre 2,5 périodes : le maximum est bien atteint.

## En pratique

Ce modèle vaut si le choc dure nettement moins qu'un quart de période, ici 5 ms. Au-delà, il faut le profil du choc.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 6e éd.
