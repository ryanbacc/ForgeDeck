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
---

## Enonce

Une petite source pulsante a un débit volumique d'amplitude $Q = 10^{-3}\,\mathrm{m^3/s}$, à $100\,\mathrm{Hz}$. Elle rayonne dans l'air en champ libre ($\rho = 1{,}21\,\mathrm{kg/m^3}$). On se place à $2\,\mathrm{m}$.

## Question

Ordre de grandeur de l'amplitude de la pression acoustique ?

## Formule

$$p = j\omega\rho\,Q\,\frac{e^{-jkr}}{4\pi r}$$

$$|p| = \frac{\omega\rho Q}{4\pi r}$$

## Explication

La fonction de Green en champ libre donne la pression d'une source ponctuelle. Ici : $|p| = 2\pi \times 100 \times 1{,}21 \times 10^{-3}/(4\pi \times 2) \approx 0{,}030\,\mathrm{Pa}$. Cela fait environ 61 dB re 20 µPa en valeur efficace. La pression croît avec $\omega$ : à débit fixé, un monopôle rayonne mieux en haute fréquence.

## En pratique

Le débit volumique est la bonne grandeur pour une petite source : surface vibrante × vitesse normale. Une plaque de $0{,}01\,\mathrm{m^2}$ à $0{,}1\,\mathrm{m/s}$ donne déjà ce débit, si elle n'a pas de court-circuit acoustique.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*.

## Verification

```python
import numpy as np
reponse = 2*np.pi*100*1.21*1e-3/(4*np.pi*2)
```
