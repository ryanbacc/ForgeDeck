---
schema_version: 0
id: mec-ef-007
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [7]
niveau: 1
statut: brouillon
cours: cours-ef-methode
tags: [post-traitement, contraintes, points de Gauss, barre]
choix:
  - texte: Aux nœuds, car ce sont les inconnues du calcul
    pourquoi: Les déplacements nodaux sont précis. Les contraintes, elles, sont des dérivées calculées dans l'élément, puis extrapolées aux nœuds.
  - texte: Au milieu de chaque élément
    detail: point de Gauss de la règle à 1 point
    correct: true
  - texte: Elles sont aussi précises partout dans l'élément
    pourquoi: L'effort EF est constant par élément, alors que l'effort exact varie linéairement. Il n'est juste qu'en un point.
---

## Enonce

Une barre encastrée porte une charge axiale répartie uniforme. On la maille avec des éléments linéaires à 2 nœuds. L'effort normal exact varie linéairement le long de la barre.

## Question

Où l'effort normal calculé est-il exact ?

## Explication

Avec des éléments linéaires, l'effort normal est constant dans chaque élément. Il vaut la moyenne de l'effort exact sur l'élément, donc l'effort exact au milieu. Ce point est le point de Gauss de la règle à 1 point. Aux nœuds, l'erreur est maximale : une demi-variation de l'effort sur l'élément. Les déplacements aux nœuds, eux, sont exacts dans ce cas 1D.

## En pratique

En 2D et 3D aussi, les contraintes sont meilleures aux points de Gauss. Les valeurs aux nœuds affichées par les logiciels sont extrapolées et lissées. Un grand écart entre valeurs lissées et non lissées signale un maillage trop grossier.

## Reference

O. C. Zienkiewicz, R. L. Taylor, *The Finite Element Method*, Butterworth-Heinemann.
