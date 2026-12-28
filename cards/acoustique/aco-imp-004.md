---
schema_version: 0
id: aco-imp-004
type: ordre-grandeur
domaine: acoustique
sous_domaine: impedance
notions: [4]
niveau: 1
statut: brouillon
symboles: {rho: fluide, c: son}
cours: cours-ondes-planes
tags: [impédance caractéristique, air, eau]
reponse: 3600
unite: ''
facteur: 2
---

## Enonce

On compare l'impédance caractéristique $\rho c$ de l'eau de mer et celle de l'air, à température ambiante.

## Question

Quel est l'ordre de grandeur du rapport $(\rho c)_\mathrm{eau}/(\rho c)_\mathrm{air}$ ?

## Formule

$$\frac{(\rho c)_\mathrm{eau}}{(\rho c)_\mathrm{air}} = \frac{1{,}5\cdot10^6}{413}$$

## Explication

Air : $1{,}2 \times 343 \approx 413\,\mathrm{Pa{\cdot}s/m}$. Eau : $1000 \times 1480 \approx 1{,}5\cdot10^6\,\mathrm{Pa{\cdot}s/m}$.

Le rapport vaut environ 3600. La densité donne un facteur 800, la célérité un facteur 4,3.

## En pratique

À intensité égale, la pression dans l'eau est 60 fois plus forte ($10\log_{10}3600 \approx 35{,}5\,\mathrm{dB}$). Avec le changement de référence (+26 dB), l'écart de niveau atteint environ 61,5 dB.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
reponse = 1.48e6/413
```
