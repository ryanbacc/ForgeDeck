---
schema_version: 0
id: prog-np-004
type: qcm
domaine: programmation
sous_domaine: numpy
notions: [4]
niveau: 2
statut: brouillon
symboles: {'N': nombre}
cours: cours-numpy
tags: [vectorisation, np.vectorize, performance]
choix:
  - texte: Presque rien, car np.vectorize boucle en Python
    correct: true
  - texte: Environ 100 fois plus vite, comme une ufunc
    pourquoi: "np.vectorize appelle la fonction Python élément par élément."
  - texte: Le calcul part sur plusieurs cœurs
    pourquoi: np.vectorize ne parallélise rien.
  - texte: La fonction est compilée à la volée
    pourquoi: "C'est le rôle de Numba, pas de np.vectorize."
---

## Enonce

Une fonction Python `f(x)` contient un `if` et ne s'applique qu'à un scalaire. On l'applique à un million de valeurs avec `np.vectorize(f)(x)`.

## Question

Qu'a-t-on gagné en vitesse par rapport à une boucle `for` ?

## Formule

$$\text{coût} \approx N \times \text{coût d'un appel Python}$$

## Explication

`np.vectorize` rend la fonction compatible avec les tableaux et le broadcasting. Mais elle appelle `f` une fois par élément, en Python.

Pour accélérer, il faut réécrire avec des opérations NumPy : `np.where(x > 0, a, b)` remplace le `if`.

## En pratique

Si la logique ne se vectorise pas, Numba (`@njit`) compile la boucle et donne souvent un gain de 100.

## Reference

Documentation NumPy, `numpy.vectorize`.
