---
schema_version: 0
id: hel-sil-001
type: qcm
domaine: helices
sous_domaine: sillage
notions: [1]
niveau: 2
statut: brouillon
symboles: {w: sillage, V: avance}
cours: cours-sillage
tags: [sillage nominal, sillage effectif, égalité de poussée]
schema: [helice, maquette, hélice, sillage]
choix:
  - texte: L'hélice aspire et accélère la couche limite de la coque
    correct: true
  - texte: La mesure nominale ignore la rotation de l'hélice
    pourquoi: "La rotation du sillage existe, mais elle ne réduit pas la composante axiale moyenne."
  - texte: Le sillage effectif est mesuré en eau libre
    pourquoi: "On l'identifie avec les courbes en eau libre, mais il reste celui derrière la coque."
  - texte: L'écart vient d'une erreur de mesure du sillage nominal
    pourquoi: "C'est un effet physique systématique, pas une erreur."
---

## Enonce

Un essai de maquette donne un sillage nominal $w_n = 0{,}25$, mesuré sans hélice. L'essai d'autopropulsion, par égalité de poussée, donne $w_e = 0{,}20$.

## Question

Pourquoi le sillage effectif est-il plus faible ?

## Formule

$$w = 1 - \frac{V_a}{V}$$

## Explication

L'hélice crée une dépression en amont. Elle aspire le fluide lent de la couche limite et l'accélère. La vitesse qu'elle voit est donc plus forte que la vitesse mesurée sans elle. $w_e$ intègre aussi l'interaction entre les tourbillons de l'hélice et la couche limite.

## En pratique

Pour le calcul instationnaire, on part du sillage nominal mesuré, puis on le corrige vers un sillage effectif. Sur un sous-marin, cet écart pèse beaucoup.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
