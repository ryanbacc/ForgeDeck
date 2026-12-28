---
schema_version: 0
id: hel-efforts-paliers-001
type: qcm
domaine: helices
sous_domaine: efforts-instationnaires
notions: [1]
niveau: 3
statut: brouillon
symboles: {k: pale, Z: pales, q: harmonique, m: ordre, theta: position}
tags: [sillage, harmoniques, efforts aux paliers, fréquence de pale]
schema: [helice, coque, hélice, sillage]
choix:
  - texte: Les harmoniques d'ordre Z et ses multiples
    correct: true
  - texte: Les harmoniques d'ordre Z ± 1
    pourquoi: Elles donnent les efforts transverses et les moments de flexion, pas la poussée.
  - texte: L'harmonique d'ordre 1
    pourquoi: Elle s'annule dans la somme sur les pales pour la poussée.
  - texte: Toutes les harmoniques
    pourquoi: La somme sur Z pales régulièrement espacées filtre la plupart des ordres.
---

## Enonce

Une hélice à $Z$ pales tourne dans le sillage non uniforme d'une coque. On décompose la vitesse axiale du sillage en harmoniques circonférentielles d'ordre $q$.

## Question

Quelles harmoniques du sillage créent la fluctuation de poussée sur l'arbre, à la fréquence de passage de pale et ses multiples ?

## Formule

$$\sum_{k=0}^{Z-1} e^{\,j q\,\frac{2\pi k}{Z}} = \begin{cases} Z & \text{si } q = mZ \\ 0 & \text{sinon} \end{cases}$$

## Explication

Chaque pale voit la même harmonique $q$ avec un déphasage $2\pi k q / Z$. La poussée totale est la somme sur les pales : seules les harmoniques $q = mZ$ survivent. Pour les efforts transverses, la projection sur les axes ajoute un facteur $e^{\pm j\theta}$ : ce sont alors les harmoniques $q = mZ \pm 1$ qui comptent.

## En pratique

Pour réduire la poussée fluctuante, on travaille l'harmonique $Z$ du sillage. Pour les efforts transverses, on regarde les harmoniques $Z \pm 1$.

## Reference

Breslin, Andersen, *Hydrodynamics of Ship Propellers*, Cambridge University Press, 1994.

## Verification

```python
import numpy as np
Z = 5
s = lambda q: abs(np.exp(1j*q*2*np.pi*np.arange(Z)/Z).sum())
assert s(Z) == Z and s(2*Z) == Z
assert s(Z + 1) < 1e-9 and s(Z - 1) < 1e-9 and s(1) < 1e-9
correct = 0
```
