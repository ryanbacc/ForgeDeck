---
schema_version: 0
id: mec-rdm-001
type: numerique
domaine: mecanique
sous_domaine: rdm
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [traction, loi de Hooke, allongement]
reponse: 0.606
unite: '\mathrm{mm}'
tolerance: 2%
---

## Enonce

Une tige d'acier de $1\,\mathrm{m}$ et de $10\,\mathrm{mm}$ de diamètre porte une charge de traction de $10\,\mathrm{kN}$. $E = 210\,\mathrm{GPa}$.

## Question

De combien s'allonge-t-elle ?

## Formule

$$\sigma = \frac{F}{A}$$

$$\Delta L = \frac{\sigma}{E}\,L$$

## Explication

$A = \pi \times 0{,}005^2 = 7{,}85\cdot10^{-5}\,\mathrm{m^2}$. $\sigma = 127\,\mathrm{MPa}$.

$\varepsilon = 127\cdot10^6/210\cdot10^9 = 6{,}1\cdot10^{-4}$. $\Delta L = 0{,}61\,\mathrm{mm}$.

La contrainte reste sous la limite élastique d'un acier courant (235 MPa) : Hooke s'applique.

## En pratique

Retiens l'ordre de grandeur : un acier chargé à la moitié de sa limite élastique s'allonge d'environ 0,05 %, soit 0,5 mm par mètre.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
import numpy as np
A = np.pi*0.005**2
reponse = 1e4/A/210e9*1000
```
