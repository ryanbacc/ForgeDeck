---
schema_version: 0
id: vac-tl-003
type: qcm
domaine: vibroacoustique
sous_domaine: transmission
notions: [3]
niveau: 1
statut: brouillon
symboles: {f_0: propre, rho: fluide, c: son, d: lame}
cours: cours-transmission
tags: [compréhension, paroi double, masse-air-masse, tendance]
graphe: {y: sqrt(141000/(d/100)*2/m)/(2*pi), x: [d, 1, 30, lame d'air (cm)], p: [m, 5, 50, 10, masse par plaque (kg/m²)], axe: [résonance (Hz), 0, 400], en: 5}
schema: [paroi, bruit, plaque, air, plaque, calme]
choix:
  - texte: 'Je rétrécis la lame d''air'
    pourquoi: 'Une lame mince est un ressort plus raide. La résonance monte.'
  - texte: 'Je relie les plaques par des entretoises rigides'
    pourquoi: 'Tu crées un pont phonique. Les plaques bougent ensemble et le gain de la paroi double disparaît.'
  - texte: 'Je remplis la lame de laine'
    pourquoi: 'La laine amortit surtout la résonance. Elle la déplace peu.'
  - texte: 'J''élargis la lame d''air'
    correct: true
---

## Enonce

Une cloison double isole mal vers 100 Hz, à sa résonance masse-air-masse. Tu veux descendre cette résonance **sans alourdir** les plaques.

## Question

Que fais-tu ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{\rho c^2}{d}\,\frac{m_1 + m_2}{m_1 m_2}}$$

## Explication

**Le mot.** À la résonance masse-air-masse, les deux plaques vibrent en opposition et compriment l'air entre elles.

**L'image.** Deux chariots reliés par un ressort. L'air est le ressort : plus la lame est épaisse, plus il est mou.

**Ce qui joue.** Lame ×4 : fréquence ÷2. Masse des deux plaques ×4 : fréquence ÷2. L'isolation ne devient vraiment bonne qu'au-dessus de cette fréquence.

**La même idée ailleurs.** C'est l'isolation d'une machine sur plots : on descend la résonance pour bien isoler au-dessus.

## Calcul

**Données.** Une cloison double est faite de deux plaques de $10\,\mathrm{kg/m^2}$ chacune. Elles sont séparées par une lame d'air de $70\,\mathrm{mm}$. Air : $\rho = 1{,}2\,\mathrm{kg/m^3}$, $c = 343\,\mathrm{m/s}$.

$\rho c^2/d = 1{,}2 \times 343^2/0{,}07 = 2{,}02\cdot10^6\,\mathrm{Pa/m}$. $(m_1 + m_2)/(m_1 m_2) = 0{,}2\,\mathrm{m^2/kg}$.

$f_0 = \sqrt{4{,}03\cdot10^5}/(2\pi) = 101\,\mathrm{Hz}$.

La lame d'air agit comme un ressort entre deux masses.

## En pratique

On place $f_0$ sous la bande utile : lame plus épaisse ou plaques plus lourdes. Un absorbant dans la lame amortit la résonance.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import numpy as np
k = 1.2*343**2/0.07*(20/100)
reponse = np.sqrt(k)/(2*np.pi)
assert abs(reponse - 101.0) <= 0.02*abs(reponse)
correct = 3
```
