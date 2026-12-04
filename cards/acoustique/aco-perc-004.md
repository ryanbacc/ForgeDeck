---
schema_version: 0
id: aco-perc-004
type: numerique
domaine: acoustique
sous_domaine: perception
notions: [4]
niveau: 1
statut: brouillon
cours: cours-perception
tags: [exposition quotidienne, LEX8h, valeurs d'action]
reponse: 85.98
unite: '\mathrm{dB(A)}'
tolerance: 2%
---

## Enonce

Un technicien passe $2\,\mathrm{h}$ par jour près d'un banc d'essai à $92\,\mathrm{dB(A)}$. Le reste de sa journée est calme (bruit négligeable).

## Question

Quel est son niveau d'exposition quotidien $L_{EX,8h}$ ?

## Formule

$$L_{EX,8h} = L_{Aeq,T} + 10\log_{10}\frac{T}{8\,\mathrm{h}}$$

## Explication

$L_{EX,8h} = 92 + 10\log_{10}(2/8) = 92 - 6{,}0 = 86{,}0\,\mathrm{dB(A)}$.

Il dépasse la valeur d'action supérieure de 85 dB(A). L'employeur doit mettre en place un programme de réduction et faire porter les protecteurs.

## En pratique

Règle des 3 dB : à 92 dB(A), la durée qui donne 85 dB(A) sur 8 h est d'environ 1 h 36.

## Reference

Code du travail, articles R4431-1 et suivants ; ISO 9612.

## Verification

```python
import math
reponse = 92 + 10*math.log10(2/8)
```
