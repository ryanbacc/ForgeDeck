---
schema_version: 0
id: cours-analyse-vectorielle
type: cours
titre: Analyse vectorielle
domaine: maths
sous_domaine: analyse-vectorielle
niveau: 1
statut: brouillon
symboles: {r: distance, p: pression, S: aire, v: champ, 'n': normale, V: volume, Delta: laplacien, varphi: potentiel}
---

## Opérateurs

1. Gradient : champ scalaire vers champ vectoriel. Divergence : vecteur vers scalaire.
2. Rotationnel : vecteur vers vecteur. Laplacien : $\Delta = \mathrm{div}\,\mathrm{grad}$.
3. Laplacien en sphérique, symétrie radiale :

$$\Delta p = \frac{1}{r}\frac{\partial^2 (rp)}{\partial r^2}$$

4. En cylindrique, symétrie radiale :

$$\Delta p = \frac{1}{r}\frac{\partial}{\partial r}\left(r\frac{\partial p}{\partial r}\right)$$

## Flux et divergence

1. Green-Ostrogradski : le flux sortant d'une surface fermée égale l'intégrale de la divergence dans le volume.

$$\oint_S \mathbf{v}\cdot\mathbf{n}\,\mathrm{d}S = \int_V \mathrm{div}\,\mathbf{v}\,\mathrm{d}V$$

2. En acoustique, une source de débit est une divergence de vitesse non nulle.

## Rotationnel et potentiel

1. Stokes : la circulation sur un contour égale le flux du rotationnel.
2. Un champ irrotationnel dérive d'un potentiel : $\mathbf{v} = \mathrm{grad}\,\varphi$.
3. Identités : $\mathrm{rot}\,\mathrm{grad} = 0$ et $\mathrm{div}\,\mathrm{rot} = 0$.
