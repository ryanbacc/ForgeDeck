---
schema_version: 0
id: prog-py-005
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: python
notions: [3]
niveau: 1
statut: brouillon
cours: cours-python
tags: [décorateur, fonction d'ordre supérieur]
sortie: '8'
---

## Enonce

On décore une fonction avec un décorateur maison.

## Question

Qu'affiche ce code ?

## Code

```python
def double(f):
    def g(x):
        return 2 * f(x)
    return g

@double
def inc(x):
    return x + 1

print(inc(3))
```

## Formule

$$\texttt{inc} = \texttt{double(inc)}$$

## Explication

`@double` remplace `inc` par `double(inc)`, c'est-à-dire `g`. L'appel `inc(3)` calcule `2 * (3 + 1)` = 8.

## En pratique

Ajoute `@functools.wraps(f)` sur `g`. Sinon `inc.__name__` vaut `'g'`, ce qui gêne le débogage et la documentation.

## Reference

Documentation Python, *Function definitions*.
