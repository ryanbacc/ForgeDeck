---
schema_version: 0
id: vib-impedance-004
type: qcm
domaine: vibrations
sous_domaine: impedance
notions: [4]
niveau: 1
statut: brouillon
symboles: {F: force, m: masse, v: vitesse, U: tension, L: inductance, I: courant, k: raideur, C: capacite, c: amortissement, R: resistance}
cours: cours-impedance-mecanique
tags: [analogie électrique, analogie impédance, masse]
choix:
  - texte: Une inductance
    correct: true
  - texte: Un condensateur
    pourquoi: "C'est vrai dans l'analogie mobilité (force ↔ courant). Ici, force ↔ tension."
  - texte: Une résistance
    pourquoi: "La résistance correspond à l'amortisseur visqueux."
  - texte: Un générateur de courant
    pourquoi: "Un générateur représente une source de force ou de vitesse, pas une masse."
---

## Enonce

On utilise l'analogie « impédance » : la force correspond à la tension, la vitesse au courant.

## Question

À quel composant électrique correspond une masse ?

## Formule

$$F = j\omega m\, v \quad\leftrightarrow\quad U = j\omega L\, I$$

## Explication

L'impédance d'une masse vaut $j\omega m$. Celle d'une inductance vaut $j\omega L$. Masse ↔ inductance.

De même : ressort $k/(j\omega)$ ↔ condensateur $1/(j\omega C)$, avec $C = 1/k$. Amortisseur $c$ ↔ résistance $R$.

## En pratique

L'analogie mobilité garde la topologie : des éléments en parallèle mécaniquement restent en parallèle électriquement. C'est souvent plus pratique pour dessiner le schéma.

## Reference

Beranek, Mellow, *Acoustics: Sound Fields and Transducers*.
