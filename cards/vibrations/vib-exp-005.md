---
schema_version: 0
id: vib-exp-005
type: numerique
domaine: vibrations
sous_domaine: experimental
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-experimental
tags: [MAC, corrélation calcul-essai, déformée]
reponse: 0.762
unite: ''
tolerance: 1%
---

## Enonce

On compare une déformée calculée $\varphi_a = (1, 2, 3)$ et une déformée mesurée $\varphi_b = (1, 2, 1)$, sur trois points.

## Question

Quelle est la valeur du MAC entre ces deux vecteurs ?

## Formule

$$\mathrm{MAC} = \frac{(\varphi_a^T\varphi_b)^2}{(\varphi_a^T\varphi_a)(\varphi_b^T\varphi_b)}$$

## Explication

$\varphi_a^T\varphi_b = 1 + 4 + 3 = 8$. $\varphi_a^T\varphi_a = 14$. $\varphi_b^T\varphi_b = 6$.

$\mathrm{MAC} = 64/84 = 0{,}76$.

Le troisième point diffère d'un facteur 3, et pourtant le MAC reste à 0,76. C'est le carré d'un cosinus : il pardonne beaucoup.

## En pratique

On exige souvent un MAC supérieur à 0,9 pour apparier deux modes. Avec peu de points de mesure, même ce seuil peut masquer de vraies différences.

## Reference

Ewins, *Modal Testing*, 2e éd.

## Verification

```python
import numpy as np
a = np.array([1, 2, 3.])
b = np.array([1, 2, 1.])
reponse = (a @ b)**2/((a @ a)*(b @ b))
```
