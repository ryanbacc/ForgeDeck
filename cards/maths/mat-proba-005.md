---
schema_version: 0
id: mat-proba-005
type: qcm
domaine: maths
sous_domaine: probabilites
notions: [1]
niveau: 1
statut: brouillon
symboles: {P: probabilite, X: aleatoire, sigma: ecart, Phi: repartition}
cours: cours-probabilites
tags: [loi normale, trois sigma, valeurs aberrantes]
choix:
  - texte: Environ 4,6 %
    pourquoi: "C'est la part hors de $\\pm 2\\sigma$."
  - texte: Environ 1 %
    pourquoi: "1 % hors de l'intervalle correspond à $\\pm 2{,}58\\sigma$."
  - texte: Environ 0,27 %
    detail: soit 1 valeur sur 370
    correct: true
  - texte: Environ 0,003 %
    pourquoi: "C'est l'ordre de grandeur hors de $\\pm 4\\sigma$ (0,006 %)."
---

## Enonce

Un bruit de mesure suit une loi normale de moyenne nulle et d'écart-type $\sigma$. On enregistre un grand nombre d'échantillons.

## Question

Quelle part des échantillons sort de l'intervalle $\pm 3\sigma$ ?

## Formule

$$P(|X| > 3\sigma) = 2\,[1 - \Phi(3)]$$

## Explication

La loi normale place 99,73 % des valeurs dans $\pm 3\sigma$. Il reste 0,27 %, soit une valeur sur 370 environ.

Sur un signal d'un million d'échantillons, on attend donc environ 2700 dépassements de $3\sigma$. Un dépassement n'est pas forcément une anomalie.

## En pratique

Le facteur de crête d'un bruit gaussien n'est pas 3 : sur un long enregistrement, il dépasse souvent 4. Dimensionne la plage d'un acquisiteur en conséquence.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
from scipy.stats import norm
p = 2*norm.sf(3)*100
assert abs(p - 0.27) < 0.01
correct = 2
```
