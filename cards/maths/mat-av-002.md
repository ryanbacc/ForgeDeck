---
schema_version: 0
id: mat-av-002
type: ordre-grandeur
domaine: maths
sous_domaine: analyse-vectorielle
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-analyse-vectorielle
tags: [Green-Ostrogradski, flux, débit volumique, monopole]
reponse: 31.42
unite: '\mathrm{cm^3/s}'
facteur: 2
---

## Enonce

Une petite sphère de rayon $a = 5\,\mathrm{cm}$ pulse dans l'eau. Sa surface vibre radialement, avec une vitesse d'amplitude $v_0 = 1\,\mathrm{mm/s}$, uniforme sur toute la sphère.

## Question

Quel est l'ordre de grandeur de l'amplitude du débit volumique de la source, en $\mathrm{cm^3/s}$ ?

## Formule

$$Q = \oint_S \mathbf{v}\cdot\mathbf{n}\,\mathrm{d}S$$

$$Q = 4\pi a^2 v_0$$

## Explication

Le débit est le flux de la vitesse à travers la surface. La vitesse est normale et uniforme : le flux vaut aire fois vitesse.

$Q = 4\pi \times (0{,}05)^2 \times 10^{-3} = 3{,}1 \times 10^{-5}\,\mathrm{m^3/s}$, soit environ $31\,\mathrm{cm^3/s}$.

Par Green-Ostrogradski, ce flux égale l'intégrale de $\mathrm{div}\,\mathbf{v}$ dans le volume. Ce débit est le terme source de l'équation des ondes. On peut donc remplacer la sphère par un monopole ponctuel.

## En pratique

Seul le débit compte pour une source compacte ($ka \ll 1$). Une forme quelconque qui déplace le même volume rayonne la même pression en champ lointain.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*, 3e éd.

## Verification

```python
import math
a, v0 = 0.05, 1e-3
reponse = 4 * math.pi * a**2 * v0 * 1e6
```
