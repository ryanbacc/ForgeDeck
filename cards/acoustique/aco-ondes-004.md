---
schema_version: 0
id: aco-ondes-004
type: numerique
domaine: acoustique
sous_domaine: ondes
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-ondes
tags: [linéarisation, nombre de Mach acoustique, petites perturbations]
reponse: 0.00141
unite: ''
tolerance: 2%
---

## Enonce

Un son très fort atteint $140\,\mathrm{dB}$ re $20\,\mathrm{\mu Pa}$ dans l'air. On prend $\rho c = 413\,\mathrm{Pa{\cdot}s/m}$ et $c = 343\,\mathrm{m/s}$. Onde plane.

## Question

Que vaut le nombre de Mach acoustique $u/c$ (valeurs efficaces) ?

## Formule

$$\frac{u}{c} = \frac{p}{\rho c^2} = \frac{\rho'}{\rho_0}$$

## Explication

$p = 2\cdot10^{-5} \times 10^{7} = 200\,\mathrm{Pa}$. $u = 200/413 = 0{,}48\,\mathrm{m/s}$. $u/c = 1{,}4\cdot10^{-3}$.

La linéarisation néglige les termes d'ordre 2 en $u/c$. Même à 140 dB, ils restent mille fois plus petits que les termes gardés.

## En pratique

Sur une longue distance, les petits effets non linéaires s'accumulent : une onde intense se raidit en choc. C'est le cas du bang supersonique ou des sources sonar de forte puissance.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*.

## Verification

```python
p = 2e-5*10**(140/20)
reponse = p/413/343
```
