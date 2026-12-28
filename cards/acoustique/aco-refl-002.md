---
schema_version: 0
id: aco-refl-002
type: qcm
domaine: acoustique
sous_domaine: reflexion
notions: [2]
niveau: 1
statut: brouillon
symboles: {R: reflexion, Z_2: milieu, Z_1: milieu, lambda: onde}
cours: cours-ondes-planes
tags: [paroi rigide, réflexion, onde stationnaire]
graphe: {y: 2*Z/(Z+1), x: [Z, 0.01, 1000, impédance paroi / fluide, log], axe: pression / incidente, en: 1}
choix:
  - texte: Elle est nulle
    pourquoi: C'est le cas d'une surface libre (paroi molle), où R = −1.
  - texte: Elle est égale à la pression incidente
    pourquoi: L'onde réfléchie s'ajoute à l'onde incidente au niveau de la paroi.
  - texte: Elle vaut le double de la pression incidente
    correct: true
  - texte: Elle dépend de la fréquence
    pourquoi: Pour une paroi parfaitement rigide, R = +1 à toutes les fréquences.
---

## Enonce

Une onde plane arrive en incidence normale sur une paroi parfaitement rigide.

## Question

Que vaut l'amplitude de la pression **sur la paroi** ?

## Formule

$$R = \frac{Z_2 - Z_1}{Z_2 + Z_1} \xrightarrow[Z_2 \to \infty]{} +1$$

$$p_\text{paroi} = (1 + R)\,p_i = 2\,p_i$$

## Explication

La paroi impose une vitesse nulle. L'onde réfléchie a la même amplitude et la même phase en pression : les pressions s'ajoutent, $+6\,\mathrm{dB}$. Les vitesses, elles, s'annulent.

Devant la paroi se forme une onde stationnaire : ventre de pression sur la paroi, nœud de pression à $\lambda/4$.

## En pratique

Un microphone plaqué contre une paroi lit 6 dB de plus qu'en champ libre. Un absorbant poreux est efficace là où la vitesse est grande : à $\lambda/4$ de la paroi, pas collé contre elle.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 6.

## Verification

```python
import numpy as np
Z1 = 413
for Z2 in (1e9, 1e12):
    R = (Z2 - Z1)/(Z2 + Z1)
    assert abs((1 + R) - 2) < 1e-5
assert round(20*np.log10(2)) == 6
correct = 2
```
