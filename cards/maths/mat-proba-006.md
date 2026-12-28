---
schema_version: 0
id: mat-proba-006
type: numerique
domaine: maths
sous_domaine: probabilites
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-probabilites
tags: [propagation des incertitudes, niveau de pression, décibel]
reponse: 0.4343
unite: '\mathrm{dB}'
tolerance: 2%
parametres:
  u: [5, 10, 2, 20]
---

## Enonce

Un microphone mesure une pression efficace $p$ avec une incertitude-type relative de [[u]] %. On calcule le niveau $L_p = 20\log_{10}(p/p_0)$.

## Question

Quelle est l'incertitude-type sur $L_p$, en décibels ?

## Formule

$$\frac{\partial L_p}{\partial p} = \frac{20}{p\,\ln 10}$$

$$u_L = \frac{20}{\ln 10}\,\frac{u_p}{p}$$

## Explication

On dérive le logarithme : $d(\log_{10} p) = dp/(p\ln 10)$. Le facteur $20/\ln 10$ vaut 8,69.

Donc $u_L = 8{,}69 \times [[ur]] = [[uL]]\,\mathrm{dB}$. L'incertitude absolue en décibels ne dépend que de l'incertitude relative sur $p$.

Si l'incertitude porte sur une grandeur énergétique (intensité, puissance), le facteur devient $10/\ln 10 = 4{,}34$.

## En pratique

Retiens : 10 % sur la pression donnent environ 0,9 dB. Une classe 1 de sonomètre ($\pm 1\,\mathrm{dB}$ environ) correspond donc à un peu plus de 10 % sur la pression.

## Reference

JCGM 100, *Guide pour l'expression de l'incertitude de mesure* (GUM).

## Verification

```python
import numpy as np
reponse = 20/np.log(10)*u/100
affiche = {"ur": u/100, "uL": f"{reponse:.3g}"}
```
