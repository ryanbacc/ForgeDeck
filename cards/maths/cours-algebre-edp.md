---
schema_version: 0
id: cours-algebre-edp
type: cours
titre: Équation des ondes et algèbre linéaire
domaine: maths
sous_domaine: edp
niveau: 1
statut: brouillon
symboles: {p: pression, t: temps, c: son, x: vecteur-mixte, f: frequence, X: espace, T: fonction, 'n': entier, L: longueur, k: onde, A: matrice, v: propre, lambda: propre, K: matrice, M: matrice, b: second-membre, u: vecteur}
---

## Équation de d'Alembert

$$\frac{\partial^2 p}{\partial t^2} = c^2 \frac{\partial^2 p}{\partial x^2}$$

1. Solution générale 1D : $f(x - ct) + g(x + ct)$. $f$ va vers les $x$ croissants, $g$ vers les $x$ décroissants.
2. Séparation de variables : $p = X(x)\,T(t)$. Sur un domaine borné, elle donne les modes.
3. Corde fixée aux deux bouts : $X_n = \sin(n\pi x/L)$, $f_n = nc/(2L)$.

## Helmholtz

1. En régime harmonique $e^{j\omega t}$ : $\nabla^2 p + k^2 p = 0$, avec $k = \omega/c$.
2. Conditions usuelles : paroi rigide $\partial p/\partial n = 0$ (Neumann). Surface libre $p = 0$ (Dirichlet). Paroi absorbante : impédance (Robin).

## Algèbre linéaire

1. $A\mathbf{v} = \lambda\mathbf{v}$. Matrice symétrique réelle : valeurs propres réelles, vecteurs propres orthogonaux.
2. Problème généralisé $K\mathbf{x} = \omega^2 M\mathbf{x}$ : utiliser `scipy.linalg.eigh(K, M)`, qui garde la symétrie.
3. Moindres carrés : minimiser $\|A\mathbf{x} - \mathbf{b}\|^2$. Solution : $A^TA\,\mathbf{x} = A^T\mathbf{b}$, calculée par `np.linalg.lstsq`.
4. Projection orthogonale sur un vecteur $\mathbf{u}$ : $(\mathbf{v}\cdot\mathbf{u}/\mathbf{u}\cdot\mathbf{u})\,\mathbf{u}$.
