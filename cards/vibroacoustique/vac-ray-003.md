---
schema_version: 0
id: vac-ray-003
type: numerique
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [4]
niveau: 3
statut: brouillon
cours: cours-rayonnement
tags: [excitation ponctuelle, plaque infinie, puissance rayonnée]
reponse: 2.26
unite: '\mathrm{\mu W}'
tolerance: 2%
---

## Enonce

Une force ponctuelle harmonique de $1\,\mathrm{N}$ efficace agit sur une grande tôle d'acier de $2\,\mathrm{mm}$ ($m'' = 15{,}7\,\mathrm{kg/m^2}$). La fréquence est sous la fréquence critique. La plaque rayonne d'un seul côté dans l'air : $\rho_0 = 1{,}2\,\mathrm{kg/m^3}$, $c_0 = 343\,\mathrm{m/s}$.

## Question

Quelle puissance acoustique la zone excitée rayonne-t-elle, en microwatts ?

## Formule

$$W = \frac{\rho_0\, F_\mathrm{eff}^2}{2\pi c_0\, m''^2}$$

## Explication

$W = 1{,}2/(2\pi \times 343 \times 15{,}7^2) = 2{,}26\cdot10^{-6}\,\mathrm{W}$, soit $L_W \approx 63{,}5\,\mathrm{dB}$.

Ce rayonnement vient du champ proche autour du point d'excitation. Il ne dépend ni de la fréquence ni de la raideur : seulement de la masse surfacique.

## En pratique

Doubler $m''$ autour du point d'attache d'une machine baisse ce rayonnement de 6 dB. D'où l'intérêt des masses locales sous les supports.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

## Verification

```python
import numpy as np
reponse = 1.2/(2*np.pi*343*15.7**2)*1e6
```
