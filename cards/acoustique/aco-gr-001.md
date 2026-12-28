---
schema_version: 0
id: aco-gr-001
type: qcm
domaine: acoustique
sous_domaine: grandeurs
notions: [1]
niveau: 1
statut: brouillon
symboles: {L: niveau}
cours: cours-grandeurs
tags: [valeur efficace, valeur crête, sinus]
graphe: {y: sqrt(2)*20e-6*10**(L/20), x: [L, 40, 140, niveau (dB)], axe: [crête (Pa), log], en: 94}
choix:
  - texte: 1,41 Pa
    correct: true
  - texte: 1,00 Pa
    pourquoi: C'est la valeur efficace. Le niveau en dB se calcule avec elle.
  - texte: 2,83 Pa
    pourquoi: C'est la valeur crête-à-crête.
  - texte: 0,71 Pa
    pourquoi: Le facteur $\sqrt{2}$ multiplie la valeur efficace. Il ne la divise pas.
---

## Enonce

Un son pur sinusoïdal donne $94\,\mathrm{dB}$ re $20\,\mathrm{\mu Pa}$ dans l'air.

## Question

Quelle est l'amplitude crête de la pression ?

## Formule

$$p_\mathrm{eff} = p_\mathrm{ref}\, 10^{L/20}$$

$$\hat p = \sqrt{2}\, p_\mathrm{eff}$$

## Explication

$p_\mathrm{eff} = 2\cdot10^{-5} \times 10^{94/20} \approx 1{,}00\,\mathrm{Pa}$. Pour un sinus, la crête vaut $\sqrt{2}$ fois la valeur efficace : $\hat p \approx 1{,}41\,\mathrm{Pa}$.

## En pratique

Un calibreur à 94 dB délivre 1 Pa efficace. Sur un oscilloscope, on lit environ 1,41 Pa crête.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
correct = 0
peff = 2e-5 * 10**(94/20)
assert abs(np.sqrt(2)*peff - 1.41) < 0.01
assert abs(2*np.sqrt(2)*peff - 2.83) < 0.01
```
