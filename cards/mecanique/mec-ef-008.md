---
schema_version: 0
id: mec-ef-008
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [7]
niveau: 2
statut: brouillon
cours: cours-ef-gauss
tags: [intégration réduite, hourglass, quadrangle]
choix:
  - texte: Un verrouillage en cisaillement
    pourquoi: Le verrouillage rend le modèle trop raide. Ici, il est au contraire trop souple. L'intégration réduite combat justement le verrouillage.
  - texte: Un défaut du mailleur, sans lien avec l'intégration
    pourquoi: Le motif en zigzag sur des éléments réguliers est la signature d'un mode à énergie nulle, lié à l'intégration.
  - texte: Des modes parasites à énergie nulle (hourglass)
    detail: le point central ne voit pas la déformation
    correct: true
  - texte: Un mode de corps rigide mal bloqué
    pourquoi: Un mouvement de corps rigide déplace le modèle en bloc. Il ne déforme pas chaque élément en zigzag.
---

## Enonce

Un modèle de plaque utilise des quadrangles linéaires avec **un seul** point de Gauss par élément. La déformée montre un motif en zigzag, élément par élément. La flèche est beaucoup trop grande.

## Question

Quelle est la cause la plus probable ?

## Explication

Avec 1 point au centre, certains modes de déformation (en forme de sablier) ne créent aucune déformation au centre. Le point de Gauss ne les voit pas : ils ont une énergie nulle. Le maillage peut alors se déformer sans résistance. Les logiciels ajoutent un contrôle d'hourglass (raideur artificielle). On vérifie que l'énergie d'hourglass reste faible devant l'énergie de déformation.

## En pratique

Charges ponctuelles et zones peu maillées favorisent ce problème. Répartir la charge sur plusieurs nœuds et raffiner le maillage aident aussi.

## Reference

T. Belytschko, W. K. Liu, B. Moran, *Nonlinear Finite Elements for Continua and Structures*, Wiley.
