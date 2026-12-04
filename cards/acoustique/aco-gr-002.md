---
schema_version: 0
id: aco-gr-002
type: numerique
domaine: acoustique
sous_domaine: grandeurs
notions: [2]
niveau: 1
statut: brouillon
cours: cours-grandeurs
tags: [déplacement particulaire, vitesse particulaire, onde plane]
reponse: 0.386
unite: '\mathrm{\mu m}'
tolerance: 2%
---

## Enonce

Une onde plane progressive à $1\,\mathrm{kHz}$ se propage dans l'air. Niveau : $94\,\mathrm{dB}$ re $20\,\mathrm{\mu Pa}$. On prend $\rho c = 413\,\mathrm{Pa{\cdot}s/m}$.

## Question

Quel est le déplacement particulaire efficace, en micromètres ?

## Formule

$$u = \frac{p}{\rho c}$$

$$\xi = \frac{u}{\omega}$$

## Explication

$p_\mathrm{eff} = 1{,}00\,\mathrm{Pa}$. Vitesse : $u = 1{,}00/413 = 2{,}43\,\mathrm{mm/s}$. Déplacement : $\xi = u/(2\pi \times 1000) = 0{,}386\,\mathrm{\mu m}$.

À niveau constant, $\xi$ varie en $1/f$. À $100\,\mathrm{Hz}$, il vaut environ $3{,}9\,\mathrm{\mu m}$.

## En pratique

Même un son fort déplace l'air de moins d'un micromètre. C'est pourquoi un microphone mesure une pression et non un déplacement.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
p = 2e-5 * 10**(94/20)
u = p / 413
reponse = u / (2*np.pi*1000) * 1e6
```
