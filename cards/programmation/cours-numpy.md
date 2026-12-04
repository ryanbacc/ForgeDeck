---
schema_version: 0
id: cours-numpy
type: cours
titre: NumPy
domaine: programmation
sous_domaine: numpy
niveau: 1
statut: brouillon
---

## Broadcasting

1. On aligne les formes par la droite.
2. Deux dimensions sont compatibles si elles sont égales ou si l'une vaut 1.
3. `(3,)` + `(4, 1)` donne `(4, 3)`.

## Vues et copies

1. Le découpage simple (`x[1:3]`) rend une **vue** : écrire dedans modifie `x`.
2. L'indexation avancée (liste, tableau, masque booléen) rend une **copie**.
3. `np.shares_memory(a, b)` lève le doute.

## Types

1. Les entiers de taille fixe débordent sans erreur : `int16` va de −32768 à 32767.
2. `float32` : environ 7 chiffres significatifs. `float64` : environ 16.
3. Les données de convertisseur arrivent souvent en `int16` ou `int32` : convertir en `float64` avant tout calcul.

## Vectorisation

1. Une opération NumPy boucle en C : souvent 10 à 100 fois plus rapide qu'une boucle Python.
2. `np.vectorize` est une commodité d'écriture. Il boucle en Python : il n'accélère rien.
