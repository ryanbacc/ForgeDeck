---
schema_version: 0
id: mat-av-003
type: numerique
domaine: maths
sous_domaine: analyse-vectorielle
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-analyse-vectorielle
tags: [théorème de Stokes, circulation, rotationnel, tourbillon]
reponse: 0.1571
unite: '\mathrm{m^2/s}'
tolerance: 1%
---

## Enonce

Un fluide tourne en bloc autour de l'axe $z$ à $\Omega = 10\,\mathrm{rad/s}$. Son champ de vitesse vaut $\mathbf{v} = \Omega\,\mathbf{e}_z \times \mathbf{r}$. On considère un cercle de rayon $R = 5\,\mathrm{cm}$ centré sur l'axe, dans le plan $xy$.

## Question

Quelle est la circulation de la vitesse sur ce cercle, en $\mathrm{m^2/s}$ ?

## Formule

$$\oint_C \mathbf{v}\cdot\mathrm{d}\mathbf{l} = \iint_S \mathrm{rot}\,\mathbf{v}\cdot\mathbf{n}\,\mathrm{d}S$$

$$\mathrm{rot}\,\mathbf{v} = 2\Omega\,\mathbf{e}_z$$

## Explication

Calcul direct : la vitesse est tangente et vaut $\Omega R$ sur le cercle. $\Gamma = 2\pi R \times \Omega R = 2\pi R^2\Omega$.

Par Stokes : le rotationnel est uniforme et vaut $2\Omega$. Son flux sur le disque vaut $2\Omega \times \pi R^2$. On retrouve le même résultat.

$\Gamma = 2\pi \times 0{,}05^2 \times 10 \approx 0{,}157\,\mathrm{m^2/s}$.

Contre-exemple : le tourbillon libre $v_\theta = \Gamma_0/(2\pi r)$ a un rotationnel nul hors de l'axe. Sa circulation vaut pourtant $\Gamma_0$ sur tout cercle autour de l'axe. Le domaine sans l'axe n'est pas simplement connexe : Stokes ne s'applique pas sur le disque entier.

## En pratique

Un champ acoustique est irrotationnel : sa circulation est nulle sur tout contour d'un domaine simplement connexe. La vitesse dérive alors d'un potentiel, $\mathbf{v} = \mathrm{grad}\,\varphi$.

## Reference

Arfken, Weber, Harris, *Mathematical Methods for Physicists*, 7e éd.

## Verification

```python
import math
reponse = 2 * math.pi * 0.05**2 * 10
```
