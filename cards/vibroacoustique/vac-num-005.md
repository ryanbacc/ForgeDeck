---
schema_version: 0
id: vac-num-005
type: numerique
domaine: vibroacoustique
sous_domaine: numerique
notions: [5]
niveau: 2
statut: brouillon
cours: cours-simulation
tags: [maillage, longueur d'onde de flexion, plaque]
reponse: 23.4
unite: '\mathrm{mm}'
tolerance: 2%
---

## Enonce

On maille une tôle d'acier de $2\,\mathrm{mm}$ jusqu'à $1\,\mathrm{kHz}$. $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$. On applique 6 éléments linéaires par longueur d'onde.

## Question

Quelle taille d'élément maximale faut-il ?

## Formule

$$\lambda_f = 2\pi\left(\frac{D}{\rho h\,\omega^2}\right)^{1/4}$$

$$h_e = \lambda_f/6$$

## Explication

$D = Eh^3/(12(1 - \nu^2)) = 154\,\mathrm{N{\cdot}m}$. À 1 kHz : $\lambda_f = 140\,\mathrm{mm}$. Donc $h_e = 23\,\mathrm{mm}$.

Dans l'air, la longueur d'onde acoustique vaut 343 mm. Un maillage réglé sur l'acoustique (57 mm) serait 2,5 fois trop grossier pour la tôle.

## En pratique

Maille la structure sur sa longueur d'onde de flexion, et le fluide sur sa longueur d'onde acoustique. Les maillages peuvent différer à l'interface.

## Reference

Ihlenburg, *Finite Element Analysis of Acoustic Scattering*.

## Verification

```python
import numpy as np
E, rho, h = 210e9, 7850, 0.002
D = E*h**3/(12*(1 - 0.3**2))
w = 2*np.pi*1000
lam = 2*np.pi*(D/(rho*h*w**2))**0.25
reponse = lam/6*1000
```
