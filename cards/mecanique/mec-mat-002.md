---
schema_version: 0
id: mec-mat-002
type: ordre-grandeur
domaine: mecanique
sous_domaine: materiaux
notions: [1, 2]
niveau: 1
statut: brouillon
masque: true
cours: cours-materiaux
tags: [déformation élastique, limite élastique, acier]
reponse: 0.169
unite: '\%'
facteur: 2
---

## Enonce

Un acier S355 a une limite élastique $R_e = 355\,\mathrm{MPa}$ et un module $E = 210\,\mathrm{GPa}$.

## Question

Quelle est la déformation au moment où il atteint sa limite élastique ?

## Formule

$$\varepsilon_e = \frac{R_e}{E}$$

## Explication

$\varepsilon_e = 355/210\,000 = 1{,}7\cdot10^{-3}$, soit environ 0,17 %.

Une barre de 1 m s'allonge donc de moins de 2 mm avant de plastifier. Les déformations élastiques des métaux sont très petites.

## En pratique

C'est pourquoi les jauges de déformation mesurent des microdéformations ($\mu\varepsilon$) : $1700\,\mu\varepsilon$ ici. C'est aussi ce qui justifie l'hypothèse des petites perturbations.

## Reference

Ashby, Jones, *Engineering Materials 1*.

## Verification

```python
reponse = 355e6/210e9*100
```
