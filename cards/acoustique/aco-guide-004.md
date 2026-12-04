---
schema_version: 0
id: aco-guide-004
type: numerique
domaine: acoustique
sous_domaine: guides
notions: [4]
niveau: 2
statut: brouillon
cours: cours-guides
tags: [chambre d'expansion, perte en transmission, matrice de transfert, silencieux]
reponse: 13.17
unite: '\mathrm{dB}'
tolerance: 1%
parametres:
  Lc: [0.5, 0.3, 0.8, 0.4, 0.6, 1.0]
  rd: [3, 2, 4, 2.5, 3.5, 5]
---

## Enonce

Un silencieux simple est une chambre d'expansion de $[[Lc]]\,\mathrm{m}$ de long. Son diamètre est [[rd]] fois celui du tuyau d'entrée et de sortie. On reste en onde plane. On néglige l'écoulement et les pertes.

## Question

Quelle est la perte en transmission maximale de ce silencieux ?

## Formule

$$TL = 10\log_{10}(1 + X)$$

$$X = \tfrac14\big(m - \tfrac1m\big)^2\sin^2 kL$$

## Explication

Le rapport des sections vaut $m = [[rd]]^2 = [[m]]$. Le maximum a lieu quand $\sin^2 kL = 1$. On obtient $TL = 10\log_{10}(1 + 0{,}25 \times [[d]]^2) = 10\log_{10}([[X1]]) \approx [[TL]]\,\mathrm{dB}$. Le premier maximum est à $f = c/4L \approx [[f1]]\,\mathrm{Hz}$. La perte est nulle quand $kL = n\pi$, par exemple à $[[f2]]\,\mathrm{Hz}$.

## En pratique

Pour gagner plus, on augmente $m$ ou on met plusieurs chambres. Les creux à $kL = n\pi$ se comblent avec des tubes prolongés dans la chambre. Au-dessus de la coupure de la chambre, la formule n'est plus valide.

## Reference

Munjal, *Acoustics of Ducts and Mufflers*, 2e éd.

## Verification

```python
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
m = rd**2
X = 0.25*(m - 1/m)**2
reponse = 10*np.log10(1 + X)
affiche = {"m": m, "d": g3(m - 1/m), "X1": float(f"{1 + X:.4g}"), "TL": round(reponse, 1),
           "f1": round(343/(4*Lc)), "f2": round(343/(2*Lc))}
```
