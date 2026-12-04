---
schema_version: 0
id: aco-mes-004
type: numerique
domaine: acoustique
sous_domaine: mesure
notions: [3]
niveau: 3
statut: brouillon
cours: cours-mesure
tags: [intensimétrie, erreur de phase, indice pression-intensité]
reponse: 14.01
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une sonde d'intensité p-p a un espaceur $\Delta r = 12\,\mathrm{mm}$. L'erreur de phase entre ses deux voies vaut $0{,}05{}^\circ$. On mesure à $100\,\mathrm{Hz}$. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quel est l'indice pression-intensité résiduel $\delta_{pI0}$ de la sonde ?

## Formule

$$\delta_{pI0} = 10\log_{10}\frac{k\,\Delta r}{\varphi_e}$$

## Explication

La sonde estime le gradient de pression par la différence de phase entre les micros. Cette différence vaut $k\Delta r$ pour une onde plane axiale.

$k\Delta r = 1{,}83 \times 0{,}012 = 0{,}0220\,\mathrm{rad}$. $\varphi_e = 8{,}73\cdot10^{-4}\,\mathrm{rad}$.

Rapport : 25,2, soit $\delta_{pI0} = 14{,}0\,\mathrm{dB}$.

Avec $K = 7\,\mathrm{dB}$, le champ mesuré doit avoir $\delta_{pI} < 7\,\mathrm{dB}$. Sinon l'erreur dépasse ±1 dB.

## En pratique

En basse fréquence, on prend un espaceur plus long (50 mm). En haute fréquence, un plus court, pour que $k\Delta r$ reste petit.

## Reference

Fahy, *Sound Intensity*, 2e éd. ; ISO 9614-1.

## Verification

```python
import math
k = 2*math.pi*100/343
reponse = 10*math.log10(k*0.012/math.radians(0.05))
```
