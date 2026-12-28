---
schema_version: 0
id: mat-cplx-001
type: numerique
domaine: maths
sous_domaine: complexes
notions: [1]
niveau: 1
statut: brouillon
symboles: {varphi: phase, z: complexe}
cours: cours-complexes
tags: [argument, quadrant, atan2]
reponse: 135
unite: '{}^\circ'
tolerance: 1%
---

## Enonce

On considère le nombre complexe $z = -1 + j$.

## Question

Quel est son argument, en degrés, entre $-180{}^\circ$ et $180{}^\circ$ ?

## Formule

$$\varphi = \mathrm{atan2}(\mathrm{Im}\,z,\ \mathrm{Re}\,z)$$

## Explication

$z$ est dans le deuxième quadrant : partie réelle négative, partie imaginaire positive. Donc $\varphi = 135{}^\circ$.

Le calcul naïf $\arctan(1/(-1)) = -45{}^\circ$ donne le point opposé, $1 - j$. L'erreur vaut $180{}^\circ$.

## En pratique

Utilise toujours `np.angle` ou `np.arctan2` pour une phase de FRF. `np.arctan(b/a)` perd le quadrant.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
import numpy as np
reponse = np.degrees(np.angle(-1 + 1j))
```
