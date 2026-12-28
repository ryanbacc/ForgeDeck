---
schema_version: 0
id: mat-fs-004
type: numerique
domaine: maths
sous_domaine: fonctions-speciales
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-fonctions-speciales
tags: [Bessel, membrane circulaire, mode (1,1), spectre non harmonique]
reponse: 1.5933
unite: ''
tolerance: 1%
---

## Enonce

Une membrane circulaire est tendue et fixée sur son bord. Son mode fondamental $(0,1)$ a un cercle nodal : le bord. Le mode $(1,1)$ a en plus un diamètre nodal.

## Question

Que vaut le rapport $f_{11}/f_{01}$ ?

## Formule

$$f_{mn} = \frac{j_{mn}\,c}{2\pi a}$$

$$\frac{f_{11}}{f_{01}} = \frac{j_{11}}{j_{01}}$$

## Explication

Les fréquences propres suivent les zéros $j_{mn}$ de $J_m$. Le premier zéro de $J_0$ vaut $j_{01} = 2{,}405$. Le premier zéro de $J_1$ vaut $j_{11} = 3{,}832$.

Le rapport vaut $3{,}832/2{,}405 = 1{,}593$. Ce n'est pas un entier : le spectre n'est pas harmonique, au contraire d'une corde.

Le rapport ne dépend ni du rayon, ni de la tension, ni de la masse surfacique.

## En pratique

C'est pourquoi une timbale sonne moins « accordée » qu'une corde. Les facteurs d'instrument ajustent la charge d'air pour rapprocher les partiels d'une série harmonique.

## Reference

Morse, Ingard, *Theoretical Acoustics*.

## Verification

```python
from scipy.special import jn_zeros
reponse = jn_zeros(1, 1)[0] / jn_zeros(0, 1)[0]
```
