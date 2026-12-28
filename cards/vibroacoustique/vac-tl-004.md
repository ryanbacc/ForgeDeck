---
schema_version: 0
id: vac-tl-004
type: numerique
domaine: vibroacoustique
sous_domaine: transmission
notions: [4]
niveau: 2
statut: brouillon
symboles: {S_i: aire, S: aire, R: affaiblissement, tau: transmission}
cours: cours-transmission
tags: [indice composite, ouverture, fuite]
schema: [paroi, bruit, paroi percée (1 %), calme]
graphe: {y: -10*log10(s/100+(1-s/100)*10**(-R/10)), x: [s, 0.001, 10, part de l'ouverture (%), log], p: [R, 20, 70, 50, isolement paroi (dB)], axe: isolement total (dB), en: 1}
reponse: 20.0
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une paroi a un indice $R = 50\,\mathrm{dB}$. Une ouverture occupe $1\,\%$ de sa surface. On suppose que l'ouverture transmet toute l'énergie incidente ($\tau = 1$).

## Question

Quel est l'indice d'affaiblissement de l'ensemble ?

## Formule

$$\tau_\mathrm{moy} = \sum_i \frac{S_i}{S}\,\tau_i$$

$$R = -10\log_{10}\tau_\mathrm{moy}$$

## Explication

Paroi : $\tau = 10^{-5}$ sur 99 % de la surface. Ouverture : $\tau = 1$ sur 1 %.

$\tau_\mathrm{moy} = 0{,}99\cdot10^{-5} + 0{,}01 \approx 0{,}01$. Donc $R \approx 20\,\mathrm{dB}$.

L'ouverture seule fixe le résultat : la paroi perd 30 dB.

## En pratique

Un isolement élevé exige une étanchéité parfaite : joints de porte, passages de câbles, trappes.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import numpy as np
reponse = -10*np.log10(0.99*1e-5 + 0.01)
```
