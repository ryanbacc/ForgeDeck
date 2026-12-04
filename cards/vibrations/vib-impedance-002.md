---
schema_version: 0
id: vib-impedance-002
type: code
mode: sortie
langage: python
domaine: vibrations
sous_domaine: impedance
notions: [1]
niveau: 2
statut: brouillon
cours: cours-impedance-mecanique
tags: [réceptance, mobilité, accélérance]
sortie: '-0.395'
---

## Enonce

On convertit une réceptance réelle (en phase avec la force) en mobilité, puis en accélérance. Convention $e^{j\omega t}$.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
w = 2 * np.pi * 100.0
H = 1e-6         # réceptance, m/N
Y = 1j * w * H   # mobilité
A = 1j * w * Y   # accélérance
print(round(A.real, 3))
```

## Formule

$$A = j\omega\, Y = -\omega^2 H$$

## Explication

Chaque dérivation temporelle multiplie par $j\omega$. Deux dérivations donnent $j^2\omega^2 = -\omega^2$.

$\omega^2 = (628{,}3)^2 = 3{,}95\cdot10^5$. Donc $A = -0{,}395\,\mathrm{(m/s^2)/N}$ : réel et **négatif**.

## En pratique

Sous la résonance (régime raideur), l'accélérance est en opposition de phase avec la force. Au-dessus (régime masse), elle tend vers $+1/m$.

## Reference

Ewins, *Modal Testing*, 2e éd.
