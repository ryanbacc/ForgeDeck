---
schema_version: 0
id: mec-stab-001
type: numerique
domaine: mecanique
sous_domaine: stabilite
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-stabilite
tags: [flambement, Euler, charge critique]
reponse: 16.28
unite: '\mathrm{kN}'
tolerance: 2%
---

## Enonce

Une barre ronde pleine en acier ($E = 210\,\mathrm{GPa}$) a un diamètre $d = 20\,\mathrm{mm}$ et une longueur $L = 1\,\mathrm{m}$. Elle est articulée à ses deux extrémités et comprimée selon son axe.

## Question

Quelle est la charge critique de flambement d'Euler ?

## Formule

$$P_\mathrm{cr} = \frac{\pi^2 E I}{L^2}$$

$$I = \frac{\pi d^4}{64}$$

## Explication

$I = \pi \times 0{,}02^4/64 = 7{,}85\cdot10^{-9}\,\mathrm{m^4}$.

$P_\mathrm{cr} = \pi^2 \times 210\cdot10^9 \times 7{,}85\cdot10^{-9}/1^2 = 16{,}3\,\mathrm{kN}$.

La contrainte correspondante vaut $P_\mathrm{cr}/A = 52\,\mathrm{MPa}$, bien en dessous de la limite élastique. La barre flambe avant de plastifier.

## En pratique

Pour une barre élancée, la rigidité $EI$ fixe la tenue, pas la résistance du matériau. Un acier plus résistant n'aide pas : $E$ est le même.

## Reference

Timoshenko, Gere, *Theory of Elastic Stability*.

## Verification

```python
import math
I = math.pi*0.02**4/64
reponse = math.pi**2*210e9*I/1**2/1e3
```
