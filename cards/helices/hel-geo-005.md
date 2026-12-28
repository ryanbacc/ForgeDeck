---
schema_version: 0
id: hel-geo-005
type: numerique
domaine: helices
sous_domaine: geometrie
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-helice
tags: [pas, rapport pas/diamètre, angle de pas]
reponse: 24.45
unite: '{}^\circ'
tolerance: 1%
---

## Enonce

Une hélice a un rapport pas sur diamètre $P/D = 1{,}0$, constant sur le rayon. On regarde la section à $r = 0{,}7R$.

## Question

Quel est l'angle de pas géométrique de cette section ?

## Formule

$$\tan\phi = \frac{P}{2\pi r} = \frac{P/D}{0{,}7\pi}$$

## Explication

En un tour, la section avance de $P$ et parcourt $2\pi r = 0{,}7\pi D$. On obtient $\tan\phi = 1/(0{,}7\pi) = 0{,}455$, donc $\phi \approx 24{,}5{}^\circ$. À pas constant, l'angle décroît vers le bout de pale. On cite souvent le pas à $0{,}7R$ comme pas de référence.

## En pratique

Le rapport de surface, le dévers et l'inclinaison complètent la description de la pale. Ils se lisent sur le plan de l'hélice.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
import math
reponse = math.degrees(math.atan(1/(0.7*math.pi)))
```
