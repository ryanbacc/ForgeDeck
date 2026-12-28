---
schema_version: 0
id: mat-edo-006
type: qcm
domaine: maths
sous_domaine: edo
notions: [1, 3]
niveau: 2
statut: brouillon
symboles: {t: temps, A: constante, B: constante, x: inconnue, zeta: amortissement}
cours: cours-edo-analyse
tags: [résonance, solution particulière, terme séculaire, sans amortissement]
schema: [masse-ressort, ↕masse, ressort, bâti]
graphe: {y: t/(2*w)*sin(w*t), x: [t, 0, 40, temps (s)], p: [w, 0.8, 3, 1, pulsation ω₀ (rad/s)], axe: [x(t), -25, 25]}
choix:
  - texte: Elle croît linéairement avec le temps
    detail: '$x_p = \dfrac{t\sin\omega_0 t}{2\omega_0}$'
    correct: true
  - texte: Elle reste bornée, d'amplitude $1/\omega_0^2$
    pourquoi: "La forme $A\\cos\\omega_0 t$ est solution de l'équation homogène. Elle ne peut pas être solution particulière."
  - texte: Elle croît exponentiellement
    pourquoi: "Les racines $\\pm j\\omega_0$ ont une partie réelle nulle. La croissance est en $t$, pas en $e^{\\alpha t}$."
  - texte: Elle n'existe pas
    pourquoi: "Elle existe toujours. Il faut multiplier l'essai par $t$, car $j\\omega_0$ est racine de l'équation caractéristique."
---

## Enonce

On résout $\ddot{x} + \omega_0^2 x = \cos(\omega_0 t)$, sans amortissement. Le forçage est exactement à la pulsation propre.

## Question

Comment se comporte la solution particulière ?

## Formule

$$x_p = t\,(A\cos\omega_0 t + B\sin\omega_0 t)$$

## Explication

L'essai habituel $A\cos\omega_0 t$ est solution de l'équation homogène. Il donne 0 au premier membre. On multiplie donc l'essai par $t$.

On trouve $A = 0$ et $B = 1/(2\omega_0)$. L'amplitude croît linéairement : c'est un terme séculaire.

Avec un amortissement $\zeta > 0$, même faible, la solution reste bornée. Son amplitude vaut $1/(2\zeta\omega_0^2)$.

## En pratique

Un modèle sans amortissement prédit des amplitudes infinies à la résonance. Ajoute toujours un amortissement modal, même estimé, avant de calculer une réponse forcée.

## Reference

Kreyszig, *Advanced Engineering Mathematics*.

## Verification

```python
import numpy as np
w = 3.0
t = np.linspace(0.1, 5, 400)
h = 1e-4
xp = lambda t: t*np.sin(w*t)/(2*w)
d2 = (xp(t+h) - 2*xp(t) + xp(t-h))/h**2
assert np.max(abs(d2 + w**2*xp(t) - np.cos(w*t))) < 1e-3
correct = 0
```
