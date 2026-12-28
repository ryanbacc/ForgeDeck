---
schema_version: 0
id: hyd-tl-001
type: numerique
domaine: hydroacoustique
sous_domaine: pertes
notions: [1]
niveau: 1
statut: brouillon
symboles: {H: profondeur, r: distance}
cours: cours-propagation
tags: [divergence cylindrique, transition, guide d'onde]
schema: [mer, source, récepteur, fond à 100 m]
graphe: {y: 20*log10(H)+10*log10(r*1000/H), x: [r, 1, 100, distance (km), log], p: [H, 20, 1000, 100, hauteur d'eau (m), log], axe: perte (dB), en: 10}
reponse: 60
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Une source est dans un océan peu profond de hauteur $H = 100\,\mathrm{m}$. On modélise la divergence par une loi sphérique jusqu'à $H$, puis cylindrique. On néglige l'absorption et les pertes au fond.

## Question

Quelle est la perte de propagation à $10\,\mathrm{km}$ ?

## Formule

$$TL = 20\log_{10}H + 10\log_{10}\frac{r}{H}$$

## Explication

Partie sphérique : $20\log_{10}100 = 40\,\mathrm{dB}$. Partie cylindrique : $10\log_{10}(10\,000/100) = 20\,\mathrm{dB}$. Total : $60\,\mathrm{dB}$.

En sphérique pur, on aurait $80\,\mathrm{dB}$. Le guide gagne 20 dB à cette distance.

## En pratique

En petits fonds, la réalité est entre les deux : les pertes au fond ajoutent souvent 5 à 15 dB à cette loi.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
import numpy as np
reponse = 20*np.log10(100) + 10*np.log10(10e3/100)
```
