---
schema_version: 0
id: mat-cplx-002
type: qcm
domaine: maths
sous_domaine: complexes
notions: [2]
niveau: 1
statut: brouillon
symboles: {x: signal, t: temps, X: amplitude}
cours: cours-complexes
tags: [notation complexe, convention, phase]
choix:
  - texte: '$2\sin\omega t$'
    correct: true
  - texte: '$-2\sin\omega t$'
    pourquoi: "C'est le résultat pour une phase de +π/2."
  - texte: '$2\cos\omega t$'
    pourquoi: La phase de −π/2 n'a pas été prise en compte.
  - texte: '$-2\cos\omega t$'
    pourquoi: "C'est le résultat pour une phase de π."
widget_verso: phaseur
widget_params: {A: 2, phi: -90}
---

## Enonce

On utilise la convention $x(t) = \mathrm{Re}(X e^{j\omega t})$. L'amplitude complexe vaut $X = 2\,e^{-j\pi/2} = -2j$.

## Question

Quel est le signal temporel $x(t)$ ?

## Formule

$$x(t) = |X| \cos(\omega t + \arg X)$$

## Explication

$x(t) = 2\cos(\omega t - \pi/2) = 2\sin\omega t$.

Une phase de $-\pi/2$ est un retard d'un quart de période par rapport au cosinus.

## En pratique

Si un logiciel donne une phase de $-90{}^\circ$, vérifie sa convention. En $e^{-i\omega t}$, le même signal aurait une phase de $+90{}^\circ$.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.
