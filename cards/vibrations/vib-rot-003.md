---
schema_version: 0
id: vib-rot-003
type: numerique
domaine: vibrations
sous_domaine: rotors
notions: [2]
niveau: 1
statut: brouillon
cours: cours-rotors
tags: [vitesse critique, rotor de Jeffcott, autocentrage]
reponse: 3020
unite: '\mathrm{tr/min}'
tolerance: 2%
widget_verso: jeffcott
---

## Enonce

Un disque de $20\,\mathrm{kg}$ est monté au milieu d'un arbre souple sur paliers rigides. La raideur en flexion de l'arbre au droit du disque vaut $k = 2\cdot10^6\,\mathrm{N/m}$. On néglige la masse de l'arbre et les effets gyroscopiques.

## Question

Quelle est la vitesse critique ?

## Formule

$$\Omega_c = \sqrt{k/m}$$

## Explication

$\Omega_c = \sqrt{2\cdot10^6/20} = 316{,}2\,\mathrm{rad/s}$, soit $50{,}3\,\mathrm{Hz}$ ou $3020\,\mathrm{tr/min}$.

À cette vitesse, la force de balourd excite la flexion à sa fréquence propre. Amplitude maximale, phase de 90°.

Au-dessus, le rotor s'autocentre : le centre de gravité se rapproche de l'axe des paliers.

## En pratique

Un rotor surcritique traverse sa critique au démarrage. Il faut la passer vite et avoir de l'amortissement aux paliers.

## Reference

Vance, Zeidan, Murphy, *Machinery Vibration and Rotordynamics*.

## Verification

```python
import math
reponse = math.sqrt(2e6/20)*60/(2*math.pi)
```
