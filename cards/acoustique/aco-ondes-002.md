---
schema_version: 0
id: aco-ondes-002
type: qcm
domaine: acoustique
sous_domaine: ondes
notions: [2]
niveau: 1
statut: brouillon
symboles: {gamma: gaz, c: son}
cours: cours-ondes-planes
tags: [célérité, Laplace, Newton, adiabatique]
choix:
  - texte: Il a supposé les compressions isothermes
    correct: true
  - texte: Il a négligé la viscosité de l'air
    pourquoi: La viscosité cause une absorption, pas un écart de 15 % sur la célérité.
  - texte: Il a négligé l'humidité de l'air
    pourquoi: L'humidité change la célérité de moins de 1 %.
  - texte: Il a pris une onde sphérique au lieu d'une onde plane
    pourquoi: La géométrie de l'onde ne change pas sa célérité en champ lointain.
---

## Enonce

Newton a calculé la célérité du son avec $c = \sqrt{P_0/\rho_0}$. Il a trouvé environ $290\,\mathrm{m/s}$, soit 15 % de moins que la mesure.

## Question

D'où vient son erreur ?

## Formule

$$c_\text{Newton} = \sqrt{P_0/\rho_0}$$

$$c_\text{Laplace} = \sqrt{\gamma P_0/\rho_0}$$

## Explication

Une onde sonore est trop rapide pour que la chaleur diffuse sur une demi-longueur d'onde. Les compressions sont donc adiabatiques, pas isothermes. La raideur du gaz est multipliée par $\gamma = 1{,}4$, et la célérité par $\sqrt{1{,}4} = 1{,}18$.

Laplace a corrigé la formule en 1816.

## En pratique

Aux très basses fréquences dans un petit volume (cavité poreuse, isolant fibreux), les échanges thermiques deviennent possibles. Le comportement tend alors vers l'isotherme.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 5.

## Verification

```python
import numpy as np
P, rho = 101325, 1.204
newton, laplace = np.sqrt(P/rho), np.sqrt(1.4*P/rho)
assert 285 < newton < 295 and 14 < 100*(1 - newton/laplace) < 16
correct = 0
```
