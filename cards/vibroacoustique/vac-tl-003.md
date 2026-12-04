---
schema_version: 0
id: vac-tl-003
type: numerique
domaine: vibroacoustique
sous_domaine: transmission
notions: [3]
niveau: 2
statut: brouillon
cours: cours-transmission
tags: [paroi double, masse-air-masse, plaque de plâtre]
reponse: 101
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Une cloison double est faite de deux plaques de $10\,\mathrm{kg/m^2}$ chacune. Elles sont séparées par une lame d'air de $70\,\mathrm{mm}$. Air : $\rho = 1{,}2\,\mathrm{kg/m^3}$, $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence de résonance masse-air-masse ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{\rho c^2}{d}\,\frac{m_1 + m_2}{m_1 m_2}}$$

## Explication

$\rho c^2/d = 1{,}2 \times 343^2/0{,}07 = 2{,}02\cdot10^6\,\mathrm{Pa/m}$. $(m_1 + m_2)/(m_1 m_2) = 0{,}2\,\mathrm{m^2/kg}$.

$f_0 = \sqrt{4{,}03\cdot10^5}/(2\pi) = 101\,\mathrm{Hz}$.

La lame d'air agit comme un ressort entre deux masses.

## En pratique

On place $f_0$ sous la bande utile : lame plus épaisse ou plaques plus lourdes. Un absorbant dans la lame amortit la résonance.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import numpy as np
k = 1.2*343**2/0.07*(20/100)
reponse = np.sqrt(k)/(2*np.pi)
```
