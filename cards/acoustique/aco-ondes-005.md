---
schema_version: 0
id: aco-ondes-005
type: qcm
domaine: acoustique
sous_domaine: ondes
notions: [1]
niveau: 2
statut: brouillon
symboles: {u: vitesse, t: temps, p: pression, rho: fluide}
cours: cours-ondes
tags: [linéarisation, équation d'Euler, terme convectif]
choix:
  - texte: Le terme convectif ρ (u·∇)u
    correct: true
  - texte: Le terme ρ ∂u/∂t
    pourquoi: "C'est le terme d'inertie, d'ordre 1. Il est gardé."
  - texte: Le gradient de pression ∇p
    pourquoi: "C'est la force motrice de l'onde. Sans lui, pas de propagation."
  - texte: La masse volumique au repos ρ₀
    pourquoi: "ρ₀ est l'état de référence. On linéarise autour de lui."
---

## Enonce

On linéarise l'équation d'Euler $\rho(\partial_t \mathbf{u} + (\mathbf{u}\cdot\nabla)\mathbf{u}) = -\nabla p$ autour d'un fluide au repos, pour de petites perturbations.

## Question

Quel terme disparaît ?

## Formule

$$\rho_0\, \frac{\partial \mathbf{u}}{\partial t} = -\nabla p$$

## Explication

$(\mathbf{u}\cdot\nabla)\mathbf{u}$ est un produit de deux perturbations : il est d'ordre 2. On le néglige.

Dans $\rho\,\partial_t\mathbf{u}$, on remplace aussi $\rho$ par $\rho_0$ : le reste $\rho'\,\partial_t\mathbf{u}$ est d'ordre 2.

## En pratique

En présence d'un écoulement moyen (tuyère, sillage), on linéarise autour de cet écoulement. Les termes convectifs liés à la vitesse moyenne restent alors.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*.
