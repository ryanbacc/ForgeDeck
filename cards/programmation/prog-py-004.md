---
schema_version: 0
id: prog-py-004
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: python
notions: [3]
niveau: 1
statut: brouillon
cours: cours-python
tags: [générateur, épuisement, itérateur]
sortie: '14 0'
---

## Enonce

On fait deux sommes sur la même expression génératrice.

## Question

Qu'affiche ce code ?

## Code

```python
g = (x * x for x in range(4))
print(sum(g), sum(g))
```

## Formule

$$0 + 1 + 4 + 9 = 14$$

## Explication

La première somme parcourt le générateur jusqu'au bout : 14. Le générateur est alors épuisé. La seconde somme ne reçoit aucune valeur : 0.

Une liste `[x * x for x in range(4)]` donnerait `14 14`.

## En pratique

Un générateur économise la mémoire pour un gros fichier de mesure lu bloc par bloc. Mais il ne se relit pas : recrée-le, ou passe par une liste.

## Reference

Documentation Python, *Generator expressions*.
