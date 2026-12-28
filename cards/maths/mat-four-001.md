---
schema_version: 0
id: mat-four-001
type: qcm
domaine: maths
sous_domaine: fourier
notions: [1]
niveau: 1
statut: brouillon
symboles: {x: signal, t: temps, A: amplitude, 'n': entier, f_0: fondamentale}
cours: cours-fourier
tags: [série de Fourier, signal carré, harmoniques]
schema: [signal, carre, 100 Hz]
choix:
  - texte: 1/3
    correct: true
  - texte: 1/9
    pourquoi: "C'est le cas d'un signal triangulaire, en 1/n²."
  - texte: 1/2
    pourquoi: Les amplitudes du carré décroissent en 1/n, et n = 3 ici.
  - texte: '0'
    pourquoi: "Ce sont les harmoniques paires qui sont nulles pour un carré symétrique."
widget_verso: fourier-gibbs
widget_params: {n: 5}
---

## Enonce

Un signal carré symétrique (valeur moyenne nulle, rapport cyclique 50 %) a une fréquence de $100\,\mathrm{Hz}$.

## Question

Quel est le rapport entre l'amplitude de la raie à $300\,\mathrm{Hz}$ et celle de la raie à $100\,\mathrm{Hz}$ ?

## Formule

$$x(t) = \frac{4A}{\pi}\sum_{n\ \mathrm{impair}} \frac{\sin(2\pi n f_0 t)}{n}$$

## Explication

Le carré symétrique ne contient que des harmoniques impaires. Leur amplitude vaut $4A/(n\pi)$. Pour $n = 3$ : rapport $1/3$, soit $-9{,}5\,\mathrm{dB}$.

Le carré a des discontinuités : son spectre décroît lentement, en $1/n$.

## En pratique

Un signal de commande en créneaux (PWM, relais) rayonne loin en fréquence. Arrondir les fronts accélère la décroissance du spectre.

## Reference

Oppenheim, Willsky, *Signals and Systems*, 2e éd.
