---
schema_version: 0
id: aco-gr-002
type: numerique
domaine: acoustique
sous_domaine: grandeurs
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-grandeurs
tags: [déplacement particulaire, vitesse particulaire, onde plane]
reponse: 0.386
unite: '\mathrm{\mu m}'
tolerance: 2%
parametres:
  L: [94, 100, 84, 110, 90, 88]
  f: [1000, 500, 200, 2000, 100, 250]
---

## Enonce

Une onde plane progressive à $[[f]]\,\mathrm{Hz}$ se propage dans l'air. Niveau : $[[L]]\,\mathrm{dB}$ re $20\,\mathrm{\mu Pa}$. On prend $\rho c = 413\,\mathrm{Pa{\cdot}s/m}$.

## Question

Quel est le déplacement particulaire efficace, en micromètres ?

## Formule

$$u = \frac{p}{\rho c}$$

$$\xi = \frac{u}{\omega}$$

## Explication

$p_\mathrm{eff} = [[p]]\,\mathrm{Pa}$. Vitesse : $u = [[p]]/413 = [[u]]\,\mathrm{mm/s}$. Déplacement : $\xi = u/(2\pi \times [[f]]) = [[xi]]\,\mathrm{\mu m}$.

À niveau constant, $\xi$ varie en $1/f$. Une fréquence dix fois plus basse donne un déplacement dix fois plus grand.

## En pratique

Même un son fort déplace l'air de quelques micromètres au plus. C'est pourquoi un microphone mesure une pression et non un déplacement.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
p = 2e-5 * 10**(L/20)
u = p / 413
reponse = u / (2*np.pi*f) * 1e6
affiche = {"p": g3(p), "u": g3(u*1e3), "xi": g3(reponse)}
```
