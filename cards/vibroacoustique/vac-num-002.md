---
schema_version: 0
id: vac-num-002
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [2]
niveau: 3
statut: brouillon
symboles: {k: onde}
cours: cours-simulation
tags: [éléments de frontière, fréquences irrégulières, Burton-Miller]
choix:
  - texte: Aux fréquences propres de la cavité intérieure, avec paroi molle
    correct: true
  - texte: Aux fréquences propres de la structure dans le vide
    pourquoi: "Le problème vient de la formulation intégrale, pas de la structure."
  - texte: À la fréquence critique de la coque
    pourquoi: "La coïncidence est une physique réelle, pas un artefact de méthode."
  - texte: À toutes les fréquences au-dessus de 6 éléments par longueur d'onde
    pourquoi: "Ce critère porte sur la précision du maillage, pas sur l'unicité."
---

## Enonce

On calcule le rayonnement extérieur d'un corps fermé par une méthode d'éléments de frontière classique (formulation de Helmholtz directe). À certaines fréquences, les résultats deviennent faux, alors que rien de physique ne s'y passe.

## Question

Où se trouvent ces fréquences ?

## Formule

$$\text{non-unicité} \Leftrightarrow k = k_{mn}^{\mathrm{int}}$$

## Explication

L'équation intégrale extérieure a les mêmes singularités que le problème intérieur associé. Aux fréquences propres de la cavité intérieure (avec une condition de Dirichlet pour la forme directe), la solution n'est plus unique.

Ce sont des artefacts numériques. Les corrections CHIEF ou Burton-Miller les suppriment.

## En pratique

Pour un corps de grande taille, ces fréquences sont nombreuses dès les moyennes fréquences. Vérifie que le logiciel applique Burton-Miller.

## Reference

Marburg, Nolte (dir.), *Computational Acoustics of Noise Propagation in Fluids*.
