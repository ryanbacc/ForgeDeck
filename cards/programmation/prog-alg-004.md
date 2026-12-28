---
schema_version: 0
id: prog-alg-004
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: algorithmes
notions: [4]
niveau: 2
statut: brouillon
symboles: {varphi: or, 'n': "rang dans la suite de Fibonacci"}
cours: cours-python
tags: [mémoïsation, lru_cache, Fibonacci]
sortie: '23416728348467685'
---

## Enonce

On calcule le 80e terme de Fibonacci avec une fonction récursive mémoïsée.

## Question

Qu'affiche ce code ? (Bonus : combien de temps faudrait-il sans le cache ?)

## Code

```python
from functools import lru_cache

@lru_cache(None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(80))
```

## Formule

$$F_{80} = 23\,416\,728\,348\,467\,685$$

## Explication

Le cache stocke chaque `fib(k)` au premier calcul. Il y a 81 calculs distincts : le résultat est immédiat.

Sans cache, le nombre d'appels croît comme $\varphi^n$ : environ $10^{17}$ pour $n = 80$. Des milliers d'années.

Les entiers Python n'ont pas de limite : pas de débordement.

## En pratique

C'est l'idée de la programmation dynamique : mémoriser les sous-problèmes communs. Elle sert aussi pour l'alignement de signaux (DTW).

## Reference

Documentation Python, `functools.lru_cache`.
