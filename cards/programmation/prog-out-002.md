---
schema_version: 0
id: prog-out-002
type: numerique
domaine: programmation
sous_domaine: outils
notions: [1]
niveau: 1
statut: brouillon
symboles: {'n': essais, 'N': nombre}
cours: cours-outils
tags: [git bisect, dichotomie, régression]
graphe: {y: log2(N), x: [N, 2, 10000, nombre de commits N, log], axe: essais, en: 200}
reponse: 8
unite: ''
tolerance: 2%
---

## Enonce

Un test de non-régression passait il y a 200 commits. Il échoue aujourd'hui. On lance `git bisect` entre ces deux commits.

## Question

Combien de commits faut-il tester au plus pour trouver le fautif ?

## Formule

$$n = \lceil \log_2 N \rceil$$

## Explication

Chaque test coupe l'intervalle en deux. Après $n$ tests, il reste $200/2^n$ candidats.

$2^7 = 128 < 200 \le 2^8 = 256$. Il faut donc 8 tests au plus.

## En pratique

`git bisect run pytest tests/test_x.py` automatise la recherche. Cela suppose des commits qui compilent et un test rapide.

## Reference

Chacon, Straub, *Pro Git*, 2e éd.

## Verification

```python
import math
reponse = math.ceil(math.log2(200))
```
