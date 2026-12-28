---
schema_version: 0
id: mat-alg-003
type: qcm
domaine: maths
sous_domaine: algebre-lineaire
notions: [3]
niveau: 2
statut: brouillon
symboles: {M: matrice, L: cholesky, K: matrice, 'y': vecteur, x: "vecteur des déplacements"}
cours: cours-algebre-edp
tags: [problème généralisé, eigh, symétrie]
choix:
  - texte: "eigh(K, M) garde la symétrie : valeurs réelles, modes M-orthogonaux"
    correct: true
  - texte: "Les deux sont équivalents, eigh est juste plus court"
    pourquoi: "inv(M) @ K n'est pas symétrique : eig peut rendre des valeurs légèrement complexes."
  - texte: "eig(inv(M) @ K) est plus précis, car il évite la factorisation"
    pourquoi: "Inverser M explicitement coûte cher et ajoute des erreurs d'arrondi."
  - texte: "eigh ne marche que si M est l'identité"
    pourquoi: "eigh accepte un second argument M symétrique défini positif."
---

## Enonce

On veut les modes d'un modèle : $K\mathbf{x} = \omega^2 M\mathbf{x}$, avec $K$ et $M$ symétriques, $M$ définie positive. Deux codes sont proposés : `scipy.linalg.eigh(K, M)` et `numpy.linalg.eig(inv(M) @ K)`.

## Question

Pourquoi préférer le premier ?

## Formule

$$M = L L^T$$

$$L^{-1} K L^{-T}\, \mathbf{y} = \omega^2 \mathbf{y}$$

## Explication

`eigh` factorise $M$ (Cholesky) et se ramène à un problème symétrique. Les valeurs propres sortent réelles, triées, et les vecteurs sont normés par rapport à $M$.

$M^{-1}K$ n'est pas symétrique. `eig` le traite comme une matrice quelconque : petites parties imaginaires parasites, vecteurs non orthogonaux, calcul plus lent.

## En pratique

Pour les grands modèles creux, `scipy.sparse.linalg.eigsh(K, M=M, sigma=0)` donne les premiers modes sans tout calculer.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
