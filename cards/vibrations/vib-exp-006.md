---
schema_version: 0
id: vib-exp-006
type: numerique
domaine: vibrations
sous_domaine: experimental
notions: [4]
niveau: 1
statut: brouillon
cours: cours-experimental
tags: [accéléromètre, masse ajoutée, effet de charge]
reponse: 488
unite: '\mathrm{Hz}'
tolerance: 1%
---

## Enonce

Un panneau léger a un mode à $500\,\mathrm{Hz}$. Au point de mesure, sa masse modale vaut $0{,}2\,\mathrm{kg}$. On y colle un accéléromètre de $10\,\mathrm{g}$.

## Question

Quelle fréquence mesure-t-on ?

## Formule

$$f' = \frac{f}{\sqrt{1 + m_a/m}}$$

## Explication

$m_a/m = 0{,}01/0{,}2 = 0{,}05$. $f' = 500/\sqrt{1{,}05} = 488\,\mathrm{Hz}$.

Le décalage de 12 Hz dépasse la précision attendue d'une analyse modale.

## En pratique

Sur une structure légère, utilise un capteur miniature (moins de 1 g) ou un vibromètre laser. Sinon, déplace le capteur et vérifie que la fréquence ne bouge pas.

## Reference

Ewins, *Modal Testing*, 2e éd.

## Verification

```python
import numpy as np
reponse = 500/np.sqrt(1 + 0.01/0.2)
```
