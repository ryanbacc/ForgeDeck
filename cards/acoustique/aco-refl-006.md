---
schema_version: 0
id: aco-refl-006
type: qcm
domaine: acoustique
sous_domaine: reflexion
notions: [1, 3]
niveau: 1
statut: brouillon
symboles: {Z_1: milieu, Z_2: milieu, rho: fluide, c: son}
cours: cours-reflexion
tags: [compréhension, interface air-eau, désadaptation d'impédance]
schema: [interface, air, eau]
graphe: {y: 4*z/(1+z)**2*100, x: [z, 1, 10000, rapport d'impédances, log], axe: [énergie transmise (%), log], en: 3600}
choix:
  - texte: Leurs impédances caractéristiques sont très différentes
    correct: true
  - texte: L'eau absorbe le son
    pourquoi: L'absorption dans l'eau est très faible. Le son est réfléchi à l'interface, pas absorbé.
  - texte: La surface de l'eau n'est jamais plane
    pourquoi: Les vagues diffusent un peu le son, mais une surface parfaitement plane réfléchirait autant.
  - texte: L'onde va trop vite dans l'eau pour entrer
    pourquoi: La différence de célérité change l'angle de réfraction. La quantité réfléchie dépend surtout du rapport des impédances.
---

## Enonce

Une personne parle au bord d'une piscine. Un plongeur sous l'eau l'entend très mal.

## Question

Pourquoi presque tout le son est-il réfléchi à la surface ?

## Formule

$$\tau_I = \frac{4 Z_1 Z_2}{(Z_1+Z_2)^2}$$

## Explication

Le rapport $\rho c$ eau / air vaut environ 3600. Une onde ne passe bien que si les deux milieux ont des impédances proches. Ici $\tau_I \approx 4/3600 \approx 0{,}1\,\%$ : 99,9 % de l'énergie est réfléchie. La transmission perd environ 30 dB.

## En pratique

Même raison pour le gel d'échographie : il supprime la couche d'air entre la sonde et la peau.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
