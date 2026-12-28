---
schema_version: 0
id: vib-mdof-008
type: numerique
domaine: vibrations
sous_domaine: mdof
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-mdof
tags: [quotient de Rayleigh, vecteur d'essai, borne supérieure]
reponse: 6.497
unite: '\mathrm{Hz}'
tolerance: 1%
---

## Enonce

Un système à deux degrés de liberté a pour matrices :

$$\mathbf{M} = m\begin{pmatrix}2 & 0\\ 0 & 1\end{pmatrix}$$

$$\mathbf{K} = k\begin{pmatrix}3 & -1\\ -1 & 1\end{pmatrix}$$

avec $m = 80\,\mathrm{kg}$ et $k = 2 \times 10^5\,\mathrm{N/m}$. On estime le premier mode avec le vecteur d'essai $\mathbf{x} = (1,\ 1)^T$.

## Question

Quelle fréquence le quotient de Rayleigh donne-t-il ?

## Formule

$$R(\mathbf{x}) = \frac{\mathbf{x}^T\mathbf{K}\,\mathbf{x}}{\mathbf{x}^T\mathbf{M}\,\mathbf{x}}$$

$$f \approx \frac{\sqrt{R}}{2\pi}$$

## Explication

$\mathbf{x}^T\mathbf{K}\mathbf{x} = k(3 - 2 + 1) = 2k$ et $\mathbf{x}^T\mathbf{M}\mathbf{x} = 3m$. Donc $R = 2k/(3m) = 1667\,\mathrm{s^{-2}}$ et $f \approx 6{,}50\,\mathrm{Hz}$.

Le vrai premier mode est $(1,\ 2)^T$, avec $\omega_1^2 = k/(2m)$, soit $f_1 = 5{,}63\,\mathrm{Hz}$. L'estimation dépasse de 15 %.

Le quotient de Rayleigh est toujours une borne supérieure de $\omega_1^2$. Une erreur du premier ordre sur le vecteur ne donne qu'une erreur du second ordre sur la fréquence.

## En pratique

Avec la déformée statique sous poids propre comme vecteur d'essai, la méthode de Rayleigh donne souvent la première fréquence à quelques pour cent près. C'est un bon contrôle rapide d'un calcul éléments finis.

## Reference

M. Géradin, D. Rixen, *Mechanical Vibrations: Theory and Application to Structural Dynamics*, Wiley.

## Verification

```python
import numpy as np
m, k = 80, 2e5
M = m*np.array([[2, 0], [0, 1]])
K = k*np.array([[3, -1], [-1, 1]])
x = np.array([1, 1])
R = x @ K @ x/(x @ M @ x)
reponse = np.sqrt(R)/(2*np.pi)
```
