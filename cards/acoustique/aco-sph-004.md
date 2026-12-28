---
schema_version: 0
id: aco-sph-004
type: qcm
domaine: acoustique
sous_domaine: ondes-spheriques
notions: [4]
niveau: 1
statut: brouillon
symboles: {r: distance}
cours: cours-ondes-spheriques
tags: [divergence cylindrique, source linéique, bruit routier]
graphe: {y: 70 - n*log10(r/10), x: [r, 10, 1000, distance (m), log], p: [n, 10, 20, 10, '10 : route, 20 : point'], axe: niveau (dB), en: 80}
choix:
  - texte: 61 dB
    correct: true
  - texte: 52 dB
    pourquoi: "C'est −6 dB par doublement : le cas d'une source ponctuelle."
  - texte: 67 dB
    pourquoi: Il y a trois doublements de distance, pas un seul.
  - texte: 70 dB
    pourquoi: Le niveau baisse aussi pour une source linéique, mais moins vite.
---

## Enonce

Une route droite et très longue porte un trafic dense et continu. À $10\,\mathrm{m}$ de la route, on mesure $70\,\mathrm{dB}$. On néglige le sol et l'absorption de l'air.

## Question

Quel niveau attend-on à $80\,\mathrm{m}$ ?

## Formule

$$L_2 = L_1 - 10\log_{10}\frac{r_2}{r_1}$$

## Explication

Une source linéique incohérente rayonne une onde cylindrique. L'intensité décroît en $1/r$ : $-3\,\mathrm{dB}$ par doublement.

De 10 à 80 m, il y a trois doublements : $70 - 3 \times 3 = 61\,\mathrm{dB}$.

## En pratique

Loin de la route, quand la distance dépasse sa longueur vue, la décroissance repasse à 6 dB par doublement.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
correct = 0
assert abs(70 - 10*np.log10(8) - 61) < 0.1
```
