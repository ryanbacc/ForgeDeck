---
schema_version: 0
id: aco-ondes-008
type: qcm
domaine: acoustique
sous_domaine: ondes
notions: [2]
niveau: 2
statut: brouillon
symboles: {gamma: gaz}
cours: cours-ondes
tags: [Newton, Laplace, adiabatique, eau, rapport des capacités thermiques]
choix:
  - texte: Oui, environ 15 %, comme dans l'air
    pourquoi: "Les 15 % de l'air viennent de √1,4. Ce rapport γ est propre aux gaz parfaits diatomiques."
  - texte: Oui, plus de 15 %, car l'eau est peu compressible
    pourquoi: La faible compressibilité fixe la célérité, pas l'écart entre les deux compressibilités.
  - texte: La question n'a pas de sens pour un liquide
    pourquoi: "Un liquide a bien une compressibilité isotherme et une compressibilité adiabatique. Leur rapport vaut γ."
  - texte: Non, l'écart reste sous 1 %
    correct: true
---

## Enonce

Dans l'air, la formule de Newton (compression isotherme) sous-estime la célérité d'environ 15 %. On applique la même démarche à l'eau à $20\,{}^\circ\mathrm{C}$.

## Question

L'erreur de Newton est-elle aussi forte dans l'eau ?

## Formule

$$\frac{c_\mathrm{adiab}}{c_\mathrm{isoth}} = \sqrt{\gamma}$$

## Explication

Le rapport des célérités vaut $\sqrt{\gamma}$, avec $\gamma = c_p/c_v$. Pour l'air, $\gamma = 1{,}4$ et $\sqrt{\gamma} = 1{,}18$. Pour l'eau à $20\,{}^\circ\mathrm{C}$, $\gamma \approx 1{,}007$ : la dilatation thermique est faible, donc la compression chauffe peu. L'écart vaut environ $0{,}35\,\%$. L'hypothèse adiabatique reste juste, mais elle change peu le résultat.

## En pratique

Pour l'eau, on utilise des formules empiriques en température, salinité et profondeur (Mackenzie, Chen-Millero). Le choix isotherme ou adiabatique n'y joue aucun rôle visible.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
ecart_air = math.sqrt(1.4) - 1
ecart_eau = math.sqrt(1.007) - 1
assert 0.15 < ecart_air < 0.20
assert ecart_eau < 0.01
correct = 3
```
