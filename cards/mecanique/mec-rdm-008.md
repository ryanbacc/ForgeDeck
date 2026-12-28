---
schema_version: 0
id: mec-rdm-008
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [1]
niveau: 2
statut: brouillon
symboles: {V: volume, varepsilon: deformation, nu: poisson}
cours: cours-rdm
tags: [coefficient de Poisson, variation de volume, traction]
schema: [poutre, libre-libre, traction, barre tirée]
graphe: {y: e*(1-2*n), x: [n, 0, 0.5, coefficient de Poisson ν], p: [e, 0.2, 2, 1, déformation ε (‰)], axe: ΔV/V (‰), en: 0.3}
choix:
  - texte: Il diminue, car la section se contracte
    pourquoi: La section se contracte, mais moins que la longueur n'augmente si ν < 0,5.
  - texte: Il ne change pas
    pourquoi: C'est le cas seulement pour ν = 0,5 (caoutchouc, métal en plasticité).
  - texte: Il augmente légèrement
    detail: ΔV/V = ε(1 − 2ν) ≈ 0,4 ε
    correct: true
  - texte: Il augmente de 2ε
    pourquoi: Ce serait vrai avec ν = −0,5, ce qui n'existe pas pour les matériaux usuels.
---

## Enonce

Une barre d'acier ($\nu = 0{,}3$) est tirée dans le domaine élastique. Sa déformation axiale vaut $\varepsilon$.

## Question

Que devient son volume ?

## Formule

$$\frac{\Delta V}{V} = \varepsilon\,(1 - 2\nu)$$

## Explication

La longueur augmente de $\varepsilon$. Chaque dimension transverse diminue de $\nu\varepsilon$. Au premier ordre : $\Delta V/V = \varepsilon - 2\nu\varepsilon = 0{,}4\,\varepsilon$ pour l'acier. Le volume augmente donc un peu. Il reste constant seulement si $\nu = 0{,}5$ : c'est la définition d'un matériau incompressible.

## En pratique

En plasticité, les métaux se déforment à volume constant. C'est pourquoi on prend $\nu = 0{,}5$ dans les calculs de mise en forme.

## Reference

J. Salençon, *Mécanique des milieux continus*, Éditions de l'École polytechnique.

## Verification

```python
nu = 0.3
assert abs((1 - 2*nu) - 0.4) < 1e-12
correct = 2
```
