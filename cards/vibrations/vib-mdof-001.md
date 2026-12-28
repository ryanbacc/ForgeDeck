---
schema_version: 0
id: vib-mdof-001
type: numerique
domaine: vibrations
sous_domaine: mdof
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-mdof
tags: [valeurs propres, 2 DDL, système en chaîne]
reponse: 3.11
unite: '\mathrm{Hz}'
tolerance: 2%
widget_verso: deux-ddl
---

## Enonce

Deux masses $m = 1\,\mathrm{kg}$ forment une chaîne verticale. Un ressort $k = 1000\,\mathrm{N/m}$ relie le bâti à la masse 1. Un ressort identique relie la masse 1 à la masse 2. La masse 2 est libre.

## Question

Quelle est la première fréquence propre ?

## Formule

$$K = k\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$$

$$\det(K - \omega^2 M) = 0$$

## Explication

Avec $\lambda = m\omega^2/k$ : $\lambda^2 - 3\lambda + 1 = 0$, donc $\lambda = (3 \mp \sqrt5)/2$.

$\omega_1 = 0{,}618\sqrt{k/m} = 19{,}5\,\mathrm{rad/s}$, soit $f_1 = 3{,}11\,\mathrm{Hz}$. Le second mode est à $8{,}14\,\mathrm{Hz}$.

Au mode 1, les deux masses bougent en phase. Au mode 2, elles sont en opposition.

## En pratique

Le rapport $1{,}618^2 = 2{,}618$ entre les deux $\omega^2$ est le nombre d'or au carré. Un bon test pour valider un code aux valeurs propres.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.

## Verification

```python
import numpy as np
from scipy.linalg import eigh
K = 1000*np.array([[2, -1], [-1, 1]])
w2 = eigh(K, np.eye(2), eigvals_only=True)
reponse = np.sqrt(w2[0])/(2*np.pi)
```
