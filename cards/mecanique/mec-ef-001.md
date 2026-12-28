---
schema_version: 0
id: mec-ef-001
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [1]
niveau: 2
statut: brouillon
symboles: {Omega: domaine, sigma: contrainte, u: deplacement, varepsilon: deformation, v: test, t: force, Gamma: bord}
cours: cours-elements-finis
tags: [formulation faible, conditions aux limites, Neumann]
choix:
  - texte: Elle apparaît d'elle-même dans le second membre (condition naturelle)
    correct: true
  - texte: Elle doit être imposée directement sur les degrés de liberté
    pourquoi: "C'est le cas des déplacements imposés (conditions essentielles)."
  - texte: Elle est perdue dans la formulation faible
    pourquoi: "L'intégration par parties la fait apparaître comme un terme de bord."
  - texte: Elle impose de réduire l'ordre des éléments
    pourquoi: "Le type de condition n'impose pas l'ordre des éléments."
---

## Enonce

On passe de la forme forte à la forme faible d'un problème d'élasticité, par intégration par parties. Sur une partie du bord, on impose un effort surfacique (condition de Neumann).

## Question

Comment cette condition entre-t-elle dans la formulation ?

## Formule

$$\int_\Omega \sigma(u) : \varepsilon(v)\,\mathrm{d}\Omega = \int_{\Gamma_N} t \cdot v\,\mathrm{d}\Gamma$$

## Explication

L'intégration par parties fait apparaître une intégrale de bord. Sur la partie où l'effort est connu, on y remplace la traction par sa valeur : elle passe au second membre.

Les déplacements imposés, eux, sont « essentiels » : on les impose à l'espace des solutions, et les fonctions test s'y annulent.

## En pratique

Un bord sans condition est un bord libre : effort nul. C'est automatique en éléments finis, ce qui cache parfois un oubli d'appui.

## Reference

Zienkiewicz, Taylor, *The Finite Element Method*, vol. 1.
