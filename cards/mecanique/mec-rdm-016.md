---
schema_version: 0
id: mec-rdm-016
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [6]
niveau: 2
statut: brouillon
cours: cours-rdm
tags: [fatigue, congé de raccordement, concentration de contrainte]
choix:
  - texte: Prendre un acier de limite élastique plus élevée, sans changer la forme
    pourquoi: Les aciers à haute résistance sont plus sensibles à l'entaille. Le gain en fatigue est souvent faible.
  - texte: Augmenter le rayon du congé à l'épaulement
    detail: baisse de K_t
    correct: true
  - texte: Rendre la surface plus rugueuse pour mieux tenir les roulements
    pourquoi: Une surface rugueuse crée des micro-entailles. Elle réduit la limite d'endurance.
  - texte: Réduire le diamètre de l'arbre pour l'alléger
    pourquoi: La contrainte nominale augmente comme 1/d³ en flexion. La durée de vie chute.
---

## Enonce

Un arbre tournant casse en fatigue à un épaulement. Le congé de raccordement a un petit rayon.

## Question

Quelle modification améliore le plus sa tenue en fatigue ?

## Explication

Un petit congé crée une forte concentration de contrainte ($K_t$ de 2 à 3). En fatigue, c'est la contrainte locale qui compte. Un plus grand rayon peut ramener $K_t$ vers 1,3 à 1,5. La contrainte locale baisse alors de moitié, et la durée de vie augmente de plusieurs décades sur la courbe de Wöhler. L'état de surface et les contraintes résiduelles de compression (galetage, grenaillage) aident aussi.

## En pratique

Les fissures de fatigue partent presque toujours d'un détail : congé, trou, filetage, soudure, rayure. Soigner ces détails est plus efficace que changer de matériau.

## Reference

R. E. Peterson, W. D. Pilkey, *Peterson's Stress Concentration Factors*, Wiley.
