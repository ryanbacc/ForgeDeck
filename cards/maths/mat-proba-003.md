---
schema_version: 0
id: mat-proba-003
type: numerique
domaine: maths
sous_domaine: probabilites
notions: [2]
niveau: 2
statut: brouillon
masque: true
tags: [propagation des incertitudes, intensité, incertitude relative]
reponse: 6.08
unite: '\%'
tolerance: 2%
---

## Enonce

On calcule une intensité par $I = p^2/(\rho c)$. L'incertitude relative sur $p$ vaut 3 %, celle sur $\rho c$ vaut 1 %. Les deux sont indépendantes.

## Question

Quelle est l'incertitude relative sur $I$ ?

## Formule

$$\frac{u_I}{I} = \sqrt{\left(2\,\frac{u_p}{p}\right)^2 + \left(\frac{u_{\rho c}}{\rho c}\right)^2}$$

## Explication

Pour un produit de puissances, les incertitudes relatives se combinent pondérées par l'exposant. $p$ est au carré : sa contribution double, 6 %.

$u_I/I = \sqrt{36 + 1} = 6{,}1\,\%$.

## En pratique

En dB : 6,1 % sur une intensité donne environ 0,26 dB. L'incertitude sur la pression domine : c'est elle qu'il faut soigner.

## Reference

JCGM 100:2008, *Guide pour l'expression de l'incertitude de mesure* (GUM).

## Verification

```python
reponse = ((2*3)**2 + 1**2)**0.5
```
