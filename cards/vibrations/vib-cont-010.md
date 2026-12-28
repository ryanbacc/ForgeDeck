---
schema_version: 0
id: vib-cont-010
type: numerique
domaine: vibrations
sous_domaine: continus
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-continus
tags: [longueur d'onde de flexion, plaque, rigidité de flexion]
reponse: 0.3141
unite: '\mathrm{m}'
tolerance: 2%
---

## Enonce

Une tôle en acier a une épaisseur $h = 10\,\mathrm{mm}$. $E = 210\,\mathrm{GPa}$, $\rho = 7800\,\mathrm{kg/m^3}$, $\nu = 0{,}3$. On la fait vibrer en flexion à $f = 1\,\mathrm{kHz}$. Théorie des plaques minces.

## Question

Quelle est la longueur d'onde de flexion, en mètres ?

## Formule

$$D = \frac{E h^3}{12(1-\nu^2)}$$

$$k_B^4 = \frac{\rho h\,\omega^2}{D}$$

$$\lambda_B = \frac{2\pi}{k_B}$$

## Explication

La rigidité de flexion vaut $D \approx 19{,}2\,\mathrm{kN{\cdot}m}$. La masse surfacique vaut $\rho h = 78\,\mathrm{kg/m^2}$.

On trouve $k_B \approx 20\,\mathrm{rad/m}$, donc $\lambda_B \approx 0{,}31\,\mathrm{m}$.

$\lambda_B$ varie comme $1/\sqrt{f}$ et comme $\sqrt{h}$. À la même fréquence, l'onde acoustique dans l'air mesure $0{,}34\,\mathrm{m}$ : on est près de la fréquence critique de cette tôle.

## En pratique

$\lambda_B$ fixe la taille des mailles (6 éléments par longueur d'onde au moins) et l'écart entre raidisseurs utile. On la compare aussi à la longueur d'onde acoustique pour situer la coïncidence.

## Reference

L. Cremer, M. Heckl, B. A. T. Petersson, *Structure-Borne Sound*, Springer.

## Verification

```python
import numpy as np
E, rho, nu, h = 210e9, 7800, 0.3, 0.01
w = 2*np.pi*1000
D = E*h**3/(12*(1 - nu**2))
reponse = 2*np.pi*(D/(rho*h*w**2))**0.25
```
