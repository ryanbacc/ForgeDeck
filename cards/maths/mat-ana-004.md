---
schema_version: 0
id: mat-ana-004
type: numerique
domaine: maths
sous_domaine: analyse
notions: [4]
niveau: 1
statut: brouillon
cours: cours-edo-analyse
tags: [logarithmes, calcul mental, décibels]
graphe: {y: 10*log10(x), x: [x, 1, 100, puissance (×), log], axe: gain (dB), en: 50}
reponse: 17
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Une puissance est multipliée par 50. On veut le gain en décibels de tête, avec $\log_{10}2 \approx 0{,}3$.

## Question

Quel est ce gain ?

## Formule

$$10\log_{10} 50 = 10\left(2 - \log_{10}2\right)$$

## Explication

$50 = 100/2$. Donc $10\log_{10}50 = 20 - 3 = 17\,\mathrm{dB}$.

Autres repères : ×2 = 3 dB, ×4 = 6 dB, ×5 = 7 dB, ×10 = 10 dB.

## En pratique

En amplitude (pression, tension), le même rapport 50 donne 34 dB, car on prend $20\log_{10}$.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
import numpy as np
reponse = 10*np.log10(50)
```
