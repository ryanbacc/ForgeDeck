---
schema_version: 0
id: prog-py-001
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: python
notions: [1]
niveau: 1
statut: brouillon
tags: [argument par défaut mutable]
sortie: '[1, 2]'
---

## Enonce

Une fonction ajoute un élément à une liste, avec une liste vide par défaut.

## Question

Qu'affiche ce code ?

## Code

```python
def ajoute(x, acc=[]):
    acc.append(x)
    return acc

ajoute(1)
print(ajoute(2))
```

## Formule

$$\texttt{acc=[]} \text{ est évalué une seule fois}$$

## Explication

La valeur par défaut est créée une fois, à la définition de la fonction. Tous les appels partagent la même liste. Le premier appel y met 1, le second y ajoute 2.

## En pratique

Écris `acc=None`, puis `if acc is None: acc = []` dans le corps de la fonction.

## Reference

Documentation Python, *Default argument values*.
