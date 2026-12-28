---
schema_version: 0
id: aco-ondes-010
type: qcm
domaine: acoustique
sous_domaine: ondes
notions: [4]
niveau: 1
statut: brouillon
symboles: {lambda: onde, c: son, f: frequence}
cours: cours-ondes
tags: [compréhension, fréquence, longueur d'onde, changement de milieu]
schema: [interface, air, eau]
graphe: {y: c/f, x: [f, 100, 10000, fréquence (Hz), log], p: [c, 340, 1500, 343, célérité (m/s)], axe: [longueur d'onde (m), log], en: 1000}
choix:
  - texte: La fréquence
    correct: true
  - texte: La longueur d'onde
    pourquoi: "Elle change : $\\lambda = c/f$ et la célérité passe de 343 à 1480 m/s. La longueur d'onde est environ 4 fois plus grande dans l'eau."
  - texte: La célérité
    pourquoi: La célérité dépend du milieu. Elle est environ 4 fois plus grande dans l'eau.
  - texte: Le nombre d'onde
    pourquoi: "$k = \\omega/c$ : il change avec la célérité."
---

## Enonce

Une onde sonore de $1\,\mathrm{kHz}$ passe de l'air dans l'eau.

## Question

Quelle grandeur reste la même des deux côtés de l'interface ?

## Formule

$$\lambda = \frac{c}{f}$$

## Explication

L'interface oscille au rythme de l'onde incidente. Elle impose ce rythme à l'onde transmise : la fréquence se conserve. La célérité change avec le milieu, donc la longueur d'onde change aussi : environ $34\,\mathrm{cm}$ dans l'air, $1{,}5\,\mathrm{m}$ dans l'eau.

## En pratique

Un hydrophone et un micro qui captent la même source voient le même spectre en fréquence, pas les mêmes longueurs d'onde.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
