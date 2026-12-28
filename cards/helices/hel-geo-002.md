---
schema_version: 0
id: hel-geo-002
type: numerique
domaine: helices
sous_domaine: geometrie
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-helice
tags: [coefficient de poussée, KT, poussée]
reponse: 210
unite: '\mathrm{kN}'
tolerance: 2%
---

## Enonce

Une hélice de $4\,\mathrm{m}$ tourne à $2\,\mathrm{tr/s}$ dans l'eau de mer ($\rho = 1025\,\mathrm{kg/m^3}$). Au point de fonctionnement, $K_T = 0{,}20$.

## Question

Quelle poussée développe-t-elle ?

## Formule

$$T = K_T\, \rho\, n^2 D^4$$

## Explication

$T = 0{,}20 \times 1025 \times 2^2 \times 4^4 = 0{,}20 \times 1025 \times 4 \times 256 = 2{,}10\cdot10^5\,\mathrm{N}$, soit $210\,\mathrm{kN}$.

La poussée varie en $D^4$ : à $K_T$ et $n$ égaux, 10 % de diamètre en plus donne 46 % de poussée en plus.

## En pratique

Contrôle de cohérence : la poussée doit valoir la résistance de la coque divisée par $(1 - t)$.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
reponse = 0.20*1025*2**2*4**4/1e3
```
