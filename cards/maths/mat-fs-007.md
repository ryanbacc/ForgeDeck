---
schema_version: 0
id: mat-fs-007
type: qcm
domaine: maths
sous_domaine: fonctions-speciales
notions: [3]
niveau: 3
statut: brouillon
symboles: {x: argument, k: onde, a: rayon, D: directivite, theta: axe}
cours: cours-fonctions-speciales
tags: [piston bafflé, basse fréquence, lobes secondaires, zéro de J1]
graphe: {y: abs(2*J1(a*sin(t*pi/180))/(a*sin(t*pi/180))), x: [t, 0.1, 90, angle à l'axe (°)], p: [a, 0.5, 15, 2, ka], axe: [directivité, 0, 1]}
choix:
  - texte: Un zéro, vers $60{}^\circ$
    pourquoi: "Il faudrait $ka\\sin\\theta = 3{,}832$, donc $\\sin\\theta = 1{,}92$ : impossible."
  - texte: Deux zéros et un lobe secondaire
    pourquoi: "Il faut $ka > 7{,}02$ pour voir le deuxième zéro de $J_1$."
  - texte: "Aucun zéro : un seul lobe, sans lobe secondaire"
    correct: true
  - texte: Une infinité de zéros, car $J_1$ oscille sans fin
    pourquoi: "$x = ka\\sin\\theta$ ne dépasse jamais $ka$. Seuls les zéros inférieurs à $ka$ comptent."
---

## Enonce

Un piston circulaire bafflé rayonne avec $ka = 2$. Sa directivité vaut $D(\theta) = 2J_1(x)/x$ avec $x = ka\sin\theta$, pour $0 \le \theta \le 90{}^\circ$.

## Question

Combien de zéros présente le diagramme de directivité ?

## Formule

$$0 \le x \le ka = 2$$

$$j_{11} = 3{,}832$$

## Explication

Quand $\theta$ va de 0 à $90{}^\circ$, $x$ va de 0 à $ka$. Un zéro de directivité exige $x = j_{1n}$.

Le premier zéro de $J_1$ (hors origine) vaut 3,832. Il est supérieur à 2 : le diagramme n'a aucun zéro. Il a un seul lobe, large. Sur le côté ($\theta = 90{}^\circ$), $D = 2J_1(2)/2 = 0{,}58$, soit environ −4,7 dB.

Le premier zéro n'apparaît que pour $ka > 3{,}832$.

## En pratique

Un transducteur petit devant la longueur d'onde n'a pas de lobes secondaires. Pour former un faisceau étroit, il faut $ka$ grand, donc un diamètre de plusieurs longueurs d'onde.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
from scipy.special import jn_zeros, j1
correct = 2
assert jn_zeros(1, 1)[0] > 2
assert abs(2*j1(2)/2 - 0.577) < 0.01
```
