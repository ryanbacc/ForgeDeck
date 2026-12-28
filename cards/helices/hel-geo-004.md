---
schema_version: 0
id: hel-geo-004
type: qcm
domaine: helices
sous_domaine: geometrie
notions: [4]
niveau: 2
statut: brouillon
symboles: {t: succion, w: sillage}
cours: cours-helice
tags: [rendement de carène, sillage, succion]
graphe: {y: (1-t)/(1-w), x: [w, 0, 0.5, coefficient de sillage w], p: [t, 0, 0.4, 0.18, succion t], axe: rendement de carène, en: 0.25}
choix:
  - texte: Oui, car l'hélice récupère une partie de l'énergie du sillage
    correct: true
  - texte: Non, aucun rendement ne dépasse 1
    pourquoi: "ηH n'est pas un rendement de conversion d'énergie. C'est un rapport de puissances définies différemment."
  - texte: Oui, mais seulement en marche arrière
    pourquoi: "C'est en marche avant, avec un sillage marqué, que ηH dépasse 1."
  - texte: Non, car la succion t augmente toujours la résistance
    pourquoi: "La succion pèse, mais un sillage w > t l'emporte."
---

## Enonce

Un navire a un coefficient de sillage $w = 0{,}25$ et un coefficient de succion $t = 0{,}18$.

## Question

Le rendement de carène $\eta_H = (1 - t)/(1 - w)$ peut-il dépasser 1 ?

## Formule

$$\eta_H = \frac{1 - t}{1 - w} = \frac{0{,}82}{0{,}75}$$

## Explication

Ici $\eta_H = 1{,}09$. L'hélice travaille dans l'eau ralentie par la coque. Elle produit sa poussée avec une vitesse d'avance plus faible, donc moins de puissance.

La succion (l'hélice aspire l'eau le long de la coque) retire une partie de ce gain.

## En pratique

Les navires pleins (pétroliers) ont un fort sillage et un $\eta_H$ souvent supérieur à 1,1. Mais leur sillage est aussi plus non uniforme : plus d'efforts instationnaires.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
