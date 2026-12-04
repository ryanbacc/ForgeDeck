---
schema_version: 0
id: aco-mod-004
type: numerique
domaine: acoustique
sous_domaine: modes
notions: [3]
niveau: 2
statut: brouillon
cours: cours-modes
tags: [résonateur de Helmholtz, correction de bout]
reponse: 118.2
unite: '\mathrm{Hz}'
tolerance: 2%
widget_verso: helmholtz
parametres:
  V: [1, 2, 0.5, 1.5]
  L: [5, 4, 3, 6]
  a: [1, 1.5, 0.8, 1.2]
---

## Enonce

Un résonateur de Helmholtz a un volume $V = [[V]]\,\mathrm{L}$. Son col mesure $[[L]]\,\mathrm{cm}$ de long et $[[a]]\,\mathrm{cm}$ de rayon. On prend une correction de bout totale de $1{,}7\,a$. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence de résonance ?

## Formule

$$L' = L + 1{,}7\,a$$

$$f_0 = \frac{c}{2\pi}\sqrt{\frac{S}{V L'}}$$

## Explication

$S = \pi a^2 = [[S]]\,\mathrm{m^2}$. $L' = [[Lm]] + [[corr]] = [[Lp]]\,\mathrm{m}$.

$f_0 = 54{,}6 \times \sqrt{S/(V L')} = [[f0]]\,\mathrm{Hz}$.

Hypothèse vérifiée : $\lambda \approx [[lam]]\,\mathrm{m}$, bien plus grand que le résonateur.

## En pratique

On accorde ces résonateurs sur un mode gênant de salle ou de conduit. Un matériau poreux dans le col élargit la bande et réduit le pic.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
S = np.pi * (a/100)**2
Lp = L/100 + 1.7*a/100
reponse = 343/(2*np.pi) * np.sqrt(S/(V*1e-3*Lp))
affiche = {"S": f"{S:.3g}", "Lm": L/100, "corr": f"{1.7*a/100:.3g}",
           "Lp": f"{Lp:.3g}", "f0": f"{reponse:.3g}", "lam": f"{343/reponse:.2g}"}
```
