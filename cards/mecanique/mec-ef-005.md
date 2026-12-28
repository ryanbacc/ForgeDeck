---
schema_version: 0
id: mec-ef-005
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [5]
niveau: 2
statut: brouillon
cours: cours-elements-finis
tags: [verrouillage en cisaillement, éléments linéaires, flexion]
schema: [poutre, encastre-libre, force, charge, poutre mince]
choix:
  - texte: Trop raide, à cause du verrouillage en cisaillement
    correct: true
  - texte: Trop souple, car les éléments linéaires sont pauvres
    pourquoi: "Un modèle en déplacements converge par en dessous en flèche : il est trop raide, pas trop souple."
  - texte: Exact, car la flexion est linéaire
    pourquoi: "Le champ de flexion varie linéairement dans l'épaisseur, mais un hexaèdre linéaire ne le représente pas sans cisaillement parasite."
  - texte: Instable, avec des modes parasites
    pourquoi: "Ce risque vient de l'intégration réduite, pas de l'intégration complète."
---

## Enonce

On maille une poutre mince en flexion avec une seule couche d'hexaèdres linéaires (8 nœuds), en intégration complète.

## Question

Que donne le modèle pour la flèche ?

## Formule

$$\delta_\mathrm{EF} \ll \delta_\mathrm{exact}$$

## Explication

L'élément linéaire ne sait pas représenter une flexion pure sans créer un cisaillement parasite. Ce cisaillement absorbe de l'énergie : l'élément paraît très raide.

La flèche peut être sous-estimée d'un facteur 10 ou plus, et les fréquences propres surestimées.

## En pratique

Utilise des éléments quadratiques, plusieurs couches, des éléments à modes incompatibles, ou des coques et poutres pour les structures minces.

## Reference

Cook, Malkus, Plesha, Witt, *Concepts and Applications of Finite Element Analysis*, 4e éd.
