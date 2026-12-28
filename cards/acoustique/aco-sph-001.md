---
schema_version: 0
id: aco-sph-001
type: qcm
domaine: acoustique
sous_domaine: ondes-spheriques
notions: [1]
niveau: 1
statut: brouillon
symboles: {Delta L: niveau, r: distance}
cours: cours-ondes-planes
tags: [divergence sphérique, champ libre]
schema: [source, source, toi, '2 m, puis 8 m']
choix:
  - texte: −6 dB
    pourquoi: C'est l'effet d'un seul doublement de distance. Ici la distance est multipliée par 4.
  - texte: −12 dB
    correct: true
  - texte: −24 dB
    pourquoi: Ce serait une décroissance en 1/r⁴ de l'intensité.
  - texte: −3 dB
    pourquoi: C'est la divergence cylindrique (source linéaire), et pour un seul doublement.
widget_verso: onde-spherique
---

## Enonce

Une petite source rayonne en champ libre. On s'éloigne de $2\,\mathrm{m}$ à $8\,\mathrm{m}$, toujours en champ lointain.

## Question

Comment varie le niveau de pression ?

## Formule

$$\Delta L = -20\log_{10}\frac{r_2}{r_1}$$

## Explication

En onde sphérique, la pression décroît en $1/r$. Distance multipliée par 4 : $-20\log_{10}4 = -12\,\mathrm{dB}$, soit deux fois −6 dB.

## En pratique

Une route chargée se comporte comme une source linéaire : −3 dB seulement par doublement de distance. Un écran ou le sol modifient aussi ces lois.

## Reference

Bies, Hansen, *Engineering Noise Control*, 5e éd., chap. 5.

## Verification

```python
import numpy as np
assert round(-20*np.log10(8/2)) == -12
correct = 1
```
