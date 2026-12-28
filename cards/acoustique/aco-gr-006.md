---
schema_version: 0
id: aco-gr-006
type: code
mode: sortie
langage: python
domaine: acoustique
sous_domaine: grandeurs
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-grandeurs
tags: [intensité active, intensité apparente, numpy]
sortie: '1.5 3.0'
---

## Enonce

On compare une moyenne temporelle directe et un calcul en notation complexe. La pression et la vitesse sont déphasées de $60{}^\circ$. Le signal dure exactement 10 périodes.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
t = np.linspace(0, 1, 1000,
                endpoint=False)
w = 2 * np.pi * 10
p = 2 * np.cos(w * t)
u = 3 * np.cos(w * t - np.pi / 3)
P = 2 + 0j
U = 3 * np.exp(-1j * np.pi / 3)
a = np.mean(p * u)
b = 0.5 * abs(P * U)
print(round(a, 2), round(b, 2))
```

## Formule

$$\langle p u \rangle = \tfrac12 |\hat p||\hat u| \cos\varphi$$

## Explication

`a` est la moyenne directe : $\tfrac12 \times 2 \times 3 \times \cos 60{}^\circ = 1{,}5$. `b` utilise le module du produit : il ignore la phase et donne $3{,}0$.

`b` est l'intensité apparente. Pour l'intensité active, il faut `0.5 * (P * np.conj(U)).real`.

## En pratique

Dans un champ réactif, l'écart entre intensité apparente et intensité active peut dépasser 10 dB.

## Reference

Fahy, *Sound Intensity*, 2e éd.
