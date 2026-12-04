---
schema_version: 0
id: vib-sdof-006
type: numerique
domaine: vibrations
sous_domaine: sdof
notions: [4]
niveau: 2
statut: brouillon
cours: cours-sdof
widget_verso: transmissibilite
widget_params: {r: 3.5714, zeta: 0.05}
tags: [transmissibilité, isolation, suspension]
reponse: 9.03
unite: '\%'
tolerance: 3%
---

## Enonce

Une machine tourne à $1500\,\mathrm{tr/min}$. Sa suspension a une fréquence propre $f_0 = 7\,\mathrm{Hz}$ et un amortissement réduit $\zeta = 0{,}05$.

## Question

Quelle fraction de la force de balourd est transmise au sol ? Réponse en pourcents.

## Formule

$$T = \sqrt{\frac{1 + (2\zeta r)^2}{(1-r^2)^2 + (2\zeta r)^2}}$$

$$r = f / f_0$$

## Explication

$f = 25\,\mathrm{Hz}$, donc $r = 3{,}57$ et $r^2 = 12{,}76$. Numérateur : $\sqrt{1 + 0{,}128} = 1{,}062$. Dénominateur : $\sqrt{11{,}76^2 + 0{,}128} = 11{,}76$. $T = 9{,}0\,\%$, soit $-20{,}9\,\mathrm{dB}$.

L'approximation $1/(r^2 - 1) = 8{,}5\,\%$ néglige le terme $2\zeta r$ du numérateur : elle est optimiste.

## En pratique

Pour gagner 10 dB de plus, il faut baisser $f_0$ d'un facteur $\sqrt{3{,}2} \approx 1{,}8$, donc une flèche statique 3,2 fois plus grande.

## Reference

Thomson, Dahleh, *Theory of Vibration with Applications*, 5e éd., chap. 3.

## Verification

```python
import numpy as np
r, z = 25/7, 0.05
T = np.sqrt((1 + (2*z*r)**2) / ((1 - r**2)**2 + (2*z*r)**2))
reponse = 100*T
```
