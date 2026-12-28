---
schema_version: 0
id: mec-ef-009
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [7, 6]
niveau: 1
statut: brouillon
symboles: {V: volume, J: jacobien, xi: reference, eta: reference, zeta: reference}
cours: cours-ef-gauss
tags: [jacobien, élément isoparamétrique, qualité de maillage]
choix:
  - texte: Un élément est retourné ou trop déformé
    detail: det J ≤ 0 en un point
    correct: true
  - texte: Le matériau a un module d'Young négatif
    pourquoi: Le jacobien ne dépend que de la géométrie de l'élément, pas du matériau.
  - texte: Il manque des conditions aux limites
    pourquoi: Un manque d'appuis rend la matrice singulière (pivot nul). Ce n'est pas un problème de jacobien.
  - texte: Le pas de temps est trop grand
    pourquoi: Le jacobien est une propriété géométrique, calculée avant toute résolution.
---

## Enonce

Le solveur s'arrête avec le message « jacobien négatif » dans un élément.

## Question

Que signifie ce message ?

## Formule

$$dV = \det J\;d\xi\,d\eta\,d\zeta$$

## Explication

Chaque élément est l'image d'un élément de référence. Le déterminant du jacobien donne le rapport des volumes locaux. S'il devient nul ou négatif, la transformation replie l'élément sur lui-même : nœuds mal ordonnés, angle rentrant de plus de 180°, nœud milieu mal placé sur une arête courbe. Le calcul de raideur n'a alors plus de sens.

## En pratique

Contrôler la qualité du maillage avant le calcul : rapport de jacobien, angles, rapport d'aspect. En grandes déformations, des éléments peuvent se retourner en cours de calcul : il faut alors remailler ou raffiner.

## Reference

O. C. Zienkiewicz, R. L. Taylor, *The Finite Element Method*, Butterworth-Heinemann.
