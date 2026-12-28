---
schema_version: 0
id: prog-num-001
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: numerique
notions: [1]
niveau: 2
statut: brouillon
symboles: {x: nombre}
tags: [annulation catastrophique, flottants, cosinus]
sortie: '0.0 0.5'
---

## Enonce

On calcule $(1 - \cos x)/x^2$ pour un petit $x$, de deux façons mathématiquement égales. La limite exacte vaut $1/2$.

## Question

Qu'affiche ce code ?

## Code

```python
import math
x = 1e-8
a = (1 - math.cos(x)) / x**2
b = 2 * math.sin(x / 2)**2 / x**2
print(a, round(b, 3))
```

## Formule

$$1 - \cos x = 2\sin^2\frac{x}{2}$$

## Explication

$\cos(10^{-8}) = 1 - 5\cdot10^{-17}$. L'écart est sous l'epsilon machine ($2{,}2\cdot10^{-16}$) : le résultat arrondi vaut exactement 1. Donc `a = 0.0`.

La forme en sinus évite la soustraction de deux nombres proches : `b = 0.5`.

## En pratique

Même piège pour $\sqrt{1 + x} - 1$ ou $e^x - 1$. Utilise `math.expm1`, `math.log1p`, ou réécris la formule.

## Reference

Higham, *Accuracy and Stability of Numerical Algorithms*, 2e éd.
