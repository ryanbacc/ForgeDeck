---
schema_version: 0
id: aco-src-001
type: numerique
domaine: acoustique
sous_domaine: sources
notions: [1]
niveau: 2
statut: brouillon
cours: cours-sources
tags: [dipôle, court-circuit acoustique, basse fréquence]
reponse: -19.52
unite: '\mathrm{dB}'
tolerance: 2%
widget_verso: dipole
---

## Enonce

Deux petites sources identiques, distantes de $d = 10\,\mathrm{cm}$, vibrent en opposition de phase à $100\,\mathrm{Hz}$. Air : $c = 343\,\mathrm{m/s}$. On compare la puissance totale à celle d'une seule source, seule en champ libre.

## Question

Quel est l'écart de niveau de puissance, en dB ?

## Formule

$$\frac{W}{W_1} = 2\left(1 - \frac{\sin kd}{kd}\right)$$

## Explication

$k = 2\pi \times 100/343 = 1{,}83\,\mathrm{m^{-1}}$ et $kd = 0{,}183$.

$W/W_1 = 2(1 - 0{,}9944) = 0{,}0112$, soit $-19{,}5\,\mathrm{dB}$.

En basse fréquence, ce rapport vaut $(kd)^2/3$. Le fluide passe d'une source à l'autre sans être comprimé : c'est le court-circuit acoustique.

## En pratique

Un haut-parleur sans baffle est un dipôle : il perd ses basses. Une enceinte close sépare l'avant de l'arrière et le rend monopôle.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
kd = 2*math.pi*100/343*0.1
reponse = 10*math.log10(2*(1 - math.sin(kd)/kd))
```
