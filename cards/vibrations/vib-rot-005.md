---
schema_version: 0
id: vib-rot-005
type: numerique
domaine: vibrations
sous_domaine: rotors
notions: [4]
niveau: 1
statut: brouillon
cours: cours-rotors
tags: [engrènement, raie, bandes latérales]
reponse: 575
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Un pignon de 23 dents tourne à $1500\,\mathrm{tr/min}$. Il engrène avec une roue de 61 dents.

## Question

À quelle fréquence apparaît la raie d'engrènement ?

## Formule

$$f_e = Z_1\,f_{r1} = Z_2\,f_{r2}$$

## Explication

$f_{r1} = 1500/60 = 25\,\mathrm{Hz}$. $f_e = 23 \times 25 = 575\,\mathrm{Hz}$.

La roue donne le même résultat : elle tourne à $25 \times 23/61 = 9{,}43\,\mathrm{Hz}$, et $61 \times 9{,}43 = 575\,\mathrm{Hz}$.

Un défaut sur une dent du pignon module l'engrènement à chaque tour : bandes latérales à $575 \pm 25\,\mathrm{Hz}$.

## En pratique

L'espacement des bandes latérales identifie l'arbre défectueux : 25 Hz pour le pignon, 9,4 Hz pour la roue.

## Reference

Randall, *Vibration-based Condition Monitoring*.

## Verification

```python
reponse = 23*1500/60
```
