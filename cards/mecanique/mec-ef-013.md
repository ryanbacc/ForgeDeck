---
schema_version: 0
id: mec-ef-013
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [9]
niveau: 2
statut: brouillon
masque: true
cours: cours-ef-dynamique
tags: [amortissement de Rayleigh, modes élevés, réglage]
choix:
  - texte: 2 % aussi, comme aux deux fréquences de réglage
    pourquoi: Le modèle de Rayleigh ne donne 2 % qu'aux deux fréquences choisies.
  - texte: Environ 1 %
    pourquoi: C'est le cas entre les deux fréquences de réglage (vers 30 Hz). Au-delà de 100 Hz, le terme en β domine et ζ augmente.
  - texte: Environ 5,5 %
    detail: ζ croît comme βω/2
    correct: true
---

## Enonce

On règle un amortissement de Rayleigh $C = \alpha M + \beta K$ pour avoir $\zeta = 2\,\%$ à 10 Hz et à 100 Hz.

## Question

Quel amortissement obtient-on à 300 Hz ?

## Formule

$$\zeta(\omega) = \frac{\alpha}{2\omega} + \frac{\beta\,\omega}{2}$$

## Explication

Le réglage donne $\alpha \approx 2{,}28\,\mathrm{s^{-1}}$ et $\beta \approx 5{,}8\cdot10^{-5}$ s. À 300 Hz, le terme en $\alpha$ devient négligeable et le terme en $\beta$ vaut environ 5,5 %. Les modes au-dessus de la plage de réglage sont donc trop amortis. Entre 10 et 100 Hz, au contraire, $\zeta$ descend sous 2 % (environ 1,2 % à 30 Hz).

## En pratique

Choisir les deux fréquences aux bords de la bande utile. Si la réponse en haute fréquence compte, préférer un amortissement modal.

## Reference

R. W. Clough, J. Penzien, *Dynamics of Structures*, McGraw-Hill.

## Verification

```python
import math
w1, w2, z = 2*math.pi*10, 2*math.pi*100, 0.02
a = 2*z*w1*w2/(w1 + w2)
b = 2*z/(w1 + w2)
w = 2*math.pi*300
zeta = a/(2*w) + b*w/2
assert abs(zeta - 0.055) < 0.001
correct = 2
```
