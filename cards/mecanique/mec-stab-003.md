---
schema_version: 0
id: mec-stab-003
type: numerique
domaine: mecanique
sous_domaine: stabilite
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-stabilite
tags: [élancement, élancement limite, flambement plastique]
reponse: 93.91
unite: ''
tolerance: 2%
---

## Enonce

Un acier S235 a une limite élastique $R_e = 235\,\mathrm{MPa}$ et un module $E = 210\,\mathrm{GPa}$. On cherche l'élancement au-dessous duquel la formule d'Euler cesse d'être valable.

## Question

Quel est l'élancement limite $\lambda_\mathrm{lim}$ ?

## Formule

$$\sigma_\mathrm{cr} = \frac{\pi^2 E}{\lambda^2}$$

$$\lambda_\mathrm{lim} = \pi\sqrt{E/R_e}$$

## Explication

On écrit que la contrainte critique d'Euler égale la limite élastique : $\pi^2 E/\lambda^2 = R_e$.

$\lambda_\mathrm{lim} = \pi\sqrt{210\cdot10^9/235\cdot10^6} = \pi \times 29{,}9 = 93{,}9$.

Exemple : une barre ronde de $20\,\mathrm{mm}$ et $1\,\mathrm{m}$, bi-articulée, a $i = d/4 = 5\,\mathrm{mm}$ et $\lambda = 200$. Elle est dans le domaine d'Euler.

Au-dessous de 94, la plasticité et les défauts réduisent la charge. Euler n'est plus prudent.

## En pratique

Les poteaux courants ont $\lambda$ entre 50 et 120 : zone de transition. On y utilise les courbes de flambement de l'Eurocode 3, pas Euler seul.

## Reference

Timoshenko, Gere, *Theory of Elastic Stability* ; NF EN 1993-1-1 (Eurocode 3).

## Verification

```python
import math
reponse = math.pi*math.sqrt(210e9/235e6)
```
