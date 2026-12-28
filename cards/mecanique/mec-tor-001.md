---
schema_version: 0
id: mec-tor-001
type: numerique
domaine: mecanique
sous_domaine: torsion-cisaillement
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-torsion
tags: [torsion, arbre plein, contrainte de cisaillement]
reponse: 39.79
unite: '\mathrm{MPa}'
tolerance: 2%
---

## Enonce

Un arbre plein en acier, de diamètre $d = 40\,\mathrm{mm}$, transmet un couple $T = 500\,\mathrm{N{\cdot}m}$.

## Question

Quelle est la contrainte de cisaillement maximale ?

## Formule

$$\tau_\mathrm{max} = \frac{T\,R}{J} = \frac{16\,T}{\pi d^3}$$

## Explication

$J = \pi d^4/32 = 2{,}51\cdot10^{-7}\,\mathrm{m^4}$ et $R = 20\,\mathrm{mm}$.

$\tau_\mathrm{max} = 16 \times 500/(\pi \times 0{,}04^3) = 39{,}8\,\mathrm{MPa}$.

Elle règne à la surface. La contrainte croît linéairement depuis zéro sur l'axe.

## En pratique

Le cœur d'un arbre plein travaille peu. Un arbre creux de même masse transmet un couple plus grand : on le préfère pour les lignes d'arbres longues.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
import math
reponse = 16*500/(math.pi*0.04**3)/1e6
```
