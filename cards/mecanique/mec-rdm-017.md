---
schema_version: 0
id: mec-rdm-017
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [6]
niveau: 1
statut: brouillon
cours: cours-rdm
tags: [courbe de Wöhler, limite d'endurance, aluminium]
choix:
  - texte: Il n'a pas de vraie limite d'endurance. On conçoit pour un nombre de cycles fini
    correct: true
  - texte: Sa limite d'endurance est égale à sa limite élastique
    pourquoi: Aucun métal n'a une endurance aussi haute. Elle vaut en général moins de la moitié de R_m.
  - texte: Sa limite d'endurance est atteinte dès 1000 cycles
    pourquoi: Sous 1000 cycles, on parle de fatigue oligocyclique. La courbe continue de descendre bien au-delà.
---

## Enonce

Pour l'acier, la courbe de Wöhler devient presque horizontale vers $10^6$ à $10^7$ cycles. Pour un alliage d'aluminium, elle continue de descendre.

## Question

Que signifie cela pour la conception d'une pièce en aluminium ?

## Explication

L'acier a une limite d'endurance : sous ce niveau, la pièce supporte un nombre de cycles pratiquement illimité. Les alliages d'aluminium n'en ont pas. On donne donc une résistance à un nombre de cycles fixé, souvent $10^7$ ou $5\cdot10^8$. La pièce a une durée de vie finie, même à faible contrainte. Il faut l'estimer et prévoir des inspections.

## En pratique

C'est la base de la tolérance aux dommages en aéronautique : les structures en aluminium sont inspectées à intervalles fixés pour trouver les fissures avant la rupture.

## Reference

S. Suresh, *Fatigue of Materials*, Cambridge University Press.
