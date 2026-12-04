---
schema_version: 0
id: prog-py-003
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: python
notions: [2]
niveau: 2
statut: brouillon
cours: cours-python
tags: [fermeture, liaison tardive, lambda]
sortie: '[2, 2, 2]'
---

## Enonce

On crée trois fonctions dans une liste en compréhension, puis on les appelle.

## Question

Qu'affiche ce code ?

## Code

```python
fs = [lambda: i for i in range(3)]
print([f() for f in fs])
```

## Formule

$$\text{la fermeture lit } i \text{ à l'appel}$$

## Explication

Chaque `lambda` capture la variable `i`, pas sa valeur. À l'appel, la boucle est finie et `i` vaut 2. Les trois fonctions renvoient 2.

Correction : `lambda i=i: i`. L'argument par défaut est évalué à la création.

## En pratique

Le piège revient avec des callbacks créés en boucle, par exemple un bouton par canal de mesure. Utilise aussi `functools.partial`.

## Reference

Documentation Python, FAQ de programmation.
