---
schema_version: 0
id: mec-rdm-009
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [2]
niveau: 1
statut: brouillon
symboles: {sigma: contrainte, 'y': fibre, M: flechissant, I: quadratique}
cours: cours-rdm
tags: [flexion, axe neutre, traction et compression]
schema: [poutre, appuye-appuye, force, charge]
graphe: {y: -2*M*y, x: [y, -0.5, 0.5, 'hauteur (bas −0,5, haut 0,5)'], p: [M, 0.2, 3, 1, moment (relatif)], axe: contrainte (relatif), en: 0.5}
choix:
  - texte: Fibre du haut comprimée, fibre du bas tendue, contrainte nulle au milieu
    correct: true
  - texte: Toute la section est tendue
    pourquoi: Sans effort normal, la résultante des contraintes est nulle. Il faut donc de la compression d'un côté.
  - texte: Fibre du haut tendue, fibre du bas comprimée
    pourquoi: La poutre fléchit vers le bas. Le haut raccourcit (compression), le bas s'allonge (traction).
  - texte: Contrainte maximale au milieu de la hauteur
    pourquoi: Au milieu se trouve l'axe neutre. La contrainte normale y est nulle. Elle est maximale aux fibres extrêmes.
---

## Enonce

Une poutre rectangulaire repose sur deux appuis. Une charge verticale vers le bas s'applique au milieu.

## Question

Comment se répartit la contrainte normale dans la section du milieu ?

## Formule

$$\sigma(y) = -\frac{M\,y}{I}$$

## Explication

La poutre se courbe vers le bas. La fibre supérieure raccourcit : elle est comprimée. La fibre inférieure s'allonge : elle est tendue. Entre les deux, la contrainte varie linéairement. Elle s'annule sur l'axe neutre, qui passe par le centre de gravité de la section (flexion simple, matériau homogène).

## En pratique

Le béton résiste mal en traction. On met donc les armatures en acier en bas d'une poutre sur deux appuis, et en haut au-dessus d'un appui de console.

## Reference

S. Timoshenko, *Résistance des matériaux*, Dunod.
