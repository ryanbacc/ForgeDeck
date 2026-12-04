---
schema_version: 0
id: vib-impedance-003
type: numerique
domaine: vibrations
sous_domaine: impedance
notions: [3]
niveau: 2
statut: brouillon
cours: cours-impedance-mecanique
tags: [mobilité ponctuelle, plaque infinie, puissance injectée]
reponse: 5.09
unite: '\mathrm{mW}'
tolerance: 2%
---

## Enonce

Une force harmonique d'amplitude crête $10\,\mathrm{N}$ agit en un point d'une grande plaque d'acier. Épaisseur $h = 10\,\mathrm{mm}$, $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$. On modélise la plaque comme infinie.

## Question

Quelle puissance la force injecte-t-elle dans la plaque ?

## Formule

$$Y = \frac{1}{8\sqrt{D\rho h}}$$

$$P = \tfrac12 |F|^2\, \mathrm{Re}(Y)$$

## Explication

$D = Eh^3/(12(1-\nu^2)) = 1{,}92\cdot10^4\,\mathrm{N{\cdot}m}$. $\rho h = 78{,}5\,\mathrm{kg/m^2}$.

$Y = 1/(8 \times 1229) = 1{,}02\cdot10^{-4}\,\mathrm{m/(N{\cdot}s)}$, réelle et indépendante de $f$.

$P = 0{,}5 \times 100 \times 1{,}02\cdot10^{-4} = 5{,}1\,\mathrm{mW}$.

## En pratique

Une plaque finie a une mobilité qui oscille autour de cette valeur. La plaque infinie en donne la moyenne en fréquence.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

## Verification

```python
import numpy as np
h = 0.01
D = 210e9*h**3/(12*(1 - 0.3**2))
Y = 1/(8*np.sqrt(D*7850*h))
reponse = 0.5*10**2*Y*1e3
```
