---
schema_version: 0
id: aco-refl-001
type: numerique
domaine: acoustique
sous_domaine: reflexion
notions: [1, 3]
niveau: 2
statut: brouillon
masque: true
cours: cours-ondes-planes
tags: [transmission, interface air-eau, impédance]
reponse: 29.5
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une onde plane arrive en incidence normale sur la surface de l'eau, depuis l'air. Air : $Z_1 = 413\,\mathrm{Pa{\cdot}s/m}$. Eau : $Z_2 = 1{,}48\cdot10^6\,\mathrm{Pa{\cdot}s/m}$.

## Question

De combien de décibels l'intensité transmise est-elle inférieure à l'intensité incidente ?

## Formule

$$\tau = \frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2} \underset{Z_2 \gg Z_1}{\approx} \frac{4 Z_1}{Z_2}$$

## Explication

$\tau \approx 4 \times 413 / 1{,}48\cdot10^6 = 1{,}12\cdot10^{-3}$. Perte : $-10\log_{10}\tau = 29{,}5\,\mathrm{dB}$.

La formule est symétrique en $Z_1$ et $Z_2$ : de l'eau vers l'air, la perte est la même.

## En pratique

Pourtant, la **pression** transmise dans l'eau est presque doublée ($1 + R \approx 2$). C'est la vitesse qui chute : l'intensité transmise reste faible.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 6.

## Verification

```python
import numpy as np
Z1, Z2 = 413, 1.48e6
tau = 4*Z1*Z2/(Z1 + Z2)**2
reponse = -10*np.log10(tau)
R = (Z2 - Z1)/(Z2 + Z1)
assert 1.99 < 1 + R < 2.0
```
