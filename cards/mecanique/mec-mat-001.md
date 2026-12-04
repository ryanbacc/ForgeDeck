---
schema_version: 0
id: mec-mat-001
type: qcm
domaine: mecanique
sous_domaine: materiaux
notions: [1]
niveau: 1
statut: brouillon
cours: cours-materiaux
tags: [essai de traction, limite conventionnelle, aluminium]
choix:
  - texte: La résistance à la traction R_m
    pourquoi: "R_m est la contrainte maximale avant rupture. La pièce serait déjà déformée de façon permanente bien avant."
  - texte: La limite conventionnelle R_p0,2
    correct: true
  - texte: La contrainte où la courbe quitte la droite de Hooke, lue à l'œil
    pourquoi: "Ce point est mal défini et dépend de la résolution de la mesure. On ne l'utilise pas."
  - texte: E fois 0,2 %
    pourquoi: "Ce serait la contrainte d'une droite élastique prolongée. Elle ignore la plasticité réelle."
---

## Enonce

Un alliage d'aluminium est testé en traction. La courbe ne présente aucun palier : elle s'incurve progressivement après la partie linéaire.

## Question

Quelle grandeur sert de limite élastique pour le dimensionnement ?

## Formule

$$\varepsilon_\mathrm{plastique} = 0{,}2\,\%$$

## Explication

Sans palier, on définit une limite conventionnelle. On trace une parallèle à la droite élastique, décalée de 0,2 % en déformation. Son intersection avec la courbe donne $R_{p0{,}2}$.

Après décharge depuis cette contrainte, il reste 0,2 % de déformation permanente.

## En pratique

Les fiches matière des alliages d'aluminium, de titane et des aciers inoxydables donnent $R_{p0{,}2}$, pas $R_e$.

## Reference

Ashby, Jones, *Engineering Materials 1*.
