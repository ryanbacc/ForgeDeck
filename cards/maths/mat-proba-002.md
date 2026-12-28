---
schema_version: 0
id: mat-proba-002
type: numerique
domaine: maths
sous_domaine: probabilites
notions: [1]
niveau: 1
statut: brouillon
symboles: {sigma: ecart, sigma_1: ecart, sigma_2: ecart}
tags: [variance, somme de variables indépendantes, écart-type]
graphe: {y: sqrt(a**2+b**2), x: [b, 0, 10, deuxième écart-type], p: [a, 0, 10, 3, premier écart-type], axe: écart-type somme, en: 4}
reponse: 5
unite: ''
tolerance: 1%
---

## Enonce

Deux erreurs aléatoires indépendantes s'ajoutent. Leurs écarts-types valent 3 et 4 (même unité).

## Question

Quel est l'écart-type de leur somme ?

## Formule

$$\sigma^2 = \sigma_1^2 + \sigma_2^2$$

## Explication

Pour des variables indépendantes, les **variances** s'ajoutent. $\sigma = \sqrt{9 + 16} = 5$.

Additionner les écarts-types (7) surestime l'erreur. Ce serait vrai seulement pour des erreurs parfaitement corrélées.

## En pratique

C'est la règle d'un budget d'incertitude : la plus grande composante domine. Réduire une petite composante ne sert presque à rien.

## Reference

JCGM 100:2008, *Guide pour l'expression de l'incertitude de mesure* (GUM).

## Verification

```python
reponse = (3**2 + 4**2)**0.5
```
