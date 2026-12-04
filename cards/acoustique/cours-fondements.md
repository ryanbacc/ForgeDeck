---
schema_version: 0
id: cours-fondements
type: cours
titre: Théorèmes fondamentaux de l'acoustique
domaine: acoustique
sous_domaine: fondements
niveau: 2
statut: brouillon
---

## Conservation de l'énergie

1. Densité d'énergie : $e = \frac{p^2}{2\rho c^2} + \frac{\rho u^2}{2}$.
2. Intensité instantanée : $\mathbf{I} = p\,\mathbf{u}$.
3. Bilan local, sans source ni perte :

$$\frac{\partial e}{\partial t} + \nabla{\cdot}\mathbf{I} = 0$$

4. En régime stationnaire, $\nabla{\cdot}\langle\mathbf{I}\rangle = 0$ hors des sources. Le flux de l'intensité active sur une surface fermée donne la puissance des sources intérieures. C'est la base de l'intensimétrie (ISO 9614).

## Fonction de Green

1. Source ponctuelle en champ libre, convention $e^{j\omega t}$ :

$$G(r) = \frac{e^{-jkr}}{4\pi r}$$

2. Monopôle de débit $Q$ : $p = j\omega\rho\,Q\,G(r)$.
3. Toute source se décompose en sources ponctuelles. Le champ est la somme de leurs contributions.

## Kirchhoff-Helmholtz et Rayleigh

1. Le champ dans un volume sans source dépend seulement de $p$ et de $\partial p/\partial n$ sur sa frontière :

$$p(\mathbf{x}) = \oint \Big(G\frac{\partial p}{\partial n} - p\frac{\partial G}{\partial n}\Big)dS$$

2. Surface plane dans un baffle rigide infini : le terme en $p$ disparaît avec une fonction de Green adaptée. On obtient l'intégrale de Rayleigh :

$$p = \frac{j\omega\rho}{2\pi}\int v_n\frac{e^{-jkR}}{R}\,dS$$

3. Le $2\pi$ (au lieu de $4\pi$) vient de la source image dans le baffle.
4. Les éléments de frontière (BEM) discrétisent l'intégrale de Kirchhoff-Helmholtz.

## Réciprocité

1. Milieu linéaire et au repos : échanger la source et le récepteur ne change pas la fonction de transfert.

$$\frac{p_B}{Q_A} = \frac{p_A}{Q_B}$$

2. La relation reste vraie avec des parois, des matériaux absorbants et un milieu hétérogène.
3. Un écoulement moyen la casse : il faut alors inverser aussi le sens de l'écoulement.

## Effet Doppler

1. Source mobile vers le récepteur à la vitesse $v_s$ : $f = f_0\,c/(c - v_s)$.
2. Récepteur mobile vers la source à la vitesse $v_r$ : $f = f_0\,(c + v_r)/c$.
3. Les deux cas ne sont pas symétriques : le milieu sert de référence.
