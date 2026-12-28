---
schema_version: 0
id: mat-proba-004
type: code
mode: sortie
langage: python
domaine: maths
sous_domaine: probabilites
notions: [4]
niveau: 2
statut: brouillon
masque: true
tags: [intercorrélation, estimation de retard]
sortie: '25'
---

## Enonce

On estime le retard entre deux signaux par intercorrélation. `y` est une copie de `x` retardée de 25 échantillons (décalage circulaire).

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
rng = np.random.default_rng(0)
x = rng.standard_normal(1000)
y = np.roll(x, 25)
c = np.correlate(y, x, "full")
print(np.argmax(c) - (len(x) - 1))
```

## Formule

$$R_{xy}(\tau) = \sum_n y[n]\, x[n - \tau]$$

## Explication

L'intercorrélation est maximale quand on décale `x` du retard de `y`. En mode `full`, l'indice central $N - 1$ correspond au décalage nul. Le pic est 25 indices plus loin : le code affiche 25.

Un bruit blanc donne un pic très net. Un signal à bande étroite donnerait un pic large et ambigu.

## En pratique

C'est la base de la localisation de sources (différence de temps d'arrivée) et de l'alignement de voies de mesure. Pour de longs signaux, utilise `scipy.signal.correlate`, qui passe par la FFT.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.
