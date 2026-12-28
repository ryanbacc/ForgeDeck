---
schema_version: 0
id: mat-edo-003
type: qcm
domaine: maths
sous_domaine: edo
notions: [3]
niveau: 1
statut: brouillon
symboles: {x: inconnue, t: temps, zeta: amortissement}
cours: cours-edo-analyse
tags: [régime transitoire, solution particulière, régime permanent]
schema: [masse-ressort, ↕masse, 'k, c', bâti]
choix:
  - texte: Une solution libre amortie, plus la réponse forcée à la fréquence d'excitation
    correct: true
  - texte: Seulement la réponse forcée, dès t = 0
    pourquoi: "Les conditions initiales imposent une solution homogène qui s'ajoute au début."
  - texte: Seulement une oscillation à la fréquence propre
    pourquoi: "Celle-ci s'amortit. Il reste à la fin la réponse à la fréquence d'excitation."
  - texte: Une réponse à la moyenne des deux fréquences
    pourquoi: "Le système est linéaire : les deux composantes s'additionnent sans se mélanger."
---

## Enonce

Un oscillateur amorti, au repos, reçoit à $t = 0$ une force sinusoïdale de pulsation $\omega$ différente de $\omega_0$.

## Question

Que contient sa réponse pendant les premières oscillations ?

## Formule

$$x(t) = x_h(t) + x_p(t)$$

## Explication

La solution générale est la somme d'une solution homogène (oscillation libre à $\omega_d$, amortie en $e^{-\zeta\omega_0 t}$) et d'une solution particulière (à $\omega$).

Les constantes de $x_h$ viennent des conditions initiales. Au début, les deux composantes coexistent : on voit des battements. Puis seule $x_p$ reste.

## En pratique

En mesure par sinus pas à pas, attends la fin du transitoire avant d'acquérir, surtout près d'une résonance peu amortie.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.
