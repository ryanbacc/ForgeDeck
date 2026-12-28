---
schema_version: 0
id: mec-ef-010
type: numerique
domaine: mecanique
sous_domaine: elements-finis
notions: [7, 2]
niveau: 1
statut: brouillon
masque: true
cours: cours-ef-gauss
tags: [quadrature de Gauss, jacobien, intégration numérique]
reponse: 18.667
unite: ''
tolerance: 1%
---

## Enonce

On calcule $\int_2^4 x^2\,dx$ avec la quadrature de Gauss à 2 points. Sur $[-1, 1]$, les points sont $\xi = \pm 1/\sqrt3$ et les poids valent 1.

## Question

Quelle valeur donne la quadrature ?

## Formule

$$x = 3 + \xi, \quad J = 1$$

$$I \approx J\sum_i w_i\,f(x_i)$$

## Explication

Le segment $[2, 4]$ a pour milieu 3 et pour demi-longueur 1 : $x = 3 + \xi$, $J = 1$. Les points réels sont $x \approx 2{,}423$ et $3{,}577$. La somme vaut $5{,}87 + 12{,}80 \approx 18{,}67$. C'est la valeur exacte $56/3$ : 2 points intègrent exactement un polynôme jusqu'au degré 3.

## En pratique

Oublier le jacobien est une erreur classique dans un code EF fait maison. Sur un élément de longueur $h$, il vaut $h/2$.

## Reference

O. C. Zienkiewicz, R. L. Taylor, *The Finite Element Method*, Butterworth-Heinemann.

## Verification

```python
import math
g = 1/math.sqrt(3)
reponse = (3 - g)**2 + (3 + g)**2
assert abs(reponse - 56/3) < 1e-9
```
