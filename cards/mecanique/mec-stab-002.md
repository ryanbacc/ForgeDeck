---
schema_version: 0
id: mec-stab-002
type: qcm
domaine: mecanique
sous_domaine: stabilite
notions: [1]
niveau: 1
statut: brouillon
symboles: {E: young, I: quadratique, L: longueur}
cours: cours-stabilite
tags: [longueur de flambement, conditions d'appui, console]
schema: [poutre, encastre-libre, compression, charge centrée, L]
graphe: {y: 1/k**2, x: [k, 0.5, 2, longueur de flambement / L], axe: [charge critique (×), 0, 4], en: 1}
choix:
  - texte: Divisée par 2
    pourquoi: "La longueur de flambement double, et elle intervient au carré."
  - texte: Multipliée par 4
    pourquoi: "C'est le cas bi-encastré, avec L_f = L/2. Ici l'appui est moins bon, pas meilleur."
  - texte: Divisée par 4
    correct: true
  - texte: Divisée par 8
    pourquoi: "La longueur intervient au carré dans la formule d'Euler, pas au cube."
---

## Enonce

Un poteau est d'abord articulé à ses deux extrémités. On le remplace par le même poteau, de même longueur, encastré en pied et libre en tête. La charge reste centrée.

## Question

Comment varie la charge critique d'Euler ?

## Formule

$$P_\mathrm{cr} = \frac{\pi^2 E I}{L_f^2}$$

## Explication

Bi-articulé : $L_f = L$. Encastré-libre : la déformée est un quart d'onde de sinus. Elle équivaut à la moitié d'un poteau bi-articulé de longueur $2L$.

Donc $L_f = 2L$, et la charge critique est divisée par $2^2 = 4$.

## En pratique

Mâts, poteaux en console, tiges de vérin sortie : c'est le cas le plus défavorable. Vérifier toujours la longueur de flambement réelle, pas la longueur géométrique.

## Reference

Timoshenko, Gere, *Theory of Elastic Stability*.
