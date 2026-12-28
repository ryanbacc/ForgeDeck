---
schema_version: 0
id: aco-refl-005
type: qcm
domaine: acoustique
sous_domaine: reflexion
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-reflexion
tags: [surface libre, paroi molle, Lloyd, hydrophone]
choix:
  - texte: Environ +6 dB
    pourquoi: "C'est le cas d'une paroi rigide (R = +1) : les deux ondes s'ajoutent en phase."
  - texte: Environ +3 dB
    pourquoi: Ce serait une addition incohérente. Ici l'onde réfléchie est cohérente avec l'onde incidente.
  - texte: Environ −7,6 dB
    detail: '|p| = 2 P sin kd'
    correct: true
  - texte: Environ 0 dB
    pourquoi: Ce serait vrai loin de la surface, en moyenne sur la profondeur. Près de la surface, l'onde réfléchie annule presque l'onde incidente.
---

## Enonce

Une onde plane de $100\,\mathrm{Hz}$ monte verticalement vers la surface de la mer, $c = 1500\,\mathrm{m/s}$. Un hydrophone est à $0{,}5\,\mathrm{m}$ sous la surface. La surface est plane.

## Question

Quel niveau mesure-t-il, par rapport à l'onde incidente seule ?

## Formule

$$R = \frac{Z_2 - Z_1}{Z_2 + Z_1} \approx -1$$

$$|p| = 2P\,|\sin kd|$$

## Explication

L'air a une impédance 3600 fois plus faible que l'eau : la surface est une paroi molle, $R \approx -1$. La pression y est presque nulle. À la profondeur $d$, $|p| = 2P|\sin kd|$. Ici $\lambda = 15\,\mathrm{m}$ et $kd = 0{,}209$ : $|p| = 0{,}416\,P$, soit $-7{,}6\,\mathrm{dB}$. Le gain de $+6\,\mathrm{dB}$ n'apparaît qu'à $d = \lambda/4 = 3{,}75\,\mathrm{m}$.

## En pratique

Un hydrophone ou un sonar trop près de la surface perd ses basses fréquences. C'est l'effet miroir de Lloyd : la perte croît de $6\,\mathrm{dB}$ par octave quand la fréquence baisse.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
import math
k = 2 * math.pi * 100 / 1500
g = 20 * math.log10(2 * abs(math.sin(k * 0.5)))
assert abs(g + 7.6) < 0.1
correct = 2
```
