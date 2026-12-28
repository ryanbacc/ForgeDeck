---
schema_version: 0
id: mec-ef-004
type: code
mode: sortie
langage: python
domaine: mecanique
sous_domaine: elements-finis
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-elements-finis
tags: [masse cohérente, masse concentrée, barre]
sortie: '1.103 0.9'
---

## Enonce

Une barre encastrée-libre est modélisée par **un seul** élément linéaire. On compare la première pulsation propre obtenue avec masse cohérente et avec masse concentrée, à la valeur exacte. Pulsations en unités de $c/L$.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
w_coh = np.sqrt(3)
w_lump = np.sqrt(2)
w_ex = np.pi / 2
print(round(w_coh / w_ex, 3),
      round(w_lump / w_ex, 3))
```

## Formule

$$\omega^2 = \frac{k}{m}, \quad k = \frac{EA}{L}$$

## Explication

Masse cohérente : le nœud libre porte $\rho A L/3$, d'où $\omega = \sqrt3\,c/L$. Concentrée : il porte $\rho AL/2$, d'où $\sqrt2\,c/L$. Exact : $\pi/2\,c/L$.

Rapports : 1,103 et 0,900. La masse cohérente surestime de 10 %, la concentrée sous-estime de 10 %.

## En pratique

Avec un maillage fin, les deux convergent. Les codes explicites préfèrent la masse concentrée : elle est diagonale, donc rapide à inverser.

## Reference

Cook, Malkus, Plesha, Witt, *Concepts and Applications of Finite Element Analysis*, 4e éd.
