---
schema_version: 0
id: prog-alg-003
type: numerique
domaine: programmation
sous_domaine: algorithmes
notions: [3]
niveau: 1
statut: brouillon
symboles: {'N': nombre}
cours: cours-python
tags: [recherche dichotomique, logarithme, bisect]
graphe: {y: log2(N), x: [N, 10, 1000000000.0, nombre d'éléments N, log], axe: comparaisons, en: 1000000}
reponse: 20
unite: ''
tolerance: 1%
---

## Enonce

On cherche une valeur dans une liste triée d'un million d'éléments, par dichotomie (`bisect`).

## Question

Combien de comparaisons faut-il au plus ?

## Formule

$$n_\mathrm{comp} = \lceil \log_2 N \rceil$$

## Explication

Chaque comparaison divise l'intervalle par deux. $\log_2 10^6 = 19{,}9$, donc 20 comparaisons.

Une recherche linéaire en demanderait jusqu'à un million.

## En pratique

`np.searchsorted` fait la même chose sur un tableau trié, pour beaucoup de valeurs à la fois. Pratique pour retrouver les indices de fréquences dans un spectre.

## Reference

Cormen, Leiserson, Rivest, Stein, *Introduction to Algorithms*, 4e éd.

## Verification

```python
import math
reponse = math.ceil(math.log2(1e6))
```
