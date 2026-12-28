---
schema_version: 0
id: aco-imp-001
type: numerique
domaine: acoustique
sous_domaine: impedance
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-ondes-planes
tags: [vitesse particulaire, impédance caractéristique]
reponse: 2.42
unite: '\mathrm{mm/s}'
tolerance: 2%
parametres:
  p: [1, 2, 0.5, 0.2, 5, 0.05]
---

## Enonce

Une onde plane progressive a une pression efficace de $[[p]]\,\mathrm{Pa}$ ([[L]] dB) dans l'air à 20 °C : $\rho = 1{,}204\,\mathrm{kg/m^3}$, $c = 343{,}2\,\mathrm{m/s}$.

## Question

Calculer la vitesse particulaire efficace.

## Formule

$$u = \frac{p}{\rho c}$$

## Explication

$\rho c = 413\,\mathrm{Pa{\cdot}s/m}$. $u = [[p]]/413 = [[u]]\,\mathrm{mm/s}$.

À 1 kHz, le déplacement vaut $u/\omega = [[xi]]\,\mathrm{\mu m}$. Même un son fort déplace très peu l'air.

## En pratique

Pour la même pression dans l'eau, la vitesse est 3600 fois plus faible : les hydrophones mesurent la pression, pas la vitesse.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 5.

## Verification

```python
import math
g3 = lambda x: float(f"{x:.3g}")
reponse = 1e3 * p/(1.204*343.2)
affiche = {"L": round(20*math.log10(p/2e-5)), "u": g3(reponse), "xi": g3(reponse/(2*math.pi*1000)*1e3)}
```
