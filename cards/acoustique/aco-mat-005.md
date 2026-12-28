---
schema_version: 0
id: aco-mat-005
type: qcm
domaine: acoustique
sous_domaine: materiaux
notions: [3]
niveau: 2
statut: brouillon
symboles: {A_2: materiau, A_1: vide, S: aire}
cours: cours-traitements
tags: [salle réverbérante, ISO 354, coefficient de Sabine]
choix:
  - texte: Oui, un coefficient d'absorption ne peut pas dépasser 1
    pourquoi: "C'est vrai de l'absorption physique en onde plane, pas du coefficient de Sabine mesuré sur un échantillon fini."
  - texte: Non, c'est un effet de bord de l'échantillon en champ diffus
    correct: true
  - texte: Non, c'est normal en incidence normale au tube d'impédance
    pourquoi: "Au tube, α_0 reste entre 0 et 1. Le dépassement vient de la salle réverbérante."
  - texte: Oui, la salle n'était pas assez réverbérante
    pourquoi: "Une salle mal diffuse fausse la mesure, mais le dépassement de 1 a une cause connue et normale."
---

## Enonce

Un rapport d'essai en salle réverbérante (ISO 354) donne $\alpha_s = 1{,}08$ à $1\,\mathrm{kHz}$ pour une laine de $10\,\mathrm{cm}$.

## Question

Cette valeur prouve-t-elle une erreur de mesure ?

## Formule

$$\alpha_s = \frac{A_2 - A_1}{S}$$

## Explication

On mesure l'aire d'absorption ajoutée par l'échantillon, divisée par sa surface $S$.

Les bords de l'échantillon diffractent l'onde. Il absorbe plus que sa surface géométrique. $\alpha_s$ peut donc dépasser 1.

Au tube d'impédance, l'échantillon remplit la section. $\alpha_0$ reste entre 0 et 1, mais en incidence normale seulement.

## En pratique

Pour un calcul de Sabine, on plafonne souvent $\alpha_s$ à 1, ou on utilise la valeur pondérée $\alpha_w$ de l'ISO 11654.

## Reference

ISO 354, *Mesurage de l'absorption acoustique en salle réverbérante*.
