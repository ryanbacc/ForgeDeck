---
schema_version: 0
id: aco-aero-001
type: qcm
domaine: acoustique
sous_domaine: aeroacoustique
notions: [1]
niveau: 2
statut: brouillon
symboles: {t: temps, rho: fluide, u_i: vitesse, "p'": fluctuation}
cours: cours-aeroacoustique
tags: [analogie de Lighthill, tenseur de Lighthill]
choix:
  - texte: Elle n'est valable qu'à faible nombre de Mach
    pourquoi: "L'équation est exacte à tout Mach. C'est le modèle simple de la source, ρ₀uᵢuⱼ, qui suppose un faible Mach."
  - texte: Elle néglige la viscosité
    pourquoi: "Le tenseur des contraintes visqueuses τᵢⱼ fait partie de Tᵢⱼ. On le néglige souvent ensuite, mais l'équation le contient."
  - texte: C'est une réécriture exacte des équations du fluide ; l'approximation porte sur le modèle de la source
    correct: true
  - texte: Elle suppose que la turbulence ne rayonne pas en champ proche
    pourquoi: "Aucune hypothèse de ce type. La difficulté est de connaître Tᵢⱼ, pas de séparer champ proche et champ lointain."
---

## Enonce

L'équation de Lighthill est une équation des ondes dans un milieu au repos. Son second membre contient la dérivée seconde du tenseur $T_{ij}$.

## Question

Quelle affirmation est juste ?

## Formule

$$\partial_t^2\rho' - c_0^2\Delta\rho' = \partial_i\partial_j T_{ij}$$

$$T_{ij} = \rho u_i u_j - \tau_{ij}$$

$$\quad + (p' - c_0^2\rho')\delta_{ij}$$

## Explication

Lighthill combine les équations de continuité et de quantité de mouvement sans approximation. Tout ce qui n'est pas propagation linéaire au repos passe dans $T_{ij}$ : convection, réfraction par l'écoulement, viscosité, non-isentropie. L'équation est donc exacte, mais pas fermée : $T_{ij}$ dépend de la solution. L'approximation habituelle, $T_{ij} \approx \rho_0 u_i u_j$, suppose un faible Mach et un écoulement isentropique.

## En pratique

C'est le principe des méthodes hybrides : un calcul CFD donne $T_{ij}$, puis une intégrale de Green donne le rayonnement. La qualité du résultat dépend surtout de la qualité de la source calculée.

## Reference

Goldstein, *Aeroacoustics*.
