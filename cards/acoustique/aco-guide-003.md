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
---

## Enonce

Dans un conduit rigide rempli d'air ($c = 343\,\mathrm{m/s}$), un mode non plan se propage à une fréquence égale à $1{,}25$ fois sa fréquence de coupure.

## Question

À quelle vitesse l'énergie de ce mode se propage-t-elle le long du conduit ?

## Formule

$$c_g = c\sqrt{1 - (f_c/f)^2}$$

## Explication

L'énergie se propage à la vitesse de groupe. Ici $f_c/f = 0{,}8$, donc $c_g = 343 \times \sqrt{0{,}36} = 343 \times 0{,}6 \approx 206\,\mathrm{m/s}$. La vitesse de phase vaut $c/0{,}6 \approx 572\,\mathrm{m/s}$, plus grande que $c$. On vérifie $c_\varphi\,c_g = c^2$. Image utile : une onde plane oblique qui rebondit sur les parois, avec un angle qui se ferme près de la coupure.

## En pratique

Une impulsion dans un long conduit arrive d'abord par l'onde plane, puis par les modes supérieurs, plus lents. La dispersion étale les signaux transitoires.

## Reference

Morse, Ingard, *Theoretical Acoustics*.

## Verification

```python
import numpy as np
reponse = 343*np.sqrt(1 - 0.8**2)
```
