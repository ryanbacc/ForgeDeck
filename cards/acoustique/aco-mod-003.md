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
widget_params: {l: 1, m: 1, Lx: '[[Lx]]', Ly: '[[Ly]]'}
parametres:
  Lx: [5, 6, 7, 4.5]
  Ly: [4, 5, 4, 3.5]
  Lz: [3, 3, 2.8, 2.7]
---

## Enonce

Une salle rectangulaire mesure $[[Lx]] \times [[Ly]] \times [[Lz]]\,\mathrm{m}$. Les parois sont rigides. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence du mode tangentiel $(1,1,0)$ ?

## Formule

$$f = \frac{c}{2}\sqrt{\frac{1}{L_x^2} + \frac{1}{L_y^2}}$$

## Explication

$f = 171{,}5 \times \sqrt{1/[[Lx2]] + 1/[[Ly2]]} = 171{,}5 \times [[rac]] = [[f]]\,\mathrm{Hz}$.

Les modes axiaux voisins sont $(1,0,0)$ à $[[f100]]\,\mathrm{Hz}$ et $(0,1,0)$ à $[[f010]]\,\mathrm{Hz}$.

## En pratique

Dans une petite salle, ces premiers modes sont bien séparés. Ils créent des basses très inégales selon la position d'écoute.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
import numpy as np
reponse = 343/2 * np.hypot(1/Lx, 1/Ly)
affiche = {"Lx2": Lx**2, "Ly2": Ly**2, "rac": f"{np.hypot(1/Lx, 1/Ly):.3g}",
           "f": f"{reponse:.3g}", "f100": f"{171.5/Lx:.3g}", "f010": f"{171.5/Ly:.3g}"}
```
