---
schema_version: 0
id: mat-four-002
type: qcm
domaine: maths
sous_domaine: fourier
notions: [2]
niveau: 2
statut: brouillon
symboles: {'Y': spectre, f: frequence, X: spectre, tau: retard, x: signal, t: temps, 'y': sortie, u: variable}
cours: cours-fourier
tags: [transformée de Fourier, retard, phase linéaire]
schema: [signal, demi-sinus-court, x(t), impulsion-tard, retard τ]
graphe: {y: -0.36*f*T, x: [f, 0, 200, fréquence (Hz)], p: [T, 0.5, 10, 2, retard τ (ms)], axe: phase ajoutée (°), en: 100}
choix:
  - texte: Module inchangé, phase qui décroît linéairement avec f
    correct: true
  - texte: Module multiplié par un facteur qui dépend de τ
    pourquoi: "|e^{−j2πfτ}| = 1 : un retard ne change pas le module."
  - texte: Phase constante égale à −2πτ
    pourquoi: "La phase vaut −2πfτ : elle dépend de la fréquence."
  - texte: Spectre décalé en fréquence de 1/τ
    pourquoi: "Un décalage en fréquence vient d'une modulation e^{j2πf₀t}, pas d'un retard."
---

## Enonce

Un signal $x(t)$ a pour transformée de Fourier $X(f)$. On le retarde d'une durée $\tau$ : $y(t) = x(t - \tau)$.

## Question

Comment le spectre de $y$ se déduit-il de celui de $x$ ?

## Formule

$$Y(f) = X(f)\, e^{-j2\pi f\tau}$$

## Explication

On pose $u = t - \tau$ dans l'intégrale de Fourier. Il sort un facteur $e^{-j2\pi f\tau}$, de module 1.

La phase ajoutée est $-2\pi f\tau$ : une droite de pente $-2\pi\tau$. La pente donne le retard.

## En pratique

Sur une FRF mesurée, une phase qui décroît linéairement trahit un retard pur : propagation, ou décalage entre voies d'acquisition.

## Reference

Oppenheim, Willsky, *Signals and Systems*, 2e éd.
