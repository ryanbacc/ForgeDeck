---
schema_version: 0
id: vac-sea-003
type: numerique
domaine: vibroacoustique
sous_domaine: sea
notions: [3]
niveau: 2
statut: brouillon
cours: cours-sea
tags: [densité modale, plaque, tiers d'octave]
reponse: 29.59
unite: ''
tolerance: 2%
---

## Enonce

Une plaque d'acier de $2\,\mathrm{m^2}$ et de $5\,\mathrm{mm}$ d'épaisseur. $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$.

## Question

Combien de modes de flexion compte-t-elle dans la bande de tiers d'octave centrée sur $1\,\mathrm{kHz}$ ?

## Formule

$$n = \frac{S\sqrt3}{c_L\,h}$$

$$c_L = \sqrt{\frac{E}{\rho(1-\nu^2)}}$$

## Explication

$c_L = 5422\,\mathrm{m/s}$. $n = 2 \times 1{,}732/(5422 \times 0{,}005) = 0{,}128\,\mathrm{modes/Hz}$.

Largeur de la bande : $1000\,(2^{1/6} - 2^{-1/6}) = 231{,}6\,\mathrm{Hz}$.

$N = 0{,}128 \times 231{,}6 = 29{,}6$ modes. La SEA est bien adaptée.

## En pratique

La densité modale d'une plaque ne dépend pas de la fréquence. Mais la largeur des bandes croît : le nombre de modes par tiers d'octave croît comme $f$.

## Reference

Lyon, DeJong, *Theory and Application of Statistical Energy Analysis*, 2e éd.

## Verification

```python
import math
cL = math.sqrt(210e9/(7850*(1 - 0.3**2)))
n = 2*math.sqrt(3)/(cL*0.005)
reponse = n*1000*(2**(1/6) - 2**(-1/6))
```
