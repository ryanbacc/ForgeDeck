---
schema_version: 0
id: aco-mod-004
type: numerique
domaine: acoustique
sous_domaine: modes
notions: [3]
niveau: 2
statut: brouillon
cours: cours-modes
tags: [résonateur de Helmholtz, correction de bout]
reponse: 118.2
unite: '\mathrm{Hz}'
tolerance: 2%
widget_verso: helmholtz
---

## Enonce

Un résonateur de Helmholtz a un volume $V = 1\,\mathrm{L}$. Son col mesure $5\,\mathrm{cm}$ de long et $1\,\mathrm{cm}$ de rayon. On prend une correction de bout totale de $1{,}7\,a$. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence de résonance ?

## Formule

$$L' = L + 1{,}7\,a$$

$$f_0 = \frac{c}{2\pi}\sqrt{\frac{S}{V L'}}$$

## Explication

$S = \pi a^2 = 3{,}14\cdot10^{-4}\,\mathrm{m^2}$. $L' = 0{,}05 + 0{,}017 = 0{,}067\,\mathrm{m}$.

$f_0 = 54{,}6 \times \sqrt{3{,}14\cdot10^{-4}/(10^{-3} \times 0{,}067)} = 118\,\mathrm{Hz}$.

Hypothèse vérifiée : $\lambda \approx 2{,}9\,\mathrm{m}$, bien plus grand que le résonateur.

## En pratique

On accorde ces résonateurs sur un mode gênant de salle ou de conduit. Un matériau poreux dans le col élargit la bande et réduit le pic.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
S = np.pi * 0.01**2
Lp = 0.05 + 1.7*0.01
reponse = 343/(2*np.pi) * np.sqrt(S/(1e-3*Lp))
```
