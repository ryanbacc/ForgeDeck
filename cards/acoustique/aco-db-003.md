---
schema_version: 0
id: aco-db-003
type: numerique
domaine: acoustique
sous_domaine: decibels
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-decibels
tags: [air, eau, référence, intensité]
reponse: 61.6
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une onde plane a la **même intensité** dans l'air ($\rho c = 413\,\mathrm{Pa{\cdot}s/m}$) et dans l'eau ($\rho c = 1{,}5\cdot10^6\,\mathrm{Pa{\cdot}s/m}$).

## Question

De combien le niveau de pression dans l'eau (dB re 1 µPa) dépasse-t-il celui dans l'air (dB re 20 µPa) ?

## Formule

$$p^2 = I\,\rho c$$

$$\Delta L_1 = 10\log_{10}\frac{(\rho c)_\text{eau}}{(\rho c)_\text{air}}$$

$$\Delta L_2 = 20\log_{10}\frac{20\,\mu\mathrm{Pa}}{1\,\mu\mathrm{Pa}}$$

## Explication

Deux effets s'ajoutent. À intensité égale, la pression dans l'eau est plus forte : $10\log_{10}(1{,}5\cdot10^6/413) = 35{,}6\,\mathrm{dB}$. La référence est 20 fois plus petite : $+26\,\mathrm{dB}$. Total : $61{,}6\,\mathrm{dB}$.

## En pratique

Comparer un « 120 dB » sous l'eau à un « 120 dB » dans l'air n'a pas de sens. À intensité égale, il faut retrancher environ 62 dB au chiffre sous-marin.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd., chap. 1.

## Verification

```python
import numpy as np
reponse = 10*np.log10(1.5e6/413) + 20*np.log10(20)
```
