---
schema_version: 0
id: prog-num-005
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: numerique
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-calcul-numerique
tags: [méthode des trapèzes, intégration numérique]
sortie: '1.57'
---

## Enonce

On intègre $\sin x$ entre 0 et $\pi$ par la méthode des trapèzes, avec très peu de points. La valeur exacte vaut 2.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
x = np.linspace(0, np.pi, 3)
I = np.trapezoid(np.sin(x), x)
print(round(I, 2))
```

## Formule

$$I \approx h\left(\frac{y_0}{2} + y_1 + \frac{y_2}{2}\right)$$

## Explication

Trois points : $0$, $\pi/2$, $\pi$. Valeurs : 0, 1, 0. Pas $h = \pi/2$.

$I = (\pi/2)(0 + 1 + 0) = 1{,}57$. L'erreur de 21 % vient du pas trop grand. Elle décroît en $h^2$.

## En pratique

Avec 101 points, l'erreur tombe sous $2\cdot10^{-4}$. `scipy.integrate.simpson` converge en $h^4$.

## Reference

Documentation NumPy, `numpy.trapezoid`.
