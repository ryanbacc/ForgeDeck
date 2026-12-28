---
schema_version: 0
id: hyd-trans-003
type: numerique
domaine: hydroacoustique
sous_domaine: transducteurs
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-transducteurs
tags: [Van Dyke, coefficient de couplage, résonance, antirésonance]
reponse: 0.4166
unite: ''
tolerance: 1%
---

## Enonce

On mesure l'admittance électrique d'un transducteur dans l'air. Le module passe par un maximum à $f_s = 10{,}0\,\mathrm{kHz}$ et par un minimum à $f_p = 11{,}0\,\mathrm{kHz}$.

## Question

Quel est le coefficient de couplage effectif $k_\mathrm{eff}$ ?

## Formule

$$k_\mathrm{eff}^2 = \frac{f_p^2 - f_s^2}{f_p^2}$$

## Explication

$k_\mathrm{eff}^2 = (121 - 100)/121 = 0{,}174$, donc $k_\mathrm{eff} \approx 0{,}42$. Dans le schéma de Van Dyke, $f_s$ est la résonance de la branche motionnelle $LC$. $f_p$ vient de l'ajout de la capacité bloquée $C_0$. Plus l'écart entre $f_s$ et $f_p$ est grand, plus le couplage est fort.

## En pratique

Un $k_\mathrm{eff}$ élevé permet une large bande après adaptation électrique. La mesure à l'analyseur d'impédance est le contrôle de base d'un transducteur.

## Reference

Sherman, Butler, *Transducers and Arrays for Underwater Sound*, Springer.

## Verification

```python
import math
reponse = math.sqrt((11**2 - 10**2)/11**2)
```
