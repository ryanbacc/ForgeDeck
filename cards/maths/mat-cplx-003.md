---
schema_version: 0
id: mat-cplx-003
type: qcm
domaine: maths
sous_domaine: complexes
notions: [3]
niveau: 2
statut: brouillon
symboles: {t: temps, p: pression, P: "amplitude complexe de $p$", m: masse}
cours: cours-complexes
tags: [dérivation, convention des physiciens]
choix:
  - texte: '$-i\omega$'
    correct: true
  - texte: '$i\omega$'
    pourquoi: "C'est la convention des ingénieurs, e^{jωt}."
  - texte: '$i/\omega$'
    pourquoi: "Une dérivation multiplie par une pulsation. Elle ne divise pas."
  - texte: '$-\omega^2$'
    pourquoi: "C'est l'effet d'une dérivation seconde."
---

## Enonce

Un ouvrage de physique écrit les champs harmoniques sous la forme $p(t) = \mathrm{Re}(P e^{-i\omega t})$.

## Question

Par quoi faut-il multiplier $P$ pour obtenir l'amplitude complexe de $\partial p/\partial t$ ?

## Formule

$$\frac{\partial}{\partial t} e^{-i\omega t} = -i\omega\, e^{-i\omega t}$$

## Explication

On dérive l'exponentielle : le facteur est $-i\omega$.

Toutes les formules changent alors : une impédance de masse vaut $-i\omega m$ au lieu de $j\omega m$. On passe d'une convention à l'autre en remplaçant $j$ par $-i$.

## En pratique

Les codes d'acoustique sous-marine et beaucoup d'ouvrages de physique utilisent $e^{-i\omega t}$. Vérifie avant de mélanger leurs formules avec les tiennes.

## Reference

Morse, Ingard, *Theoretical Acoustics*.
