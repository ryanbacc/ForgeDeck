---
schema_version: 0
id: mat-cplx-005
type: numerique
domaine: maths
sous_domaine: complexes
notions: [2]
niveau: 1
statut: brouillon
symboles: {x: signal, Delta f: ecart, t: temps, f_2: signal, f_1: signal, omega_1: signal}
cours: cours-complexes
tags: [battements, somme de sinusoïdes, enveloppe]
widget_verso: battements
reponse: 0.25
unite: '\mathrm{s}'
tolerance: 1%
parametres:
  f1: [440, 100, 1000, 50]
  df: [4, 2, 5, 0.5]
---

## Enonce

Deux sources sonnent ensemble avec la même amplitude. Le signal vaut $x(t) = \cos(2\pi \cdot [[f1]]\,t) + \cos(2\pi \cdot [[f2]]\,t)$.

## Question

Quelle est la période des battements que l'on entend, en secondes ?

## Formule

$$x = 2\cos(\pi\Delta f\,t)\cos(2\pi \bar f\,t)$$

$$T_b = \frac{1}{|f_2 - f_1|}$$

## Explication

En notation complexe, $x = \mathrm{Re}\left[e^{j\omega_1 t}(1 + e^{j\Delta\omega t})\right]$. Le second phaseur tourne lentement par rapport au premier. La somme passe par $2$ (en phase) puis par $0$ (en opposition).

On entend un son à $\bar f = [[fm]]\,\mathrm{Hz}$ dont l'enveloppe $|2\cos(\pi \Delta f\, t)|$ a pour période $1/\Delta f$. Ici $\Delta f = [[df]]\,\mathrm{Hz}$, donc $T_b = [[Tb]]\,\mathrm{s}$.

Piège : la fonction $\cos(\pi\Delta f\,t)$ a une période $2/\Delta f$. Mais l'enveloppe est sa valeur absolue : sa période vaut $1/\Delta f$.

## En pratique

Deux lignes d'arbres qui tournent à des vitesses voisines produisent ces battements. Leur période donne directement l'écart de fréquence de rotation.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
f2 = f1 + df
reponse = 1/df
affiche = {"f2": f2, "fm": f1 + df/2, "Tb": reponse}
```
