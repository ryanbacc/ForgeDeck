---
schema_version: 0
id: vib-mdof-003
type: numerique
domaine: vibrations
sous_domaine: mdof
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-mdof
tags: [amortissement de Rayleigh, amortissement modal]
reponse: 1.15
unite: '\%'
tolerance: 2%
---

## Enonce

On règle un amortissement de Rayleigh $C = \alpha M + \beta K$. On impose $\zeta = 2\,\%$ à $10\,\mathrm{Hz}$ et à $100\,\mathrm{Hz}$.

## Question

Quel amortissement réduit obtient-on à $31{,}6\,\mathrm{Hz}$, en pourcentage ?

## Formule

$$\zeta(\omega) = \frac{\alpha}{2\omega} + \frac{\beta\omega}{2}$$

## Explication

Les deux conditions donnent $\alpha = 2{,}28\,\mathrm{s^{-1}}$ et $\beta = 5{,}79\cdot10^{-5}\,\mathrm{s}$.

$31{,}6\,\mathrm{Hz}$ est la moyenne géométrique des deux fréquences. C'est là que $\zeta$ est minimal : $\zeta \approx 1{,}15\,\%$.

Hors de la bande, $\zeta$ croît vite : en $1/\omega$ en dessous, en $\omega$ au-dessus.

## En pratique

Entre les deux fréquences de calage, Rayleigh sous-amortit d'un facteur proche de 2. Avec un amortissement modal, on fixe $\zeta$ mode par mode.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.

## Verification

```python
import numpy as np
w1, w2 = 2*np.pi*10, 2*np.pi*100
A = [[1/(2*w1), w1/2], [1/(2*w2), w2/2]]
a, b = np.linalg.solve(A, [0.02, 0.02])
w = 2*np.pi*31.6
reponse = 100*(a/(2*w) + b*w/2)
```
