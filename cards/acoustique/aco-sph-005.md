---
schema_version: 0
id: aco-sph-005
type: numerique
domaine: acoustique
sous_domaine: ondes-spheriques
notions: [2]
niveau: 2
statut: brouillon
cle: true
cours: cours-ondes-spheriques
tags: [champ proche, champ lointain, impédance de rayonnement, kr]
reponse: 0.5459
unite: '\mathrm{m}'
tolerance: 2%
---

## Enonce

Un monopôle rayonne à $100\,\mathrm{Hz}$ dans l'air, $c = 343\,\mathrm{m/s}$. On s'approche de la source.

## Question

En dessous de quelle distance la vitesse particulaire est-elle déphasée de plus de $45{}^\circ$ par rapport à la pression ?

## Formule

$$\frac{p}{u} = \rho c\,\frac{jkr}{1 + jkr}$$

$$\varphi = \arctan\frac{1}{kr}$$

## Explication

Le déphasage atteint $45{}^\circ$ pour $kr = 1$, soit $r = c/(2\pi f) = \lambda/2\pi$. On trouve $r = 0{,}546\,\mathrm{m}$. Plus près, la vitesse a une forte part réactive : elle stocke de l'énergie sans la transporter. Plus loin, $p/u \to \rho c$ et l'onde se comporte localement comme une onde plane. À $kr = 1$, le module de $p/u$ ne vaut que $\rho c/\sqrt2$.

## En pratique

Une mesure de pression faite trop près d'une source basse fréquence ne donne pas la puissance rayonnée. La sonde intensimétrique, elle, mesure la seule part active, même en champ proche.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
reponse = 343 / (2 * math.pi * 100)
```
