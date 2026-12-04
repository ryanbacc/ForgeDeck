---
schema_version: 0
id: vac-num-008
type: numerique
domaine: vibroacoustique
sous_domaine: numerique
notions: [8]
niveau: 2
statut: brouillon
cours: cours-simulation
tags: [CFL, pas de temps, schéma explicite]
reponse: 0.967
unite: '\mathrm{\mu s}'
tolerance: 2%
---

## Enonce

Un calcul temporel explicite porte sur une pièce en acier ($E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$). Le plus petit élément mesure $5\,\mathrm{mm}$.

## Question

Quel est le pas de temps maximal selon le critère de Courant (CFL) ?

## Formule

$$\Delta t \le \frac{h_\mathrm{min}}{c}$$

$$c = \sqrt{E/\rho}$$

## Explication

$c = \sqrt{210\cdot10^9/7850} = 5170\,\mathrm{m/s}$. $\Delta t \le 0{,}005/5170 = 0{,}97\,\mathrm{\mu s}$.

L'onde ne doit pas traverser plus d'un élément par pas. Sinon, le schéma diverge.

Un seul petit élément impose ce pas à tout le modèle.

## En pratique

Repère les plus petits éléments avant de lancer : un congé maillé finement peut multiplier le temps de calcul par 10. Les codes utilisent parfois la mise à l'échelle de masse, au prix d'une erreur.

## Reference

Cook, Malkus, Plesha, Witt, *Concepts and Applications of Finite Element Analysis*, 4e éd.

## Verification

```python
import numpy as np
reponse = 0.005/np.sqrt(210e9/7850)*1e6
```
