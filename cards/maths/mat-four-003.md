---
schema_version: 0
id: mat-four-003
type: numerique
domaine: maths
sous_domaine: fourier
notions: [3]
niveau: 1
statut: brouillon
cours: cours-fourier
tags: [repliement, Shannon, échantillonnage]
reponse: 300
unite: '\mathrm{Hz}'
tolerance: 1%
widget_verso: repliement
widget_params: {r: 1.3}
---

## Enonce

Un sinus de $1300\,\mathrm{Hz}$ est échantillonné à $f_s = 1000\,\mathrm{Hz}$, sans filtre anti-repliement.

## Question

À quelle fréquence apparaît-il dans le spectre (entre 0 et $f_s/2$) ?

## Formule

$$f_a = |f - k f_s|$$

## Explication

On retire le multiple de $f_s$ le plus proche : $|1300 - 1000| = 300\,\mathrm{Hz}$.

Les échantillons de 1300 Hz et de 300 Hz sont identiques. Rien ne permet de les distinguer après coup.

## En pratique

Le repliement se corrige seulement avant l'échantillonnage, par un filtre analogique. Aucun traitement numérique ne le rattrape.

## Reference

Oppenheim, Schafer, *Discrete-Time Signal Processing*, 3e éd.

## Verification

```python
reponse = abs(1300 - 1000)
```
