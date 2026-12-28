---
schema_version: 0
id: hyd-prop-004
type: numerique
domaine: hydroacoustique
sous_domaine: propagation
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-propagation
tags: [chenal SOFAR, angle limite, Snell-Descartes]
reponse: 13.17
unite: '{}^\circ'
tolerance: 2%
---

## Enonce

Une source est sur l'axe du chenal SOFAR, où $c = 1480\,\mathrm{m/s}$. La célérité vaut $1520\,\mathrm{m/s}$ à la surface. Le fond est plus profond que la profondeur où $c$ remonte à 1520 m/s.

## Question

Quel est l'angle maximal, par rapport à l'horizontale, d'un rayon qui reste piégé sans toucher la surface ?

## Formule

$$\cos\theta_\mathrm{max} = \frac{c_\mathrm{axe}}{c_\mathrm{surface}}$$

## Explication

Un rayon devient horizontal là où $c = c_\mathrm{axe}/\cos\theta_0$. S'il ne trouve pas cette célérité sous la surface, il la touche.

$\cos\theta_\mathrm{max} = 1480/1520 = 0{,}974$, donc $\theta_\mathrm{max} = 13{,}2{}^\circ$.

## En pratique

Les rayons piégés ne touchent ni la surface ni le fond. En basse fréquence, ils portent le son sur des milliers de kilomètres.

## Reference

Jensen, Kuperman, Porter, Schmidt, *Computational Ocean Acoustics*, 2e éd.

## Verification

```python
import numpy as np
reponse = np.degrees(np.arccos(1480/1520))
```
