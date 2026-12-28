---
schema_version: 0
id: vib-sdof-006
type: numerique
domaine: vibrations
sous_domaine: sdof
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-sdof
widget_verso: transmissibilite
widget_params: {r: '[[rr]]', zeta: '[[z]]'}
tags: [transmissibilité, isolation, suspension]
reponse: 9.03
unite: '\%'
tolerance: 3%
parametres:
  rpm: [1500, 3000, 1200, 2400]
  f0: [7, 10, 5, 12]
  z: [0.05, 0.1, 0.02, 0.05]
---

## Enonce

Une machine tourne à $[[rpm]]\,\mathrm{tr/min}$. Sa suspension a une fréquence propre $f_0 = [[f0]]\,\mathrm{Hz}$ et un amortissement réduit $\zeta = [[z]]$.

## Question

Quelle fraction de la force de balourd est transmise au sol ? Réponse en pourcents.

## Formule

$$T = \sqrt{\frac{1 + (2\zeta r)^2}{(1-r^2)^2 + (2\zeta r)^2}}$$

$$r = f / f_0$$

## Explication

$f = [[f]]\,\mathrm{Hz}$, donc $r = [[r]]$ et $r^2 = [[r2]]$. Numérateur : $\sqrt{1 + [[a2]]} = [[num]]$. Dénominateur : $\sqrt{[[b]]^2 + [[a2]]} = [[den]]$. $T = [[T]]\,\%$, soit $[[TdB]]\,\mathrm{dB}$.

L'approximation $1/(r^2 - 1) = [[approx]]\,\%$ néglige le terme $2\zeta r$ du numérateur : elle est optimiste.

## En pratique

Pour gagner 10 dB de plus, il faut baisser $f_0$ d'un facteur $\sqrt{3{,}2} \approx 1{,}8$, donc une flèche statique 3,2 fois plus grande.

## Reference

Thomson, Dahleh, *Theory of Vibration with Applications*, 5e éd., chap. 3.

## Verification

```python
import numpy as np
f = rpm/60
r = f/f0
a2 = (2*z*r)**2
num, den = np.sqrt(1 + a2), np.sqrt((r**2 - 1)**2 + a2)
reponse = 100*num/den
affiche = {"f": f"{f:.3g}", "r": f"{r:.3g}", "r2": f"{r**2:.4g}", "a2": f"{a2:.3g}",
           "num": f"{num:.4g}", "b": f"{r**2 - 1:.4g}", "den": f"{den:.4g}",
           "T": f"{reponse:.3g}", "TdB": f"{20*np.log10(num/den):.3g}",
           "approx": f"{100/(r**2 - 1):.2g}", "rr": r}
```
