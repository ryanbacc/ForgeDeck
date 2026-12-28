---
schema_version: 0
id: vib-exp-003
type: ordre-grandeur
domaine: vibrations
sous_domaine: experimental
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-experimental
tags: [marteau de choc, durée d'impact, bande utile]
reponse: 5000
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Un marteau à pointe en acier donne, sur une structure métallique, un choc qui dure environ $0{,}2\,\mathrm{ms}$.

## Question

Ordre de grandeur de la fréquence maximale correctement excitée ?

## Formule

$$f_\mathrm{max} \approx \frac{1}{\tau}$$

## Explication

Le spectre d'un choc bref est plat jusqu'à environ $1/\tau$, puis il chute. $1/0{,}2\,\mathrm{ms} = 5\,\mathrm{kHz}$.

Au-delà, la force injectée est trop faible : la cohérence s'effondre.

## En pratique

Pour les basses fréquences, prends une pointe molle (caoutchouc) : le choc est plus long, l'énergie se concentre dans la bande utile.

## Reference

Ewins, *Modal Testing*, 2e éd.

## Verification

```python
reponse = 1/0.2e-3
```
