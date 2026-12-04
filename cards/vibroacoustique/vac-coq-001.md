---
schema_version: 0
id: vac-coq-001
type: numerique
domaine: vibroacoustique
sous_domaine: coques
notions: [1]
niveau: 1
statut: brouillon
cours: cours-coques
tags: [fréquence d'anneau, cylindre, célérité longitudinale]
reponse: 287.6
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Une coque cylindrique en acier a un rayon $a = 3\,\mathrm{m}$. $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$.

## Question

Quelle est sa fréquence d'anneau ?

## Formule

$$f_r = \frac{c_L}{2\pi a}$$

$$c_L = \sqrt{\frac{E}{\rho(1-\nu^2)}}$$

## Explication

$c_L = 5422\,\mathrm{m/s}$.

$f_r = 5422/(2\pi \times 3) = 288\,\mathrm{Hz}$.

Avec $c = \sqrt{E/\rho}$ (barre), on trouverait $274\,\mathrm{Hz}$. L'écart de 5 % vient du coefficient de Poisson.

## En pratique

Une coque de sous-marin de quelques mètres de rayon a sa fréquence d'anneau dans les centaines de Hz : en plein dans la bande du bruit rayonné.

## Reference

Leissa, *Vibration of Shells*, NASA SP-288.

## Verification

```python
import math
cL = math.sqrt(210e9/(7850*(1 - 0.3**2)))
reponse = cL/(2*math.pi*3)
```
