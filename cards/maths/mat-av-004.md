---
schema_version: 0
id: mat-av-004
type: qcm
domaine: maths
sous_domaine: analyse-vectorielle
notions: [4]
niveau: 2
statut: brouillon
symboles: {u: vitesse, t: temps, p: pression, varphi: potentiel, Delta: laplacien}
cours: cours-analyse-vectorielle
tags: [rot grad, potentiel des vitesses, équation d'Euler linéarisée, vorticité]
choix:
  - texte: Parce que div rot = 0 dans l'équation d'Euler
    pourquoi: Cette identité sert si l'on prend la divergence. Elle conduit à l'équation des ondes, pas à l'absence de rotationnel.
  - texte: Parce qu'une onde acoustique est longitudinale par définition
    pourquoi: C'est la conclusion, pas la preuve. Il faut montrer que la vorticité ne peut pas naître.
  - texte: Parce que le laplacien de la pression est nul
    pourquoi: Le laplacien de p vaut (1/c²) ∂²p/∂t². Il n'est pas nul et ne joue aucun rôle ici.
  - texte: Parce que rot grad p = 0, donc la vorticité ne varie pas dans le temps
    correct: true
---

## Enonce

Un fluide parfait est au repos, sans vorticité. Une perturbation acoustique y naît. On utilise l'équation d'Euler linéarisée.

## Question

Pourquoi peut-on écrire la vitesse acoustique sous la forme $\mathbf{u} = \mathrm{grad}\,\varphi$ ?

## Formule

$$\rho_0\frac{\partial \mathbf{u}}{\partial t} = -\mathrm{grad}\,p$$

$$\mathrm{rot}\,\mathrm{grad} = 0$$

## Explication

On prend le rotationnel de l'équation d'Euler. Le second membre devient $-\mathrm{rot}\,\mathrm{grad}\,p = 0$.

Il reste $\partial(\mathrm{rot}\,\mathbf{u})/\partial t = 0$. La vorticité reste égale à sa valeur initiale, donc nulle.

Un champ irrotationnel dérive d'un potentiel : $\mathbf{u} = \mathrm{grad}\,\varphi$. Alors $p = -\rho_0\,\partial\varphi/\partial t$.

L'identité $\mathrm{rot}\,\mathrm{rot} = \mathrm{grad}\,\mathrm{div} - \Delta$ montre aussi que, pour ce champ, $\Delta\mathbf{u} = \mathrm{grad}\,\mathrm{div}\,\mathbf{u}$.

## En pratique

La viscosité et un écoulement porteur cisaillé créent de la vorticité. Près d'une paroi, dans la couche limite acoustique, le potentiel seul ne suffit plus.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*, 3e éd.
