---
schema_version: 0
id: aco-ondes-007
type: ordre-grandeur
domaine: acoustique
sous_domaine: ondes
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-ondes
tags: [célérité, solide, onde longitudinale, acier]
reponse: 6001
unite: '\mathrm{m/s}'
facteur: 2
---

## Enonce

Un bloc d'acier est grand devant la longueur d'onde. Données : $E = 210\,\mathrm{GPa}$, $\nu = 0{,}3$, $\rho = 7850\,\mathrm{kg/m^3}$.

## Question

Quel est l'ordre de grandeur de la célérité des ondes longitudinales, en m/s ?

## Formule

$$c_L = \sqrt{\frac{E(1-\nu)}{\rho(1+\nu)(1-2\nu)}}$$

## Explication

Le module en jeu est le module de l'onde en milieu infini, pas $E$ seul. Le facteur $(1-\nu)/((1+\nu)(1-2\nu))$ vaut $1{,}35$ pour $\nu = 0{,}3$. On trouve $c_L \approx 6000\,\mathrm{m/s}$. Dans une barre mince, la section se contracte librement : $c = \sqrt{E/\rho} \approx 5170\,\mathrm{m/s}$. Les ondes de cisaillement vont à environ $3200\,\mathrm{m/s}$.

## En pratique

En contrôle par ultrasons, on règle l'appareil sur $c_L \approx 5900\,\mathrm{m/s}$ pour l'acier. La valeur de la barre mince donnerait une erreur de 15 % sur les épaisseurs.

## Reference

Graff, *Wave Motion in Elastic Solids*, Dover.

## Verification

```python
import math
E, nu, rho = 210e9, 0.3, 7850
reponse = math.sqrt(E * (1 - nu)
                    / (rho * (1 + nu) * (1 - 2 * nu)))
```
