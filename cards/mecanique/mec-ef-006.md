---
schema_version: 0
id: mec-ef-006
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [6, 5]
niveau: 1
statut: brouillon
symboles: {sigma: contrainte, r: angle, lambda: singularite}
cours: cours-elements-finis
tags: [convergence, raffinement local, singularité]
graphe: {y: 200*h**(-n), x: [h, 0.05, 1, taille de maille (relatif), log], p: [n, 0, 0.6, 0.5, singularité (0 = congé)], axe: [contrainte (MPa), 100, 1000, log], en: 0.25}
choix:
  - texte: Le pic est une singularité et n'a pas de valeur physique
    correct: true
  - texte: Le maillage converge, il faut prendre la valeur la plus fine
    pourquoi: "Une valeur qui croît sans limite quand h diminue ne converge pas."
  - texte: Il faut passer en éléments linéaires
    pourquoi: "Le type d'élément ne supprime pas une singularité de la géométrie."
  - texte: Le matériau a plastifié
    pourquoi: "Le calcul est élastique linéaire : il ne modélise pas la plasticité."
---

## Enonce

Un modèle élastique a un angle rentrant vif (sans congé). On raffine le maillage dans le coin : la contrainte maximale passe de 200 à 300, puis 450 MPa, sans se stabiliser.

## Question

Que conclure ?

## Formule

$$\sigma \propto r^{-\lambda}, \quad 0 < \lambda < 1$$

## Explication

En élasticité, un angle vif rentrant donne une contrainte infinie au sommet. Raffiner fait monter le pic sans fin : il n'y a pas de convergence.

La vraie pièce a un rayon de fabrication. Il faut le modéliser, ou lire les contraintes à une distance du coin.

## En pratique

Vérifie toujours la convergence d'une contrainte locale en raffinant deux fois. Une valeur qui ne se stabilise pas est un artefact.

## Reference

Cook, Malkus, Plesha, Witt, *Concepts and Applications of Finite Element Analysis*, 4e éd.
