---
schema_version: 0
id: hyd-ray-002
type: numerique
domaine: hydroacoustique
sous_domaine: rayonnement
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-rayonnement-sous-marin
tags: [champ proche, distance de Rayleigh, piston]
reponse: 0.9425
unite: '\mathrm{m}'
tolerance: 2%
---

## Enonce

Un transducteur assimilé à un piston bafflé a un diamètre de $0{,}30\,\mathrm{m}$. Il émet à $20\,\mathrm{kHz}$, avec $c = 1500\,\mathrm{m/s}$.

## Question

Quelle est la distance de Rayleigh ?

## Formule

$$R_0 = \frac{\pi a^2}{\lambda}$$

## Explication

$\lambda = 1500/20\,000 = 0{,}075\,\mathrm{m}$ et $a = 0{,}15\,\mathrm{m}$. On obtient $R_0 = \pi \times 0{,}0225/0{,}075 = 0{,}94\,\mathrm{m}$. Avant cette distance, la pression sur l'axe passe par des maxima et des minima. Au-delà, elle décroît en $1/r$ et la directivité ne change plus.

## En pratique

Mesurer le niveau d'émission ou la directivité demande d'être au-delà de $R_0$, avec une marge. Sinon, on corrige ou on fait une mesure en champ proche avec extrapolation.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
reponse = math.pi*0.15**2/(1500/20000)
```
