---
schema_version: 0
id: mat-edp-004
type: qcm
domaine: maths
sous_domaine: edp
notions: [4]
niveau: 1
statut: brouillon
symboles: {p: pression, 'n': normale}
cours: cours-algebre-edp
tags: [conditions aux limites, Neumann, paroi rigide]
choix:
  - texte: "La dérivée normale de la pression est nulle (Neumann)"
    correct: true
  - texte: "La pression est nulle (Dirichlet)"
    pourquoi: "C'est la paroi molle, comme la surface de l'eau vue de l'eau."
  - texte: "La pression égale ρc fois la vitesse (impédance)"
    pourquoi: "C'est une condition de paroi absorbante, ou une condition de sortie en onde plane."
  - texte: Aucune condition n'est nécessaire
    pourquoi: "Sans condition au bord, le problème n'a pas de solution unique."
---

## Enonce

On résout l'équation de Helmholtz dans une cavité. Une paroi est rigide et immobile.

## Question

Quelle condition impose-t-on sur cette paroi ?

## Formule

$$\rho_0\, j\omega\, u_n = -\frac{\partial p}{\partial n} = 0$$

## Explication

La paroi ne bouge pas : la vitesse normale du fluide y est nulle. Par l'équation d'Euler, le gradient normal de pression est nul.

C'est pourquoi la pression est **maximale** (ventre) contre une paroi rigide.

## En pratique

Dans un code éléments finis acoustique, Neumann homogène est la condition par défaut : une frontière sans condition est une paroi rigide.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
