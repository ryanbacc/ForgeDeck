---
schema_version: 0
id: prog-py-002
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: python
notions: [4]
niveau: 2
statut: brouillon
tags: [copie superficielle, liste de listes]
sortie: '5 3'
---

## Enonce

On copie une liste de listes de deux façons, puis on modifie un élément.

## Question

Qu'affiche ce code ?

## Code

```python
import copy
a = [[0, 0], [0, 0]]
b = copy.copy(a)
b[0][0] = 5
c = [[0] * 2] * 2
c[0][1] = 3
print(a[0][0], c[1][1])
```

## Formule

$$\texttt{copy.copy} \ne \texttt{copy.deepcopy}$$

## Explication

`copy.copy` copie la liste extérieure, mais pas les listes intérieures. `b[0]` est le même objet que `a[0]` : `a[0][0]` vaut 5.

`[[0] * 2] * 2` répète **la même** liste intérieure deux fois. Modifier `c[0]` modifie aussi `c[1]` : `c[1][1]` vaut 3.

## En pratique

Pour une grille, utilise `[[0] * 2 for _ in range(2)]`, ou mieux un tableau NumPy.

## Reference

Documentation Python, module `copy`.
