---
schema_version: 0
id: mat-edp-002
type: numerique
domaine: maths
sous_domaine: edp
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-algebre-edp
tags: [corde vibrante, séparation de variables, modes]
reponse: 143
unite: '\mathrm{m/s}'
tolerance: 1%
---

## Enonce

Une corde de guitare a une longueur vibrante de $0{,}65\,\mathrm{m}$. Elle est fixée aux deux bouts. Son fondamental vaut $110\,\mathrm{Hz}$ (la grave).

## Question

Quelle est la célérité des ondes transverses sur la corde ?

## Formule

$$f_n = \frac{n\,c}{2L}$$

## Explication

La séparation de variables donne les modes $\sin(n\pi x/L)$. Le mode 1 contient une demi-longueur d'onde : $\lambda_1 = 2L = 1{,}3\,\mathrm{m}$.

$c = 2L f_1 = 1{,}3 \times 110 = 143\,\mathrm{m/s}$.

## En pratique

$c = \sqrt{T/\mu}$ : connaissant la masse linéique, on en tire la tension. Les modes suivants sont à 220, 330, 440 Hz : harmoniques exactes, car la corde n'est pas dispersive.

## Reference

Fletcher, Rossing, *The Physics of Musical Instruments*, 2e éd.

## Verification

```python
reponse = 2*0.65*110
```
