---
schema_version: 0
id: vib-exp-002
type: numerique
domaine: vibrations
sous_domaine: experimental
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-experimental
tags: [cohérence, rapport signal sur bruit]
reponse: 9.54
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une mesure de FRF donne une cohérence $\gamma^2 = 0{,}9$ à une fréquence. On suppose que le bruit est seulement sur la sortie et sans lien avec l'entrée.

## Question

Quel est le rapport signal sur bruit de la sortie à cette fréquence, en dB ?

## Formule

$$\mathrm{RSB} = \frac{\gamma^2}{1 - \gamma^2}$$

## Explication

$\gamma^2$ est la part de la puissance de sortie expliquée par l'entrée. Le reste, $1 - \gamma^2$, est le bruit.

$\mathrm{RSB} = 0{,}9/0{,}1 = 9$, soit $9{,}5\,\mathrm{dB}$.

Une cohérence de 0,9 paraît bonne, mais elle laisse un bruit à seulement 10 dB sous le signal.

## En pratique

La cohérence chute aussi pour d'autres raisons : non-linéarité, fuite spectrale, entrées multiples non mesurées. Elle ne se traduit en RSB que si le bruit est la seule cause.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
import numpy as np
reponse = 10*np.log10(0.9/0.1)
```
