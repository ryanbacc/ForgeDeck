---
schema_version: 0
id: aco-mod-002
type: qcm
domaine: acoustique
sous_domaine: modes
notions: [1]
niveau: 1
statut: brouillon
symboles: {'n': entier, c: son}
cours: cours-modes
tags: [tuyau fermé-ouvert, harmoniques impaires]
choix:
  - texte: 300 Hz et 500 Hz
    correct: true
  - texte: 200 Hz et 300 Hz
    pourquoi: C'est la série d'un tuyau ouvert aux deux bouts.
  - texte: 200 Hz et 400 Hz
    pourquoi: "Ce sont des harmoniques paires : elles exigent un ventre de pression au bout ouvert."
  - texte: 150 Hz et 200 Hz
    pourquoi: Les modes d'un tuyau sont des multiples entiers du fondamental.
---

## Enonce

Un tuyau fermé à un bout et ouvert à l'autre a son premier mode à $100\,\mathrm{Hz}$. On néglige la dispersion de la correction de bout.

## Question

Quelles sont les fréquences des deux modes suivants ?

## Formule

$$f_n = (2n-1)\frac{c}{4L'}$$

## Explication

Le bout fermé impose un ventre de pression. Le bout ouvert impose un nœud de pression. La longueur contient donc un nombre impair de quarts d'onde. Seules les harmoniques impaires existent : 100, 300, 500 Hz.

## En pratique

C'est le son « creux » de la clarinette, qui se comporte en tuyau fermé-ouvert. La flûte, ouverte aux deux bouts, a toutes les harmoniques.

## Reference

Fletcher, Rossing, *The Physics of Musical Instruments*, 2e éd.
