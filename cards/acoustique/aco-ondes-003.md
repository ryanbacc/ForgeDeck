---
schema_version: 0
id: aco-ondes-003
type: ordre-grandeur
domaine: acoustique
sous_domaine: ondes
notions: [4]
niveau: 1
statut: brouillon
symboles: {lambda: onde, c: son, f: frequence}
cours: cours-ondes
tags: [longueur d'onde, eau]
graphe: {y: c/f, x: [f, 20, 100000, fréquence (Hz), log], p: [c, 340, 5000, 1500, célérité (m/s)], axe: [longueur d'onde (m), log], en: 1000}
reponse: 1.5
unite: '\mathrm{m}'
facteur: 1.5
---

## Enonce

Un sonar émet à $1\,\mathrm{kHz}$ dans l'eau de mer.

## Question

Ordre de grandeur de la longueur d'onde ?

## Formule

$$\lambda = \frac{c}{f}$$

## Explication

$c \approx 1500\,\mathrm{m/s}$ dans l'eau, donc $\lambda \approx 1{,}5\,\mathrm{m}$. Dans l'air, à la même fréquence : $34\,\mathrm{cm}$, soit 4,4 fois moins.

## En pratique

Une antenne n'est directive que si sa taille dépasse quelques longueurs d'onde. À 1 kHz dans l'eau, il faut donc plusieurs mètres.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd., chap. 1.

## Verification

```python
reponse = 1500/1000
```
