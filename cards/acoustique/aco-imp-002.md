---
schema_version: 0
id: aco-imp-002
type: numerique
domaine: acoustique
sous_domaine: impedance
notions: [3]
niveau: 1
statut: brouillon
cours: cours-ondes-planes
tags: [intensité, onde plane]
reponse: 9.68
unite: '\mathrm{mW/m^2}'
tolerance: 2%
---

## Enonce

Une onde plane progressive a un niveau de pression de $100\,\mathrm{dB}$ re 20 µPa, dans l'air ($\rho c = 413\,\mathrm{Pa{\cdot}s/m}$).

## Question

Calculer son intensité.

## Formule

$$p_\mathrm{eff} = p_\mathrm{ref}\,10^{L_p/20}, \qquad I = \frac{p_\mathrm{eff}^2}{\rho c}$$

## Explication

$p_\mathrm{eff} = 20\cdot10^{-6} \times 10^{5} = 2\,\mathrm{Pa}$. $I = 4/413 = 9{,}68\cdot10^{-3}\,\mathrm{W/m^2}$.

Son niveau d'intensité vaut $L_I = 99{,}9\,\mathrm{dB}$ : dans l'air, $L_I \approx L_p$ car $\rho c \approx 400$.

## En pratique

Cette égalité ne vaut que pour une onde plane progressive. En champ proche ou dans une onde stationnaire, $L_I$ et $L_p$ diffèrent. C'est la base de la mesure d'intensimétrie.

## Reference

Fahy, *Sound Intensity*, 2e éd., chap. 2.

## Verification

```python
import numpy as np
p = 20e-6*10**(100/20)
reponse = 1e3*p**2/413
assert abs(10*np.log10(reponse*1e-3/1e-12) - 100) < 0.2
```
