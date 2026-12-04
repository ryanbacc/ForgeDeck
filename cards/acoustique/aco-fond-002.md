---
schema_version: 0
id: aco-fond-002
type: ordre-grandeur
domaine: acoustique
sous_domaine: fondements
notions: [2]
niveau: 1
statut: brouillon
cours: cours-fondements
tags: [fonction de Green, monopôle, débit]
reponse: 0.03025
unite: '\mathrm{Pa}'
facteur: 2
parametres:
  QL: [1, 2, 0.5, 1, 3, 0.1]
  f: [100, 50, 200, 500, 80, 1000]
  r: [2, 3, 4, 8, 3, 1]
---

## Enonce

Une petite source pulsante a un débit volumique d'amplitude $Q = [[QL]]\,\mathrm{L/s}$, à $[[f]]\,\mathrm{Hz}$. Elle rayonne dans l'air en champ libre ($\rho = 1{,}21\,\mathrm{kg/m^3}$). On se place à $[[r]]\,\mathrm{m}$.

## Question

Ordre de grandeur de l'amplitude de la pression acoustique ?

## Formule

$$p = j\omega\rho\,Q\,\frac{e^{-jkr}}{4\pi r}$$

$$|p| = \frac{\omega\rho Q}{4\pi r}$$

## Explication

La fonction de Green en champ libre donne la pression d'une source ponctuelle. Ici : $|p| = 2\pi \times [[f]] \times 1{,}21 \times [[Q]]/(4\pi \times [[r]]) \approx [[p]]\,\mathrm{Pa}$. Cela fait environ [[Lp]] dB re 20 µPa en valeur efficace. La pression croît avec $\omega$ : à débit fixé, un monopôle rayonne mieux en haute fréquence.

## En pratique

Le débit volumique est la bonne grandeur pour une petite source : surface vibrante × vitesse normale. Une plaque de $0{,}01\,\mathrm{m^2}$ à $0{,}1\,\mathrm{m/s}$ donne déjà $1\,\mathrm{L/s}$, si elle n'a pas de court-circuit acoustique.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*.

## Verification

```python
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
Q = QL*1e-3
reponse = 2*np.pi*f*1.21*Q/(4*np.pi*r)
affiche = {"Q": Q, "p": g3(reponse), "Lp": round(20*np.log10(reponse/np.sqrt(2)/2e-5))}
```
