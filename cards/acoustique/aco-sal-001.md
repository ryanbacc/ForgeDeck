---
schema_version: 0
id: aco-sal-001
type: numerique
domaine: acoustique
sous_domaine: salles
notions: [1, 2]
niveau: 1
statut: brouillon
cours: cours-salles
tags: [Sabine, temps de réverbération, aire d'absorption]
reponse: 0.961
unite: '\mathrm{s}'
tolerance: 2%
---

## Enonce

Une salle mesure $10 \times 8 \times 3\,\mathrm{m}$. Le coefficient d'absorption moyen des parois vaut $\bar\alpha = 0{,}15$.

## Question

Quel est le temps de réverbération selon Sabine ?

## Formule

$$A = \bar\alpha\, S$$

$$T = \frac{0{,}161\, V}{A}$$

## Explication

$V = 240\,\mathrm{m^3}$. $S = 2(80 + 30 + 24) = 268\,\mathrm{m^2}$. $A = 0{,}15 \times 268 = 40{,}2\,\mathrm{m^2}$.

$T = 0{,}161 \times 240/40{,}2 = 0{,}96\,\mathrm{s}$.

$\bar\alpha = 0{,}15$ est faible : Sabine reste valable.

## En pratique

Pour une salle de réunion, on vise environ 0,6 s. Il faudrait ici presque doubler l'aire d'absorption.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
S = 2*(80 + 30 + 24)
reponse = 0.161*240/(0.15*S)
```
