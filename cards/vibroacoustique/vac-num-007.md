---
schema_version: 0
id: vac-num-007
type: numerique
domaine: vibroacoustique
sous_domaine: numerique
notions: [7]
niveau: 2
statut: brouillon
symboles: {zeta: amortissement, Delta f: mi-puissance}
cours: cours-simulation
tags: [calcul harmonique, pas en fréquence, résonance manquée]
graphe: {y: 2*z/100*f, x: [f, 50, 2000, fréquence du mode (Hz)], p: [z, 0.1, 3, 0.5, amortissement ζ (%)], axe: largeur à −3 dB (Hz), en: 1000}
reponse: 10
unite: '\mathrm{Hz}'
tolerance: 1%
---

## Enonce

Un calcul harmonique balaie de 0 à 2 kHz par pas de $20\,\mathrm{Hz}$. Un mode est vers $1\,\mathrm{kHz}$, avec un amortissement réduit $\zeta = 0{,}5\,\%$.

## Question

Quelle est la largeur de bande à −3 dB de ce mode ?

## Formule

$$\Delta f_{-3\,\mathrm{dB}} \approx 2\zeta f_n$$

## Explication

$\Delta f = 2 \times 0{,}005 \times 1000 = 10\,\mathrm{Hz}$.

Le pas de 20 Hz est deux fois plus large que le pic. Le calcul peut tomber à côté et sous-estimer le maximum de 10 dB ou plus.

## En pratique

Prends au moins 3 à 5 points dans la bande à −3 dB : ici, un pas de 2 à 3 Hz autour du mode. Ou calcule les modes d'abord, puis raffine autour de chaque fréquence propre.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.

## Verification

```python
reponse = 2*0.005*1000
```
