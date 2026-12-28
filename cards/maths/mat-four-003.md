---
schema_version: 0
id: mat-four-003
type: numerique
domaine: maths
sous_domaine: fourier
notions: [3]
niveau: 1
statut: brouillon
symboles: {f_a: repliee, f: frequence, k: entier, f_s: echantillonnage}
cours: cours-fourier
tags: [repliement, Shannon, échantillonnage]
reponse: 300
unite: '\mathrm{Hz}'
tolerance: 1%
widget_verso: repliement
widget_params: {r: '[[ratio]]'}
parametres:
  f: [1300, 1450, 1150, 640, 2700]
  fs: [1000, 1000, 1000, 1000, 2000]
---

## Enonce

Un sinus de $[[f]]\,\mathrm{Hz}$ est échantillonné à $f_s = [[fs]]\,\mathrm{Hz}$, sans filtre anti-repliement.

## Question

À quelle fréquence apparaît-il dans le spectre (entre 0 et $f_s/2$) ?

## Formule

$$f_a = |f - k f_s|$$

## Explication

On retire le multiple de $f_s$ le plus proche : $|[[f]] - [[kfs]]| = [[fa]]\,\mathrm{Hz}$.

Les échantillons de [[f]] Hz et de [[fa]] Hz sont identiques. Rien ne permet de les distinguer après coup.

## En pratique

Le repliement se corrige seulement avant l'échantillonnage, par un filtre analogique. Aucun traitement numérique ne le rattrape.

## Reference

Oppenheim, Schafer, *Discrete-Time Signal Processing*, 3e éd.

## Verification

```python
k = round(f/fs)
reponse = abs(f - k*fs)
affiche = {"kfs": k*fs, "fa": reponse, "ratio": f/fs}
```
