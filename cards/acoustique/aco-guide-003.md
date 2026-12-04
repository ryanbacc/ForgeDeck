---
schema_version: 0
id: aco-guide-003
type: numerique
domaine: acoustique
sous_domaine: guides
notions: [3]
niveau: 2
statut: brouillon
cours: cours-guides
tags: [vitesse de groupe, vitesse de phase, mode guidé]
reponse: 205.8
unite: '\mathrm{m/s}'
tolerance: 1%
parametres:
  r: [1.25, 1.5, 1.1, 2, 1.05, 3]
---

## Enonce

Dans un conduit rigide rempli d'air ($c = 343\,\mathrm{m/s}$), un mode non plan se propage à une fréquence égale à $[[r]]$ fois sa fréquence de coupure.

## Question

À quelle vitesse l'énergie de ce mode se propage-t-elle le long du conduit ?

## Formule

$$c_g = c\sqrt{1 - (f_c/f)^2}$$

## Explication

L'énergie se propage à la vitesse de groupe. Ici $f_c/f = [[q]]$, donc $c_g = 343 \times \sqrt{[[s2]]} = 343 \times [[s]] \approx [[cg]]\,\mathrm{m/s}$. La vitesse de phase vaut $c/[[s]] \approx [[cphi]]\,\mathrm{m/s}$, plus grande que $c$. On vérifie $c_\varphi\,c_g = c^2$. Image utile : une onde plane oblique qui rebondit sur les parois, avec un angle qui se ferme près de la coupure.

## En pratique

Une impulsion dans un long conduit arrive d'abord par l'onde plane, puis par les modes supérieurs, plus lents. La dispersion étale les signaux transitoires.

## Reference

Morse, Ingard, *Theoretical Acoustics*.

## Verification

```python
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
q = 1/r
s = np.sqrt(1 - q**2)
reponse = 343*s
affiche = {"q": g3(q), "s2": g3(1 - q**2), "s": g3(s), "cg": round(reponse), "cphi": round(343/s)}
```
