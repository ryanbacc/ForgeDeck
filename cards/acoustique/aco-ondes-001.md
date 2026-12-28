---
schema_version: 0
id: aco-ondes-001
type: numerique
domaine: acoustique
sous_domaine: ondes
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-ondes-planes
tags: [célérité, gaz parfait]
reponse: 343.2
unite: '\mathrm{m/s}'
tolerance: 1%
---

## Enonce

Air sec assimilé à un gaz parfait : $\gamma = 1{,}4$, $M = 28{,}97\,\mathrm{g/mol}$, $R = 8{,}314\,\mathrm{J/(mol{\cdot}K)}$.

## Question

Calculer la célérité du son à $20\,{}^\circ\mathrm{C}$.

## Formule

$$c = \sqrt{\frac{\gamma R T}{M}}$$

## Explication

$T = 293{,}15\,\mathrm{K}$. $c = \sqrt{1{,}4 \times 8{,}314 \times 293{,}15 / 0{,}02897} = 343{,}2\,\mathrm{m/s}$.

La célérité ne dépend que de la température, pas de la pression : $P/\rho$ reste constant à $T$ fixé.

## En pratique

Règle rapide : $c \approx 331{,}3 + 0{,}6\,\theta$ (θ en °C). L'humidité augmente $c$ de moins de 1 %.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 5.

## Verification

```python
import numpy as np
reponse = np.sqrt(1.4*8.314*293.15/0.02897)
assert abs((331.3 + 0.6*20) - reponse) < 1
```
