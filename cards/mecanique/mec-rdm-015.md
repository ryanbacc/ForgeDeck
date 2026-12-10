---
schema_version: 0
id: mec-rdm-015
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [5]
niveau: 1
statut: brouillon
cours: cours-rdm
tags: [critère de résistance, matériau fragile, fonte]
choix:
  - texte: Critère de von Mises, comparé à la limite élastique
    pourquoi: Von Mises décrit le début de la plasticité des matériaux ductiles. Une fonte grise casse presque sans plasticité.
  - texte: Plus grande contrainte principale, comparée à la résistance en traction
    detail: critère de Rankine
    correct: true
  - texte: Contrainte moyenne de la section
    pourquoi: La rupture fragile part du point le plus tendu, pas de la moyenne.
---

## Enonce

Une pièce en fonte grise est fragile. Elle résiste environ trois fois mieux en compression qu'en traction.

## Question

Quel critère utiliser pour vérifier sa résistance ?

## Explication

Un matériau fragile casse quand la contrainte de traction maximale atteint sa résistance. On calcule les contraintes principales et on compare la plus grande traction à $R_m$ en traction. Le critère de von Mises ne fait pas de différence entre traction et compression : il ne convient pas ici. Pour les matériaux qui résistent différemment en traction et en compression, on utilise aussi Mohr-Coulomb.

## En pratique

Une craie en torsion casse selon une hélice à 45°. C'est la direction de la contrainte principale de traction. Un métal ductile en torsion casse au contraire selon une section droite.

## Reference

J. Lemaitre, J.-L. Chaboche, *Mécanique des matériaux solides*, Dunod.
