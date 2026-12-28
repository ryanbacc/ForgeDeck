---
schema_version: 0
id: vib-sdof-008
type: numerique
domaine: vibrations
sous_domaine: sdof
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-sdof
tags: [identification, masse ajoutée, fréquence propre]
reponse: 1.1364
unite: '\mathrm{kg}'
tolerance: 2%
---

## Enonce

Un sous-ensemble a une fréquence propre de $120\,\mathrm{Hz}$. On y fixe une masse de $0{,}5\,\mathrm{kg}$ au point où le mode est en translation pure. La fréquence descend à $100\,\mathrm{Hz}$.

## Question

Quelle est la masse modale du sous-ensemble ?

## Formule

$$\left(\frac{f_1}{f_2}\right)^2 = \frac{m + \Delta m}{m}$$

$$m = \frac{\Delta m}{(f_1/f_2)^2 - 1}$$

## Explication

$(120/100)^2 = 1{,}44$. Donc $m = 0{,}5/0{,}44 = 1{,}14\,\mathrm{kg}$. La raideur suit : $k = (2\pi \cdot 120)^2 \times 1{,}14 \approx 6{,}5\cdot10^5\,\mathrm{N/m}$.

La méthode suppose que la masse ajoutée ne change pas la forme du mode.

## En pratique

Le même effet fausse les mesures : un accéléromètre de 10 g sur une tôle légère baisse les fréquences propres. Vérifier que la masse du capteur est petite devant la masse modale locale.

## Reference

Ewins, *Modal Testing: Theory, Practice and Application*, 2e éd.

## Verification

```python
f1, f2, dm = 120, 100, 0.5
reponse = dm/((f1/f2)**2 - 1)
```
