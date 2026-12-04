---
schema_version: 0
id: aco-mod-003
type: numerique
domaine: acoustique
sous_domaine: modes
notions: [2]
niveau: 1
statut: brouillon
cours: cours-modes
tags: [cavité rectangulaire, mode tangentiel]
reponse: 54.9
unite: '\mathrm{Hz}'
tolerance: 2%
widget_verso: cavite-modes
widget_params: {l: 1, m: 1, Lx: 5, Ly: 4}
---

## Enonce

Une salle rectangulaire mesure $5 \times 4 \times 3\,\mathrm{m}$. Les parois sont rigides. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence du mode tangentiel $(1,1,0)$ ?

## Formule

$$f = \frac{c}{2}\sqrt{\frac{1}{L_x^2} + \frac{1}{L_y^2}}$$

## Explication

$f = 171{,}5 \times \sqrt{1/25 + 1/16} = 171{,}5 \times 0{,}320 = 54{,}9\,\mathrm{Hz}$.

Les modes axiaux voisins sont $(1,0,0)$ à $34{,}3\,\mathrm{Hz}$ et $(0,1,0)$ à $42{,}9\,\mathrm{Hz}$.

## En pratique

Dans une petite salle, ces premiers modes sont bien séparés. Ils créent des basses très inégales selon la position d'écoute.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
import numpy as np
reponse = 343/2 * np.hypot(1/5, 1/4)
```
