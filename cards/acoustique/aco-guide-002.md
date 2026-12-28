---
schema_version: 0
id: aco-guide-002
type: qcm
domaine: acoustique
sous_domaine: guides
notions: [2]
niveau: 2
statut: brouillon
symboles: {k: onde, p: pression, z: axe, f: frequence, f_c: coupure}
cours: cours-guides
tags: [mode évanescent, onde plane, conduit]
schema: [conduit, ventilateur, '', 'mode ?']
choix:
  - texte: Il se propage, mais plus lentement que l'onde plane
    pourquoi: "Sous la coupure, le nombre d'onde axial est imaginaire : il n'y a pas de propagation."
  - texte: Il se convertit en onde plane le long du conduit
    pourquoi: "Dans un conduit droit et rigide, les modes sont orthogonaux : il n'y a pas d'échange d'énergie entre eux."
  - texte: Il est réfléchi vers la source
    pourquoi: "Un mode évanescent ne transporte pas d'énergie. Il décroît sur place, sans réflexion."
  - texte: Il décroît de façon exponentielle et devient négligeable en moins d'un diamètre
    detail: environ 28 dB par diamètre
    correct: true
widget_verso: guide-coupure
widget_params: {r: 0.5}
---

## Enonce

Un ventilateur excite le mode $(1,1)$ dans un conduit circulaire rigide de $0{,}30\,\mathrm{m}$ de diamètre. La fréquence vaut la moitié de la fréquence de coupure de ce mode.

## Question

Que devient ce mode le long du conduit ?

## Formule

$$k_z = -j\sqrt{k_{11}^2 - k^2}$$

$$p \propto e^{-|k_z|\,z}$$

## Explication

Pour $f = f_c/2$ : $|k_z| = k_{11}\sqrt{1 - 1/4} \approx 0{,}87\,k_{11}$. Avec $k_{11} = 1{,}841/0{,}15 \approx 12{,}3\,\mathrm{m^{-1}}$, on obtient $|k_z| \approx 10{,}6\,\mathrm{m^{-1}}$. Cela fait environ 92 dB par mètre, soit 28 dB par diamètre. Le mode reste local, près de la source.

## En pratique

Les microphones d'une mesure en onde plane se placent à au moins un ou deux diamètres de toute discontinuité. Près de la coupure, la décroissance devient lente : il faut plus de distance.

## Reference

Munjal, *Acoustics of Ducts and Mufflers*, 2e éd.

## Verification

```python
import numpy as np
correct = 3
kc = 1.8412/0.15
att = 20*np.log10(np.e)*kc*np.sqrt(0.75)*0.30
assert 25 < att < 31
```
