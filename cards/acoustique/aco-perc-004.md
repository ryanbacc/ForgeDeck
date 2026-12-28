---
schema_version: 0
id: aco-perc-004
type: qcm
domaine: acoustique
sous_domaine: perception
notions: [4]
niveau: 1
statut: brouillon
symboles: {T: duree}
cours: cours-perception
tags: [compréhension, exposition au bruit, dose, règle des 3 dB]
graphe: {y: 8/2**((L-85)/3), x: [L, 80, 100, niveau au poste (dB(A))], axe: durée à dose égale (h), en: 85}
choix:
  - texte: 'La diviser par 2'
    correct: true
  - texte: 'La garder, car 3 dB s''entendent à peine'
    pourquoi: 'L''oreille le remarque peu, mais l''énergie reçue double.'
  - texte: 'La diviser par 3'
    pourquoi: 'Les décibels ne sont pas une échelle linéaire. +3 dB correspond à un facteur 2.'
  - texte: 'La diviser par 10'
    pourquoi: 'Ce serait pour +10 dB.'
---

## Enonce

Un poste de travail devient plus bruyant de **3 dB**. On veut garder la même dose de bruit sur la journée.

## Question

Que faut-il faire de la durée d'exposition ?

## Formule

$$L_{EX,8h} = L_{Aeq,T} + 10\log_{10}\frac{T}{8\,\mathrm{h}}$$

## Explication

**Le mot.** Le niveau d'exposition ramène tout le bruit d'une journée à un niveau constant sur 8 heures.

**L'image.** Un seau sous un robinet. Si le débit double, le seau se remplit deux fois plus vite. La dose est la quantité d'eau, pas le débit.

**Ce qui joue.** +3 dB : durée ÷2. +10 dB : durée ÷10. Durée ÷4 : niveau d'exposition −6 dB.

**La même idée ailleurs.** La fatigue d'un matériau s'additionne aussi : peu de cycles forts abîment autant que beaucoup de cycles faibles. L'échange n'y suit pas la même loi.

## Calcul

**Données.** Un technicien passe $2\,\mathrm{h}$ par jour près d'un banc d'essai à $92\,\mathrm{dB(A)}$. Le reste de sa journée est calme (bruit négligeable).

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
assert abs(reponse - 85.98) <= 0.02*abs(reponse)
correct = 0
```
