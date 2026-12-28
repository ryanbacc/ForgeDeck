---
schema_version: 0
id: hel-sil-003
type: qcm
domaine: helices
sous_domaine: sillage
notions: [3]
niveau: 2
statut: brouillon
symboles: {m: sillage, Z: pales}
cours: cours-sillage
tags: [appendices, barres en croix, choix du nombre de pales]
choix:
  - texte: 4 pales
    pourquoi: "La poussée répond aux harmoniques 4, 8, 12 : toutes forcées par les barres."
  - texte: 6 pales
    pourquoi: "L'harmonique 12, forte, est un multiple de 4."
  - texte: 7 pales
    correct: true
  - texte: 8 pales
    pourquoi: "Les harmoniques 8 et 16 sont des multiples de 4."
---

## Enonce

Un sous-marin a 4 barres de plongée et de direction en croix, devant l'hélice. Elles créent 4 défauts de sillage identiques, à $90{}^\circ$ les uns des autres.

## Question

Quel nombre de pales limite le mieux la fluctuation de poussée ?

## Formule

$$\text{sillage} : m = 4, 8, 12, \ldots$$

$$\text{poussée} : m = Z, 2Z, 3Z, \ldots$$

## Explication

Quatre défauts identiques ne créent que les harmoniques multiples de 4. La poussée ne répond qu'aux harmoniques multiples de $Z$. Avec $Z = 7$, la première coïncidence est à l'ordre 28, très faible. Avec 4, 6 ou 8 pales, une coïncidence existe dès l'ordre 4, 8 ou 12. Attention : les efforts transverses répondent à $mZ \pm 1$, donc à 8 pour $Z = 7$.

## En pratique

On retrouve souvent 7 pales derrière une croix. Le choix de $Z$ résulte d'un compromis entre poussée et efforts transverses.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
