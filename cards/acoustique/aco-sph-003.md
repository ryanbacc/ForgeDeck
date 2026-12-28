---
schema_version: 0
id: aco-sph-003
type: qcm
domaine: acoustique
sous_domaine: ondes-spheriques
notions: [2]
niveau: 2
statut: brouillon
symboles: {p: pression, u: vitesse, rho: fluide, c: son, k: onde, r: distance}
cours: cours-ondes-spheriques
tags: [champ proche, impédance de rayonnement, onde sphérique]
schema: [source, source pulsante, toi, 'kr = 0,1']
graphe: {y: x/sqrt(1+x**2), x: [x, 0.01, 100, kr, log], axe: ['|p/u| / ρc', log], en: 0.1}
choix:
  - texte: Environ 0,1 ρc, presque en quadrature
    correct: true
  - texte: Environ ρc, en phase
    pourquoi: "C'est le champ lointain, kr ≫ 1."
  - texte: Environ 10 ρc, presque en quadrature
    pourquoi: "Le module vaut ρc·kr, pas ρc/kr : l'impédance est faible en champ proche."
  - texte: Environ 0,1 ρc, en phase
    pourquoi: "En champ proche, l'impédance est surtout réactive (effet de masse)."
---

## Enonce

Une petite source pulsante rayonne une onde sphérique harmonique. On se place à une distance $r$ telle que $kr = 0{,}1$.

## Question

Que vaut l'impédance spécifique $p/u$ ?

## Formule

$$\frac{p}{u} = \rho c\, \frac{jkr}{1 + jkr}$$

## Explication

Pour $kr = 0{,}1$ : module $\rho c \times 0{,}1/\sqrt{1{,}01} \approx 0{,}0995\,\rho c$. Phase : $90{}^\circ - \arctan 0{,}1 \approx 84{}^\circ$.

La pression est presque en quadrature avec la vitesse. Le fluide proche se comporte comme une masse entraînée : il stocke de l'énergie sans la rayonner.

## En pratique

Près d'une petite source, une forte vitesse donne peu de pression rayonnée. Une sonde intensimétrique y mesure un fort champ réactif.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import numpy as np
correct = 0
z = 1j*0.1/(1 + 1j*0.1)
assert abs(abs(z) - 0.1) < 0.01
assert 80 < np.degrees(np.angle(z)) < 90
```
