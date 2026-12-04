---
schema_version: 0
id: vib-ale-004
type: numerique
domaine: vibrations
sous_domaine: aleatoire
notions: [3]
niveau: 2
statut: brouillon
cours: cours-aleatoire
tags: [formule de Miles, facteur de qualité, bruit blanc]
reponse: 3.96
unite: '\mathrm{g}'
tolerance: 2%
---

## Enonce

Un équipement se comporte comme un oscillateur à 1 DDL : $f_n = 100\,\mathrm{Hz}$, $Q = 10$. Sa base reçoit un bruit blanc de $0{,}01\,\mathrm{g^2/Hz}$, large devant la bande de résonance.

## Question

Quelle est la valeur efficace de l'accélération de la masse ?

## Formule

$$a_\mathrm{eff} = \sqrt{\frac{\pi}{2} f_n\, Q\, S}$$

## Explication

$a_\mathrm{eff} = \sqrt{1{,}571 \times 100 \times 10 \times 0{,}01} = \sqrt{15{,}7} = 3{,}96\,\mathrm{g}$.

La bande équivalente du résonateur vaut $\pi f_n/(2Q) = 15{,}7\,\mathrm{Hz}$. Elle est amplifiée par $Q^2$.

## En pratique

Miles suppose une entrée plate autour de $f_n$. Si la DSP a un palier ou une pente près de $f_n$, prends sa valeur à $f_n$.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 3.

## Verification

```python
import numpy as np
reponse = np.sqrt(np.pi/2*100*10*0.01)
```
