---
schema_version: 0
id: mec-rdm-007
type: numerique
domaine: mecanique
sous_domaine: rdm
notions: [7]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [cercle de Mohr, contraintes principales, état plan]
reponse: 88.31
unite: '\mathrm{MPa}'
tolerance: 1%
---

## Enonce

En un point d'une pièce, l'état de contrainte est plan. On mesure $\sigma_x = 80\,\mathrm{MPa}$, $\sigma_y = -20\,\mathrm{MPa}$ et $\tau_{xy} = 30\,\mathrm{MPa}$.

## Question

Quelle est la plus grande contrainte principale $\sigma_1$, en MPa ?

## Formule

$$C = \frac{\sigma_x + \sigma_y}{2}$$

$$R = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$$

$$\sigma_{1,2} = C \pm R$$

## Explication

Le centre du cercle de Mohr vaut $C = 30\,\mathrm{MPa}$. Le rayon vaut $R = \sqrt{50^2 + 30^2} = 58{,}3\,\mathrm{MPa}$.

$\sigma_1 = 30 + 58{,}3 = 88{,}3\,\mathrm{MPa}$ et $\sigma_2 = 30 - 58{,}3 = -28{,}3\,\mathrm{MPa}$.

Les directions principales font un angle $\theta_p = \tfrac{1}{2}\arctan(2\tau_{xy}/(\sigma_x-\sigma_y)) = 15{,}5{}^\circ$ avec l'axe $x$.

Le cisaillement maximal dans le plan vaut le rayon : $58{,}3\,\mathrm{MPa}$, à $45{}^\circ$ des directions principales.

## En pratique

Une rosette de jauges donne trois déformations. Le cercle de Mohr en déduit les contraintes principales, puis la contrainte de von Mises.

## Reference

Timoshenko, Goodier, *Theory of Elasticity*, 3e éd.

## Verification

```python
import math
sx, sy, t = 80, -20, 30
reponse = (sx + sy) / 2 + math.hypot((sx - sy) / 2, t)
```
