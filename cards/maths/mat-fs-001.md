---
schema_version: 0
id: mat-fs-001
type: numerique
domaine: maths
sous_domaine: fonctions-speciales
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-fonctions-speciales
tags: [Bessel, zéro de J0, membrane circulaire]
reponse: 114.11
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Une membrane circulaire de rayon $a = 15\,\mathrm{cm}$ est fixée sur son bord. Sa tension vaut $T = 1000\,\mathrm{N/m}$. Sa masse surfacique vaut $\sigma = 0{,}5\,\mathrm{kg/m^2}$.

## Question

Quelle est la fréquence de son premier mode, en hertz ?

## Formule

$$c = \sqrt{T/\sigma}$$

$$f_{01} = \frac{j_{0,1}\,c}{2\pi a}$$

## Explication

Les ondes transverses sur la membrane ont la célérité $c = \sqrt{1000/0{,}5} = 44{,}7\,\mathrm{m/s}$.

Le mode à symétrie de révolution suit $J_0(kr)$. Le bord fixe impose $J_0(ka) = 0$, donc $ka = j_{0,1} = 2{,}405$.

$f_{01} = 2{,}405 \times 44{,}7 / (2\pi \times 0{,}15) \approx 114\,\mathrm{Hz}$.

Les modes suivants ne sont pas harmoniques : $j_{1,1}/j_{0,1} = 1{,}59$. C'est pourquoi une timbale n'a pas de hauteur nette sans réglage.

## En pratique

Le même calcul donne les modes d'un diaphragme de capteur ou d'une membrane de haut-parleur, tant que la raideur de flexion reste négligeable devant la tension.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
from scipy.special import jn_zeros
c = math.sqrt(1000 / 0.5)
reponse = jn_zeros(0, 1)[0] * c / (2 * math.pi * 0.15)
```
