---
schema_version: 0
id: aco-db-005
type: code
mode: bug
langage: python
domaine: acoustique
sous_domaine: decibels
notions: [4]
niveau: 1
statut: brouillon
symboles: {'N': nombre, L_i: niveau}
cours: cours-decibels
tags: [niveau équivalent, Leq, moyenne énergétique]
ligne_bug: 4
---

## Enonce

On mesure le niveau de bruit sur quatre quarts d'heure. On veut le niveau équivalent $L_\mathrm{eq}$ sur l'heure. Le code affiche environ 8,1 dB au lieu d'environ 74 dB.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
# un niveau par quart d'heure
L = np.array([60, 60, 60, 80])
Leq = 10*np.log10(np.mean(L/10))
print(round(Leq, 1))
```

## Formule

$$L_\mathrm{eq} = 10\log_{10}\left(\frac1N\sum 10^{L_i/10}\right)$$

## Explication

La ligne 4 moyenne `L/10` au lieu de `10**(L/10)`. Il faut moyenner les énergies, pas les niveaux.

Corrigé : `np.mean(10**(L/10))`, ce qui donne $74{,}1\,\mathrm{dB}$. Le quart d'heure à 80 dB domine l'heure entière.

## En pratique

Un $L_\mathrm{eq}$ est très sensible aux pics. Réduire l'événement le plus bruyant est souvent l'action la plus efficace.

## Reference

ISO 1996-1, *Description, mesurage et évaluation du bruit de l'environnement*.
