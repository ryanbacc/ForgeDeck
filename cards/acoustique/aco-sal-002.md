---
schema_version: 0
id: aco-sal-002
type: qcm
domaine: acoustique
sous_domaine: salles
notions: [2]
niveau: 2
statut: brouillon
symboles: {T: reverberation, V: volume, S: aire, A: absorption}
cours: cours-salles
tags: [Sabine, similitude, temps de réverbération]
graphe: {y: 0.161*a/(6*al), x: [a, 2, 20, côté d'une salle cubique (m)], p: [al, 0.05, 0.8, 0.2, absorption α], axe: [réverbération (s), 0, 8], en: 5}
choix:
  - texte: Il double
    correct: true
  - texte: Il ne change pas
    pourquoi: "Les matériaux sont les mêmes, mais le rapport V/S change."
  - texte: Il est multiplié par 4
    pourquoi: "C'est le rapport des surfaces. T dépend du rapport V/A."
  - texte: Il est multiplié par 8
    pourquoi: "C'est le rapport des volumes. L'absorption croît aussi."
---

## Enonce

On construit une salle homothétique d'une salle existante : toutes les dimensions sont doublées. Les matériaux des parois sont les mêmes. On applique la formule de Sabine.

## Question

Comment varie le temps de réverbération ?

## Formule

$$T = \frac{0{,}161\, V}{\bar\alpha\, S}$$

## Explication

Le volume est multiplié par 8. La surface est multipliée par 4, donc $A$ aussi. $T \propto V/S$ est multiplié par 2.

Plus généralement, $T$ croît comme la dimension linéaire de la salle, à matériaux égaux.

## En pratique

C'est pourquoi les grandes salles sont plus réverbérantes. Une maquette au 1/10 doit utiliser des matériaux adaptés aux fréquences ×10.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.
