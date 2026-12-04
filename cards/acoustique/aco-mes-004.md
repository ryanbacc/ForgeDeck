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
parametres:
  dr: [12, 50, 6, 12, 25, 8.5]
  phi: [0.05, 0.05, 0.03, 0.1, 0.02, 0.05]
  f: [100, 63, 1000, 250, 125, 500]
---

## Enonce

Une sonde d'intensité p-p a un espaceur $\Delta r = [[dr]]\,\mathrm{mm}$. L'erreur de phase entre ses deux voies vaut $[[phi]]{}^\circ$. On mesure à $[[f]]\,\mathrm{Hz}$. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quel est l'indice pression-intensité résiduel $\delta_{pI0}$ de la sonde ?

## Formule

$$\delta_{pI0} = 10\log_{10}\frac{k\,\Delta r}{\varphi_e}$$

## Explication

La sonde estime le gradient de pression par la différence de phase entre les micros. Cette différence vaut $k\Delta r$ pour une onde plane axiale.

$k\Delta r = [[k]] \times [[drm]] = [[kdr]]\,\mathrm{rad}$. $\varphi_e = [[phr]]\,\mathrm{rad}$.

Rapport : [[rap]], soit $\delta_{pI0} = [[d]]\,\mathrm{dB}$.

Avec $K = 7\,\mathrm{dB}$, le champ mesuré doit avoir $\delta_{pI} < [[dK]]\,\mathrm{dB}$. Sinon l'erreur dépasse ±1 dB.

## En pratique

En basse fréquence, on prend un espaceur plus long (50 mm). En haute fréquence, un plus court, pour que $k\Delta r$ reste petit.

## Reference

Fahy, *Sound Intensity*, 2e éd. ; ISO 9614-1.

## Verification

```python
import math
g3 = lambda x: float(f"{x:.3g}")
k = 2*math.pi*f/343
kdr = k*dr/1000
phr = math.radians(phi)
reponse = 10*math.log10(kdr/phr)
assert kdr < 0.3 and reponse > 10
affiche = {"k": g3(k), "drm": dr/1000, "kdr": g3(kdr), "phr": f"{phr:.2e}", "rap": g3(kdr/phr),
           "d": round(reponse, 1), "dK": round(reponse - 7, 1)}
```
