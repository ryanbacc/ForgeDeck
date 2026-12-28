---
schema_version: 0
id: aco-mat-002
type: qcm
domaine: acoustique
sous_domaine: materiaux
notions: [1]
niveau: 2
statut: brouillon
symboles: {sigma: passage, e: epaisseur, rho: fluide, c: son}
cours: cours-traitements
tags: [résistivité, impédance de surface, matériau poreux]
schema: [absorbant, laine dense, épaisseur égale]
choix:
  - texte: L'impédance de surface est trop forte, l'onde se réfléchit avant d'entrer
    correct: true
  - texte: Le matériau est trop épais, l'onde s'y atténue trop
    pourquoi: "Une forte atténuation interne serait favorable. Le problème est l'entrée de l'onde."
  - texte: La porosité ouverte augmente avec la densité
    pourquoi: "Comprimer une laine réduit la taille des pores et la porosité, ce qui augmente la résistivité."
  - texte: Un matériau dense absorbe uniquement les basses fréquences
    pourquoi: "Ce comportement décrit plutôt une membrane. Un poreux trop résistif réfléchit à toutes les fréquences."
---

## Enonce

On remplace une laine légère par une laine très comprimée, de résistivité dix fois plus forte, à épaisseur égale. Le coefficient d'absorption baisse.

## Question

Quelle est la cause principale ?

## Formule

$$Z_s \approx \sigma\,e$$

Valable en basse fréquence, pour une couche mince.

## Explication

L'absorption exige deux choses : que l'onde entre, puis qu'elle soit dissipée.

Une résistivité trop forte donne une impédance de surface très supérieure à $\rho c$. L'onde se réfléchit en surface et peu d'énergie entre.

Optimum pratique : résistance totale de la couche $\sigma e$ de l'ordre de 1 à 3 fois $\rho c$.

## En pratique

Plus dense n'est pas mieux. On choisit la laine selon sa résistivité et son épaisseur.

## Reference

Cox, D'Antonio, *Acoustic Absorbers and Diffusers*, 3e éd.
