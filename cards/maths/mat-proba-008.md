---
schema_version: 0
id: mat-proba-008
type: qcm
domaine: maths
sous_domaine: probabilites
notions: [4]
niveau: 2
statut: brouillon
symboles: {rho: correlation, x: variable, 'y': variable, sigma_x: ecart, sigma_y: ecart, 'n': bruit, sigma: ecart, gamma: coherence}
cours: cours-probabilites
tags: [coefficient de corrélation, bruit additif, rapport signal sur bruit]
graphe: {y: 1/sqrt(1+r**2), x: [r, 0, 5, bruit / signal (écarts-types)], axe: [corrélation, 0, 1], en: 1}
choix:
  - texte: $\rho = 0{,}5$
    pourquoi: "C'est le rapport des variances. $\\rho$ fait intervenir les écarts-types."
  - texte: $\rho = 0$
    pourquoi: "Le signal $x$ est présent dans $y$ : la covariance vaut $\\sigma_x^2$, pas 0."
  - texte: $\rho = 1$
    pourquoi: "Il faudrait $y$ proportionnel à $x$. Le bruit ajouté réduit $\\rho$."
  - texte: $\rho \approx 0{,}71$
    detail: '$1/\sqrt{2}$'
    correct: true
---

## Enonce

Deux voies mesurent $x$ et $y = x + n$. Le signal $x$ et le bruit $n$ sont indépendants, de moyenne nulle et de même variance $\sigma^2$.

## Question

Que vaut le coefficient de corrélation entre $x$ et $y$ ?

## Formule

$$\rho = \frac{\mathrm{cov}(x, y)}{\sigma_x\,\sigma_y}$$

## Explication

$\mathrm{cov}(x, x + n) = \sigma^2 + 0 = \sigma^2$. Les variances s'ajoutent : $\sigma_y = \sigma\sqrt{2}$.

Donc $\rho = \sigma^2/(\sigma \cdot \sigma\sqrt{2}) = 1/\sqrt{2} \approx 0{,}71$.

En général, $\rho^2 = \mathrm{RSB}/(1 + \mathrm{RSB})$ avec RSB le rapport des variances. Ici RSB = 1, soit 0 dB.

## En pratique

C'est la même structure que la cohérence $\gamma^2$ entre deux voies. Une cohérence de 0,5 signale un bruit aussi fort que le signal utile.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
import numpy as np
correct = 3
rng = np.random.default_rng(1)
x = rng.standard_normal(200000)
y = x + rng.standard_normal(200000)
assert abs(np.corrcoef(x, y)[0, 1] - 2**-0.5) < 0.01
```
