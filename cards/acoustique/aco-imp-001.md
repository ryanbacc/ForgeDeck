---
schema_version: 0
id: aco-imp-001
type: numerique
domaine: acoustique
sous_domaine: impedance
notions: [1]
niveau: 1
statut: brouillon
cours: cours-ondes-planes
tags: [vitesse particulaire, impédance caractéristique]
reponse: 2.42
unite: '\mathrm{mm/s}'
tolerance: 2%
---

## Enonce

Une onde plane progressive a une pression efficace de $1\,\mathrm{Pa}$ (94 dB) dans l'air à 20 °C : $\rho = 1{,}204\,\mathrm{kg/m^3}$, $c = 343{,}2\,\mathrm{m/s}$.

## Question

Calculer la vitesse particulaire efficace.

## Formule

$$u = \frac{p}{\rho c}$$

## Explication

$\rho c = 413\,\mathrm{Pa{\cdot}s/m}$. $u = 1/413 = 2{,}42\cdot10^{-3}\,\mathrm{m/s}$.

À 1 kHz, le déplacement vaut $u/\omega = 0{,}39\,\mathrm{\mu m}$. Même un son fort déplace très peu l'air.

## En pratique

Pour la même pression dans l'eau, la vitesse est 3600 fois plus faible : les hydrophones mesurent la pression, pas la vitesse.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 5.

## Verification

```python
reponse = 1e3 * 1/(1.204*343.2)
```
