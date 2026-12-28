---
schema_version: 0
id: mat-alg-004
type: numerique
domaine: maths
sous_domaine: algebre-lineaire
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-algebre-edp
tags: [moindres carrés, régression par l'origine]
reponse: 2.071
unite: ''
tolerance: 1%
---

## Enonce

On mesure trois points $(x, y)$ : $(1, 2)$, $(2, 3)$, $(3, 7)$. On cherche la droite $y = a\,x$ (passant par l'origine) au sens des moindres carrés.

## Question

Que vaut $a$ ?

## Formule

$$a = \frac{\sum x_i y_i}{\sum x_i^2}$$

## Explication

$\sum x_i y_i = 2 + 6 + 21 = 29$. $\sum x_i^2 = 1 + 4 + 9 = 14$. $a = 29/14 = 2{,}07$.

C'est la projection orthogonale du vecteur $\mathbf{y}$ sur la droite engendrée par $\mathbf{x}$.

## En pratique

C'est la façon de recaler une sensibilité de capteur à partir de plusieurs points d'étalonnage. Trace toujours les résidus : le point 3 s'écarte nettement.

## Reference

Strang, *Introduction to Linear Algebra*, 5e éd.

## Verification

```python
reponse = 29/14
```
