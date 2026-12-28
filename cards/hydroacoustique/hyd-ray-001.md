---
schema_version: 0
id: hyd-ray-001
type: numerique
domaine: hydroacoustique
sous_domaine: rayonnement
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-rayonnement-sous-marin
tags: [dipôle, monopôle, efficacité de rayonnement]
reponse: 24.77
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Deux monopôles identiques, en opposition de phase, sont séparés de $d$. On a $kd = 0{,}1$. On compare la puissance de ce dipôle à celle d'un seul des monopôles.

## Question

De combien de dB la puissance du dipôle est-elle inférieure ?

## Formule

$$\frac{W_\mathrm{dip}}{W_\mathrm{mono}} = 2\left(1 - \frac{\sin kd}{kd}\right)$$

$$\approx \frac{(kd)^2}{3}$$

## Explication

Avec $kd = 0{,}1$, le rapport vaut $0{,}01/3 = 3{,}3 \times 10^{-3}$. Le dipôle rayonne donc $24{,}8\,\mathrm{dB}$ de moins. Les deux sources s'annulent presque en champ lointain. Un quadripôle compact perdrait encore environ $(kd)^2$, soit 20 dB de plus.

## En pratique

En basse fréquence, une source compacte rayonne d'abord par son monopôle. Supprimer la variation de volume laisse la composante dipolaire, bien plus faible.

## Reference

Ross, *Mechanics of Underwater Noise*, Pergamon.

## Verification

```python
import math
kd = 0.1
r = 2*(1 - math.sin(kd)/kd)
reponse = -10*math.log10(r)
```
