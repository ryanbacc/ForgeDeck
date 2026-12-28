---
schema_version: 0
id: vib-cont-013
type: code
mode: bug
langage: python
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 2
statut: brouillon
symboles: {E: young, I: quadratique, rho: solide, A: section}
cours: cours-continus
tags: [poutre bi-appuyée, pulsation, fréquence]
schema: [poutre, appuye-appuye, aucune, poutre en acier, 2 m]
ligne_bug: 11
---

## Enonce

Ce code calcule la première fréquence propre, en hertz, d'une poutre en acier bi-appuyée de $2\,\mathrm{m}$. Il affiche `37.0`. Un essai au marteau mesure $5{,}9\,\mathrm{Hz}$.

## Question

Touche la ligne qui contient le bug.

## Code

```python
import numpy as np

E, rho = 210e9, 7800
L, b, h = 2.0, 0.05, 0.01
I = b * h**3 / 12
A = b * h
c = np.sqrt(E * I / (rho * A))

def f_n(n):
    beta = n * np.pi / L
    return beta**2 * c

print(round(f_n(1), 1))
```

## Formule

$$\omega_n = \beta_n^2\sqrt{\frac{EI}{\rho A}}$$

$$f_n = \frac{\omega_n}{2\pi}$$

## Explication

$\beta_n^2\sqrt{EI/(\rho A)}$ est une **pulsation**, en $\mathrm{rad/s}$. La fonction la renvoie comme une fréquence.

Il faut diviser par $2\pi$ : `return beta**2 * c / (2 * np.pi)`. On obtient $5{,}9\,\mathrm{Hz}$, ce que donne l'essai.

Un rapport de $6{,}28$ entre calcul et mesure signale presque toujours cette confusion.

## En pratique

Nommer les variables `omega` et `f` évite le piège. Un contrôle d'unités, ou un cas test connu, l'attrape tout de suite.

## Reference

S. S. Rao, *Mechanical Vibrations*, Pearson.
