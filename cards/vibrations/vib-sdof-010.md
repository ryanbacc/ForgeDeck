---
schema_version: 0
id: vib-sdof-010
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [2]
niveau: 1
statut: brouillon
symboles: {H: receptance, k: raideur, m: masse, c: amortissement, F: force, t: temps, zeta: amortissement, f_0: propre}
cours: cours-sdof
tags: [phase, résonance, quadrature, identification]
schema: [masse-ressort, ↕masse m, 'k, c', bâti]
widget_verso: bode-sdof
widget_params: {z: 0.1}
choix:
  - texte: 0°, en phase avec la force
    pourquoi: "C'est le cas très en dessous de la résonance : la raideur domine."
  - texte: "−180°, en opposition"
    pourquoi: "C'est le cas très au-dessus de la résonance : la masse domine."
  - texte: "−90°, quel que soit l'amortissement"
    correct: true
  - texte: Entre 0° et −90°, selon l'amortissement
    pourquoi: "À $\\omega = \\omega_0$, la partie réelle $k - m\\omega^2$ s'annule exactement. La phase ne dépend plus de $c$."
---

## Enonce

Un oscillateur masse-ressort-amortisseur visqueux est forcé par $F\cos(\omega t)$. La pulsation vaut exactement la pulsation propre non amortie, $\omega = \omega_0 = \sqrt{k/m}$.

## Question

Quel est le déphasage du déplacement par rapport à la force ?

## Formule

$$H(\omega) = \frac{1}{k - m\omega^2 + jc\omega}$$

## Explication

À $\omega_0$, la raideur et l'inertie se compensent : $k - m\omega_0^2 = 0$. Il reste $H = 1/(jc\omega_0)$, imaginaire pur. Le déplacement est donc en retard de $90{}^\circ$ sur la force.

Ce résultat ne dépend pas de $\zeta$. L'amortissement change seulement la raideur de la transition de phase autour de $\omega_0$. Le maximum d'amplitude, lui, se trouve un peu sous $\omega_0$.

## En pratique

En essai, la quadrature est un repère plus précis que le pic d'amplitude pour trouver $f_0$. La vitesse est alors en phase avec la force : la puissance injectée est maximale.

## Reference

Rao, *Mechanical Vibrations*.

## Verification

```python
import numpy as np
correct = 2
for c in (1.0, 50.0):
    H = 1/(1e4 - 1.0*100**2 + 1j*c*100)
    assert abs(np.degrees(np.angle(H)) + 90) < 1e-9
```
