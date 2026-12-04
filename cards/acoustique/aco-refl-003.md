---
schema_version: 0
id: aco-refl-003
type: numerique
domaine: acoustique
sous_domaine: reflexion
notions: [4]
niveau: 1
statut: brouillon
cours: cours-ondes-planes
tags: [Snell-Descartes, angle critique, interface air-eau]
reponse: 13.4
unite: '{}^\circ'
tolerance: 2%
---

## Enonce

Une onde plane passe de l'air ($c_1 = 343\,\mathrm{m/s}$) à l'eau ($c_2 = 1480\,\mathrm{m/s}$). L'angle d'incidence est mesuré par rapport à la normale.

## Question

Au-delà de quel angle d'incidence aucune onde ne se propage dans l'eau ?

## Formule

$$\frac{\sin\theta_1}{c_1} = \frac{\sin\theta_2}{c_2}$$

$$\sin\theta_c = \frac{c_1}{c_2}$$

## Explication

$\sin\theta_c = 343/1480 = 0{,}232$, donc $\theta_c = 13{,}4{}^\circ$.

Au-delà, $\sin\theta_2$ dépasserait 1. L'onde transmise devient évanescente : la réflexion est totale.

## En pratique

Vu de l'eau, seul un cône étroit de rayons venus de l'air entre dans l'eau. Dans l'autre sens (eau vers air), il n'existe pas d'angle critique.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
reponse = np.degrees(np.arcsin(343/1480))
```
