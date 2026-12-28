---
schema_version: 0
id: vib-rot-002
type: qcm
domaine: vibrations
sous_domaine: rotors
notions: [1]
niveau: 1
statut: brouillon
symboles: {L: longueur, D: diametre}
cours: cours-rotors
tags: [équilibrage dynamique, balourd de couple, plans de correction]
schema: [rotor, palier, rotor long, palier]
choix:
  - texte: Le rotor est équilibré, il ne vibrera pas
    pourquoi: "Le banc statique détecte seulement le décalage du centre de gravité, pas l'inclinaison de l'axe d'inertie."
  - texte: Il peut rester un balourd de couple, à corriger dans deux plans
    correct: true
  - texte: Il faut refaire l'équilibrage statique à vitesse nominale
    pourquoi: "Un balourd de couple ne crée aucun moment au repos. Le même essai ne le verra jamais."
  - texte: Il suffit d'ajouter une masse au milieu du rotor
    pourquoi: "Une masse unique corrige une force, pas un couple. Il faut deux masses opposées dans deux plans."
---

## Enonce

Un rotor long ($L/D = 4$) reste immobile dans toutes les positions sur un banc à couteaux. On le monte et il vibre fort à $1\times$, avec des paliers en opposition de phase.

## Question

Que conclure ?

## Explication

Le banc à couteaux prouve seulement que le centre de gravité est sur l'axe : équilibrage statique.

Deux balourds égaux, opposés, dans deux plans distants, créent un couple tournant. Le centre de gravité reste sur l'axe. En rotation, les paliers vibrent en opposition de phase.

On corrige sur une équilibreuse, avec des masses dans deux plans.

## En pratique

Un disque mince se corrige dans un plan. Un rotor long exige deux plans.

## Reference

ISO 21940-11, *Vibrations mécaniques — Équilibrage des rotors rigides*.
