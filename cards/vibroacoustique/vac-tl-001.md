---
schema_version: 0
id: vac-tl-001
type: numerique
domaine: vibroacoustique
sous_domaine: transmission
notions: [1]
niveau: 1
statut: brouillon
cours: cours-transmission
tags: [loi de masse, champ diffus, indice d'affaiblissement]
reponse: 36.9
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une tôle d'acier de $2\,\mathrm{mm}$ ($\rho = 7850\,\mathrm{kg/m^3}$) sépare deux locaux. On étudie la transmission à $1\,\mathrm{kHz}$, sous sa fréquence critique.

## Question

Quel est son indice d'affaiblissement en champ diffus, selon la loi de masse ?

## Formule

$$R \approx 20\log_{10}(m'' f) - 47$$

## Explication

$m'' = 7850 \times 0{,}002 = 15{,}7\,\mathrm{kg/m^2}$. $R = 20\log_{10}(15\,700) - 47 = 83{,}9 - 47 = 36{,}9\,\mathrm{dB}$.

En incidence normale, on aurait environ 5 dB de plus : $41{,}9\,\mathrm{dB}$.

Hypothèse vérifiée : la fréquence critique de cette tôle est vers 6 kHz.

## En pratique

La loi de masse est un plafond optimiste pour une paroi simple. Les fuites et les transmissions latérales réduisent l'isolement réel.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import numpy as np
reponse = 20*np.log10(7850*0.002*1000) - 47
```
