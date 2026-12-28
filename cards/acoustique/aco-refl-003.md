---
schema_version: 0
id: aco-refl-003
type: qcm
domaine: acoustique
sous_domaine: reflexion
notions: [4]
niveau: 1
statut: brouillon
cours: cours-ondes-planes
tags: [compréhension, angle critique, réfraction, interface air-eau]
graphe: {y: asin(n*sin(a*pi/180))*180/pi, x: [a, 0, 90, angle incident (°)], p: [n, 0.5, 5, 4.3, célérité 2 / célérité 1], axe: [angle transmis (°), 0, 90], en: 10}
schema: [interface, air, eau, 45°]
choix:
  - texte: 'Il entre en se rapprochant de la verticale'
    pourquoi: 'Il faudrait un milieu plus lent. L''eau est plus rapide : l''onde s''écarte de la verticale.'
  - texte: 'Il entre tout droit'
    pourquoi: 'Il faudrait la même célérité des deux côtés.'
  - texte: 'Il est entièrement réfléchi'
    correct: true
  - texte: 'Il est absorbé par la surface'
    pourquoi: 'La surface ne dissipe presque rien. L''énergie repart dans l''air.'
---

## Enonce

Un son arrive de l'air sur l'eau, avec un angle de 45° par rapport à la verticale.

## Question

Que fait-il ?

## Formule

$$\frac{\sin\theta_1}{c_1} = \frac{\sin\theta_2}{c_2}$$

$$\sin\theta_c = \frac{c_1}{c_2}$$

## Explication

**Le mot.** L'angle critique est l'angle au-delà duquel plus rien ne se propage de l'autre côté.

**L'image.** Une rangée de marcheurs se tient par la main. Ceux qui entrent dans la zone rapide partent en avant et la ligne pivote. Au-delà d'un certain angle, elle ne peut plus pivoter assez.

**Ce qui joue.** Seul le rapport des célérités compte, pas la fréquence. Célérités proches : l'angle critique s'ouvre vers 90°. Ici, l'eau est 4,3 fois plus rapide : il tombe à 13°.

**La même idée ailleurs.** C'est la réflexion totale des fibres optiques. La lumière y est piégée côté verre, car elle va plus vite dehors.

## Calcul

**Données.** Une onde plane passe de l'air ($c_1 = 343\,\mathrm{m/s}$) à l'eau ($c_2 = 1480\,\mathrm{m/s}$). L'angle d'incidence est mesuré par rapport à la normale.

$\sin\theta_c = 343/1480 = 0{,}232$, donc $\theta_c = 13{,}4{}^\circ$.

Au-delà, $\sin\theta_2$ dépasserait 1. L'onde transmise devient évanescente : la réflexion est totale.

## En pratique

Une source en l'air n'éclaire donc la mer que par un cône étroit sous elle. De l'eau vers l'air, il n'y a pas d'angle critique.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
reponse = np.degrees(np.arcsin(343/1480))
assert abs(reponse - 13.4) <= 0.02*abs(reponse)
correct = 2
```
