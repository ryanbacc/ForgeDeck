---
schema_version: 0
id: vib-impedance-002
type: qcm
domaine: vibrations
sous_domaine: impedance
notions: [1]
niveau: 1
statut: brouillon
symboles: {A: accelerance, 'Y': mobilite, H: receptance, m: masse}
cours: cours-impedance-mecanique
tags: [compréhension, accélérance, réceptance, phase]
graphe: {y: -r**2/(1-r**2), x: [r, 0, 0.9, fréquence / fréquence propre], axe: accélération / force, en: 0.3}
choix:
  - texte: 'En phase avec la force'
    pourquoi: 'C''est le cas bien au-dessus de la résonance, quand la masse domine.'
  - texte: 'En opposition avec la force'
    correct: true
  - texte: 'En avance de 90°'
    pourquoi: 'C''est la vitesse. L''accélération ajoute encore 90°.'
  - texte: 'En retard de 90°'
    pourquoi: 'Dériver par rapport au temps avance la phase, jamais l''inverse.'
---

## Enonce

Tu pousses une structure bien **sous** sa résonance. Son déplacement suit la force, en phase.

## Question

Et son accélération ?

## Formule

$$A = j\omega\, Y = -\omega^2 H$$

## Explication

**Le mot.** La réceptance est le déplacement par newton. La mobilité est la vitesse par newton. L'accélérance est l'accélération par newton.

**L'image.** Une balançoire tout en haut à droite. Elle est à droite, mais elle accélère déjà vers la gauche.

**Ce qui joue.** Chaque dérivée ajoute 90° et multiplie par $\omega$. À déplacement égal, fréquence ×2 : vitesse ×2, accélération ×4.

**La même idée ailleurs.** En notation complexe, dériver revient à multiplier par $j\omega$ : un quart de tour. Deux quarts de tour changent le signe.

## Calcul

Pour une réceptance $H = 10^{-6}\,\mathrm{m/N}$ à $100\,\mathrm{Hz}$ : $\omega^2 = (628)^2 = 3{,}95 \times 10^5$. Donc $A = -\omega^2 H = -0{,}395\,\mathrm{(m/s^2)/N}$.

## En pratique

Sous la résonance (régime raideur), l'accélérance est en opposition de phase avec la force. Au-dessus (régime masse), elle tend vers $+1/m$.

## Reference

Ewins, *Modal Testing*, 2e éd.

## Verification

```python
import math
assert abs((2*math.pi*100)**2*1e-6 - 0.395) < 0.001
correct = 1
```
