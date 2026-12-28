---
schema_version: 0
id: mat-alg-002
type: qcm
domaine: maths
sous_domaine: algebre-lineaire
notions: [2]
niveau: 1
statut: brouillon
symboles: {A: matrice, Q: modes, Lambda: propres, I: identite}
cours: cours-algebre-edp
tags: [matrice symétrique, théorème spectral, orthogonalité]
choix:
  - texte: Valeurs propres réelles, vecteurs propres orthogonaux
    correct: true
  - texte: Valeurs propres toutes positives
    pourquoi: "Il faut en plus que la matrice soit définie positive."
  - texte: Valeurs propres distinctes
    pourquoi: "Des valeurs propres multiples sont possibles, par exemple pour l'identité."
  - texte: La matrice est inversible
    pourquoi: "Une valeur propre peut être nulle, comme pour une structure libre."
---

## Enonce

Une matrice $A$ est réelle et symétrique : $A^T = A$.

## Question

Que garantit le théorème spectral ?

## Formule

$$A = Q \Lambda Q^T, \quad Q^T Q = I$$

## Explication

Une matrice réelle symétrique a des valeurs propres réelles. Elle se diagonalise dans une base orthonormée de vecteurs propres.

Positivité et inversibilité demandent des hypothèses en plus.

## En pratique

C'est pourquoi les matrices de masse et de raideur donnent des fréquences réelles et des modes orthogonaux. Utilise `eigh`, plus rapide et plus stable que `eig` pour ces matrices.

## Reference

Strang, *Introduction to Linear Algebra*, 5e éd.
