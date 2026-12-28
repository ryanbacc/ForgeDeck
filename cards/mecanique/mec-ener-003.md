---
schema_version: 0
id: mec-ener-003
type: code
mode: sortie
langage: python
domaine: mecanique
sous_domaine: energie
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-energie
tags: [Rayleigh, console, fréquence propre]
sortie: '3.57 3.52'
---

## Enonce

On estime la première pulsation propre d'une console uniforme par la méthode de Rayleigh. Forme choisie : la déformée statique sous force en bout, $w = x^2(3-x)$, avec $L = 1$. On compare au coefficient exact $1{,}875^2$. Pulsation en unités de $\sqrt{EI/(mL^4)}$.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
x = np.linspace(0, 1, 100001)
w = x**2 * (3 - x)
d2 = 6 - 6*x
U = (d2**2).mean()
T = (w**2).mean()
print(round(np.sqrt(U / T), 2),
      round(1.875**2, 2))
```

## Formule

$$\omega^2 \approx \frac{\int EI\,(w'')^2\,dx}{\int m\,w^2\,dx}$$

## Explication

$w'' = 6 - 6x$. Sur une grille régulière, la moyenne approche l'intégrale sur $[0, 1]$.

$\int (w'')^2 = 12$ et $\int w^2 = 33/35$. Donc $\omega = \sqrt{140/11} = 3{,}567$.

Valeur exacte : $1{,}875^2 = 3{,}516$. Rayleigh surestime de 1,5 %, comme prévu : le quotient est toujours un majorant.

## En pratique

Une forme simple et admissible suffit pour quelques pour cent. C'est une vérification rapide d'un calcul éléments finis.

## Reference

Géradin, Rixen, *Mechanical Vibrations: Theory and Application to Structural Dynamics*.
