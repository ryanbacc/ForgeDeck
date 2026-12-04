---
schema_version: 0
id: aco-mes-005
type: numerique
domaine: acoustique
sous_domaine: mesure
notions: [4]
niveau: 1
statut: brouillon
cours: cours-mesure
tags: [puissance acoustique, ISO 3744, surface de mesure]
reponse: 89.0
unite: '\mathrm{dB}'
tolerance: 2%
parametres:
  r: [2, 1, 3, 1.5, 4, 2.5]
  Lp: [75, 82, 68, 90, 60, 71]
---

## Enonce

Une machine est posée sur un sol réfléchissant. On mesure la pression sur un hémisphère de rayon $r = [[r]]\,\mathrm{m}$ qui l'entoure. Niveau moyen énergétique, corrigé du bruit de fond : $\bar L_p = [[Lp]]\,\mathrm{dB}$. Correction d'environnement nulle.

## Question

Quel est son niveau de puissance acoustique ?

## Formule

$$L_W = \bar L_p + 10\log_{10}\frac{S}{S_0}$$

## Explication

$S = 2\pi r^2 = [[S]]\,\mathrm{m^2}$, et $S_0 = 1\,\mathrm{m^2}$.

$L_W = [[Lp]] + 10\log_{10}[[S]] = [[Lp]] + [[g]] = [[LW]]\,\mathrm{dB}$.

La moyenne de $L_p$ est énergétique : on moyenne les $10^{L_i/10}$, pas les niveaux.

## En pratique

Si le bruit de fond est fort ou non stationnaire, l'ISO 9614 (intensité) est plus robuste : une source extérieure stationnaire apporte un flux net nul à travers la surface.

## Reference

ISO 3744, *Détermination des niveaux de puissance acoustique — Méthode d'expertise*.

## Verification

```python
import math
g3 = lambda x: float(f"{x:.3g}")
S = 2*math.pi*r**2
reponse = Lp + 10*math.log10(S)
affiche = {"S": g3(S), "g": round(10*math.log10(S), 1), "LW": round(reponse, 1)}
```
