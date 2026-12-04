---
schema_version: 0
id: aco-src-003
type: numerique
domaine: acoustique
sous_domaine: sources
notions: [3]
niveau: 2
statut: brouillon
cours: cours-sources
tags: [rendement acoustique, haut-parleur, sensibilité]
reponse: 0.384
unite: '\%'
tolerance: 2%
---

## Enonce

Un haut-parleur monté dans un grand baffle a une sensibilité de $88\,\mathrm{dB}$ SPL à $1\,\mathrm{m}$ pour $1\,\mathrm{W}$ électrique. On suppose un rayonnement uniforme dans le demi-espace. $\rho c = 413\,\mathrm{Pa{\cdot}s/m}$.

## Question

Quel est son rendement acoustique ?

## Formule

$$W = \frac{p^2}{\rho c}\,2\pi r^2$$

## Explication

$p = 20\cdot10^{-6} \times 10^{88/20} = 0{,}502\,\mathrm{Pa}$.

$I = p^2/(\rho c) = 6{,}1\cdot10^{-4}\,\mathrm{W/m^2}$. Surface du demi-espace à $1\,\mathrm{m}$ : $2\pi\,\mathrm{m^2}$.

$W = 3{,}84\,\mathrm{mW}$. Le rendement vaut donc 0,38 %.

## En pratique

Plus de 99 % de la puissance électrique finit en chaleur dans la bobine. Chaque +3 dB de sensibilité double le rendement.

## Reference

Beranek, Mellow, *Acoustics: Sound Fields and Transducers*.

## Verification

```python
import math
p = 20e-6*10**(88/20)
W = p**2/(1.204*343)*2*math.pi
reponse = W*100
```
