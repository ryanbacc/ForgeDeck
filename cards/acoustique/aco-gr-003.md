---
schema_version: 0
id: aco-gr-003
type: ordre-grandeur
domaine: acoustique
sous_domaine: grandeurs
notions: [2]
niveau: 1
statut: brouillon
cours: cours-grandeurs
tags: [seuil d'audition, déplacement particulaire]
reponse: 7.7
unite: '\mathrm{pm}'
facteur: 3
---

## Enonce

Une onde plane à $1\,\mathrm{kHz}$ arrive au seuil d'audition : $0\,\mathrm{dB}$ re $20\,\mathrm{\mu Pa}$. Air : $\rho c \approx 413\,\mathrm{Pa{\cdot}s/m}$.

## Question

Quel est l'ordre de grandeur du déplacement particulaire efficace, en picomètres ?

## Formule

$$\xi = \frac{p}{\rho c\, \omega}$$

## Explication

$u = 2\cdot10^{-5}/413 \approx 4{,}8\cdot10^{-8}\,\mathrm{m/s}$. Puis $\xi = u/(2\pi \times 1000) \approx 7{,}7\cdot10^{-12}\,\mathrm{m}$, soit environ $8\,\mathrm{pm}$.

C'est environ un dixième du diamètre d'un atome.

## En pratique

L'oreille détecte des mouvements plus petits qu'un atome. Le bruit thermique de l'air fixe une limite proche.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
reponse = 2e-5 / 413 / (2*np.pi*1000) * 1e12
```
