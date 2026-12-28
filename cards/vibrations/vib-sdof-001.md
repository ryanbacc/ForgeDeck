---
schema_version: 0
id: vib-sdof-001
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [2]
niveau: 2
statut: brouillon
symboles: {X: deplacement, F: force, k: raideur, r: rapport, zeta: amortissement, D: denominateur, m: masse, c: amortissement}
cours: cours-sdof
tags: [résonance, pic de réponse, amortissement]
graphe: {y: "1/sqrt((1-r**2)**2+(2*z*r)**2)", x: [r, 0, 2.5, fréquence / fréquence propre], p: [z, 0.05, 1, 0.2, amortissement ζ], axe: [déplacement (× statique), 0, 6]}
schema: [masse-ressort, ↕masse m, "k, c", bâti]
choix:
  - texte: '$\omega_0$'
    pourquoi: C'est le pic de la réponse en vitesse, exactement à ω₀ quel que soit ζ.
  - texte: '$\omega_0\sqrt{1-\zeta^2}$'
    pourquoi: C'est la pseudo-pulsation de la réponse libre, pas un pic de réponse forcée.
  - texte: '$\omega_0\sqrt{1-2\zeta^2}$'
    correct: true
  - texte: '$\omega_0/\sqrt{1-2\zeta^2}$'
    pourquoi: C'est le pic de la réponse en accélération.
---

## Enonce

Un oscillateur $(m, k, c)$ est excité par une force harmonique d'amplitude constante. L'amortissement réduit vaut $\zeta = 0{,}2$.

## Question

À quelle pulsation l'amplitude du **déplacement** est-elle maximale ?

## Formule

$$|X| = \frac{F/k}{\sqrt{(1-r^2)^2 + (2\zeta r)^2}}$$

$$D(r) = (1-r^2)^2 + (2\zeta r)^2$$

$$D'(r) = 0 \;\Rightarrow\; r^2 = 1 - 2\zeta^2$$

## Explication

Le dénominateur est minimal pour $r = \sqrt{1-2\zeta^2}$. Avec $\zeta = 0{,}2$ : $r = 0{,}959$.

Les trois pics se séparent quand $\zeta$ grandit : déplacement sous $\omega_0$, vitesse à $\omega_0$, accélération au-dessus. Les pics en déplacement et en accélération n'existent que si $\zeta < 1/\sqrt2$. Celui de la vitesse existe toujours.

## En pratique

Sur une FRF mesurée en accélérance, le pic est légèrement au-dessus de $\omega_0$. Pour $\zeta$ de quelques pourcents, l'écart est négligeable.

## Reference

Thomson, Dahleh, *Theory of Vibration with Applications*, 5e éd., chap. 3.

## Verification

```python
import numpy as np
z = 0.2
r = np.linspace(0.01, 2, 400001)
X = 1/np.sqrt((1 - r**2)**2 + (2*z*r)**2)
assert abs(r[X.argmax()] - np.sqrt(1 - 2*z**2)) < 1e-4
assert abs(r[(r*X).argmax()] - 1) < 1e-4
assert abs(r[(r**2*X).argmax()] - 1/np.sqrt(1 - 2*z**2)) < 1e-4
correct = 2
```
