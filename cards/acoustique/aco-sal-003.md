---
schema_version: 0
id: aco-sal-003
type: numerique
domaine: acoustique
sous_domaine: salles
notions: [3]
niveau: 1
statut: brouillon
cours: cours-salles
tags: [distance critique, champ diffus, champ direct]
reponse: 0.892
unite: '\mathrm{m}'
tolerance: 2%
---

## Enonce

Une salle a une aire d'absorption équivalente $A = 40\,\mathrm{m^2}$. Une source omnidirectionnelle ($Q = 1$) y fonctionne.

## Question

À quelle distance le champ direct et le champ diffus ont-ils la même énergie ?

## Formule

$$r_c = \sqrt{\frac{Q A}{16\pi}}$$

## Explication

$r_c = \sqrt{40/(16\pi)} = \sqrt{0{,}796} = 0{,}89\,\mathrm{m}$.

Au-delà d'un mètre environ, le champ diffus domine. Le niveau devient presque uniforme dans la salle.

## En pratique

Dans un atelier, un écran près d'une machine n'aide que dans la zone de champ direct. Plus loin, il faut absorber.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
import numpy as np
reponse = np.sqrt(40/(16*np.pi))
```
