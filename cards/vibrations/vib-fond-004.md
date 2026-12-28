---
schema_version: 0
id: vib-fond-004
type: qcm
domaine: vibrations
sous_domaine: fondements
notions: [4]
niveau: 2
statut: brouillon
symboles: {r: mode}
cours: cours-dynamique
tags: [somme modale, résidus, antirésonance, point direct]
graphe: {y: abs(1/(1-r**2)+a/(4-r**2)), x: [r, 0, 3, fréquence / 1re résonance], p: [a, -1, 1, 1, 'mode 2 (point direct : > 0)'], axe: ['|H| (relatif)', 0.01, 100, log]}
choix:
  - texte: "Une antirésonance, ou un minimum, selon la position du point"
    pourquoi: "C'est le cas d'une FRF de transfert. Au point direct, l'antirésonance est garantie."
  - texte: "Toujours une antirésonance"
    detail: "résidus de même signe"
    correct: true
  - texte: "Jamais d'antirésonance : la FRF reste au-dessus de la ligne de raideur"
    pourquoi: "Entre deux résonances, les contributions de deux modes de même signe se compensent."
  - texte: "Une antirésonance seulement si l'amortissement est nul"
    pourquoi: "L'amortissement arrondit le creux mais ne le supprime pas s'il reste faible."
---

## Enonce

On mesure la réceptance au point direct d'une structure peu amortie : force et réponse au même point, même direction.

## Question

Que trouve-t-on entre deux résonances successives ?

## Formule

$$H_{jj} = \sum_r \frac{\phi_{jr}^2}{\omega_r^2 - \omega^2}$$

## Explication

Au point direct, chaque résidu vaut $\phi_{jr}^2$ : il est positif. Juste au-dessus de $\omega_r$, le mode $r$ donne un terme négatif. Juste en dessous de $\omega_{r+1}$, le mode suivant donne un terme positif.

La somme change donc de signe entre les deux résonances. Elle passe par zéro : c'est l'antirésonance.

Exemple : deux modes à 100 et 300 Hz, de résidus égaux. L'antirésonance est à $\sqrt{(100^2 + 300^2)/2} = 224\,\mathrm{Hz}$.

Pour une FRF de transfert, les résidus $\phi_{jr}\phi_{kr}$ changent de signe. Les termes peuvent s'ajouter : on voit alors un simple minimum.

## En pratique

Une FRF au point direct sans antirésonance entre deux pics signale une erreur : mauvais point, direction croisée ou capteur décollé.

## Reference

Ewins, *Modal Testing: Theory, Practice and Application*, 2e éd.

## Verification

```python
import math
correct = 1
fa = math.sqrt((100**2 + 300**2) / 2)
assert 100 < fa < 300
```
