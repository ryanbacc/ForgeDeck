---
schema_version: 0
id: vib-mdof-005
type: numerique
domaine: vibrations
sous_domaine: mdof
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-mdof
tags: [masse modale, normalisation, mode propre]
reponse: 0.08165
unite: '\mathrm{kg^{-1/2}}'
tolerance: 1%
---

## Enonce

Un système à deux degrés de liberté a pour matrice de masse $\mathbf{M} = \mathrm{diag}(2m,\ m)$, avec $m = 100\,\mathrm{kg}$. Son premier mode propre, normé à 1 sur la masse 1, vaut $\boldsymbol{\phi}_1 = (1,\ 2)^T$.

## Question

On normalise ce mode à masse modale unitaire. Que vaut sa composante sur la masse 2 ?

## Formule

$$m_1 = \boldsymbol{\phi}_1^T \mathbf{M}\,\boldsymbol{\phi}_1$$

$$\hat{\boldsymbol{\phi}}_1 = \frac{\boldsymbol{\phi}_1}{\sqrt{m_1}}$$

## Explication

La masse modale vaut $m_1 = 2m \times 1^2 + m \times 2^2 = 6m = 600\,\mathrm{kg}$.

On divise le vecteur par $\sqrt{600} = 24{,}5\,\mathrm{kg^{1/2}}$. La composante sur la masse 2 vaut $2/24{,}5 \approx 0{,}0816\,\mathrm{kg^{-1/2}}$.

La masse modale dépend de la normalisation choisie. Elle n'a donc pas de sens physique seule. Le rapport raideur modale sur masse modale, lui, donne toujours $\omega_1^2$.

## En pratique

Les codes éléments finis normalisent souvent les modes à masse unitaire. Les déformées sortent alors en $\mathrm{kg^{-1/2}}$ : il ne faut pas les lire comme des déplacements.

## Reference

M. Géradin, D. Rixen, *Mechanical Vibrations: Theory and Application to Structural Dynamics*, Wiley.

## Verification

```python
import numpy as np
M = np.diag([200.0, 100.0])
phi = np.array([1.0, 2.0])
m1 = phi @ M @ phi
reponse = phi[1]/np.sqrt(m1)
```
