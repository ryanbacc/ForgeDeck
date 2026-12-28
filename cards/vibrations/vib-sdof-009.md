---
schema_version: 0
id: vib-sdof-009
type: code
mode: bug
langage: python
domaine: vibrations
sous_domaine: sdof
notions: [2]
niveau: 2
statut: brouillon
symboles: {varphi: phase, zeta: amortissement, r: rapport}
cours: cours-sdof
tags: [phase, FRF, arctan2]
ligne_bug: 7
---

## Enonce

Cette fonction doit renvoyer la phase du déplacement d'un oscillateur, de 0° à −180°. Au-dessus de la résonance, elle renvoie de petites valeurs **positives**.

## Question

Touche la ligne qui contient le bug.

## Code

```python
import numpy as np

def phase_deg(f, f0, zeta):
    r = f / f0
    num = 2 * zeta * r
    den = 1 - r**2
    phi = np.arctan(num / den)
    return -np.degrees(phi)
```

## Formule

$$\varphi = -\operatorname{atan2}\!\left(2\zeta r,\; 1 - r^2\right)$$

## Explication

`arctan` ne voit que le rapport : il renvoie une valeur entre −90° et +90°. Pour $r > 1$, le dénominateur est négatif et l'angle réel est dans le deuxième quadrant. `np.arctan2(num, den)` utilise les signes des deux arguments : la phase passe bien de 0 à −180°, avec −90° à la résonance.

À $r = 2$, $\zeta = 0{,}05$ : le code faux donne $+3{,}8^\circ$, le bon $-176{,}2^\circ$.

## En pratique

Même piège pour la phase d'une FRF mesurée : utiliser `np.angle(H)` ou `arctan2`, puis `np.unwrap` pour un tracé continu.

## Reference

Documentation NumPy, `numpy.arctan2`.

## Verification

```python
import numpy as np
r, z = 2.0, 0.05
faux = -np.degrees(np.arctan(2*z*r/(1 - r**2)))
juste = -np.degrees(np.arctan2(2*z*r, 1 - r**2))
assert faux > 0 and round(juste, 1) == -176.2
```
