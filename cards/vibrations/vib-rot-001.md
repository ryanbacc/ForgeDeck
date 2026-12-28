---
schema_version: 0
id: vib-rot-001
type: numerique
domaine: vibrations
sous_domaine: rotors
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-rotors
tags: [balourd, force tournante, vitesse de rotation]
reponse: 98.7
unite: '\mathrm{N}'
tolerance: 2%
---

## Enonce

Un rotor tourne à $3000\,\mathrm{tr/min}$. Il porte un balourd de $10\,\mathrm{g}$ à $100\,\mathrm{mm}$ de l'axe.

## Question

Quelle force tournante ce balourd exerce-t-il sur les paliers ?

## Formule

$$F = m\,e\,\Omega^2$$

## Explication

$\Omega = 3000 \times 2\pi/60 = 314{,}2\,\mathrm{rad/s}$.

$F = 0{,}01 \times 0{,}1 \times 314{,}2^2 = 98{,}7\,\mathrm{N}$.

Dix grammes produisent environ 10 kg-force tournants, à 50 Hz.

## En pratique

À $6000\,\mathrm{tr/min}$, la même masse donne 4 fois plus. C'est pourquoi les rotors rapides exigent une classe d'équilibrage plus fine.

## Reference

Vance, Zeidan, Murphy, *Machinery Vibration and Rotordynamics*.

## Verification

```python
import math
W = 3000*2*math.pi/60
reponse = 0.01*0.1*W**2
```
