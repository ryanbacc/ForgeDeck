---
schema_version: 0
id: cours-python
type: cours
titre: Python avancé et algorithmes
domaine: programmation
sous_domaine: python
niveau: 1
statut: brouillon
symboles: {'n': taille, varphi: or}
---

## Portée et fermetures

1. Règle LEGB : local, englobant, global, natif.
2. Une fermeture capture la **variable**, pas sa valeur. Elle lit la valeur au moment de l'appel.
3. Astuce : `lambda i=i: i` fige la valeur par argument par défaut.

## Itérateurs et générateurs

1. Un générateur produit ses valeurs une à une. Il s'épuise après un parcours.
2. Un décorateur est une fonction qui prend une fonction et en rend une autre.
3. `functools.wraps` garde le nom et la documentation de la fonction décorée.

## Complexité

1. `x in liste` : $O(n)$. `x in ensemble` ou `dict` : $O(1)$ en moyenne.
2. Recherche dichotomique dans une liste triée : $O(\log n)$.
3. Tas (`heapq`) : ajout et retrait du minimum en $O(\log n)$.

## Programmation dynamique

1. On découpe en sous-problèmes qui se recoupent, et on mémorise leurs résultats.
2. `functools.lru_cache` (ou `cache`) mémorise automatiquement.
3. Fibonacci naïf : $O(\varphi^n)$ appels. Avec mémoire : $O(n)$.
