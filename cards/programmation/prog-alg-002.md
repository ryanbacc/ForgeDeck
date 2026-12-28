---
schema_version: 0
id: prog-alg-002
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: algorithmes
notions: [2]
niveau: 1
statut: brouillon
symboles: {h: tas}
cours: cours-python
tags: [tas, heapq, file de priorité]
sortie: '1 2'
---

## Enonce

On utilise le module `heapq` comme file de priorité.

## Question

Qu'affiche ce code ?

## Code

```python
import heapq
h = []
for x in [5, 1, 4, 2]:
    heapq.heappush(h, x)
print(heapq.heappop(h), h[0])
```

## Formule

$$h[0] = \min(h)$$

## Explication

`heapq` maintient un tas min : le plus petit élément est toujours en `h[0]`. `heappop` retire 1. Le nouveau minimum, 2, remonte en tête.

Le reste de la liste n'est pas trié : seule la tête est garantie.

## En pratique

Pour garder les 10 plus fortes raies d'un spectre sans tout trier : `heapq.nlargest(10, ...)`.

## Reference

Documentation Python, module `heapq`.
