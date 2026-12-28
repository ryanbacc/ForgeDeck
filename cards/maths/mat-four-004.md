---
schema_version: 0
id: mat-four-004
type: numerique
domaine: maths
sous_domaine: fourier
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-fourier
tags: [résolution fréquentielle, durée d'observation]
reponse: 102400
unite: ''
tolerance: 1%
---

## Enonce

Un analyseur échantillonne à $f_s = 51{,}2\,\mathrm{kHz}$. On veut une résolution de $0{,}5\,\mathrm{Hz}$ par FFT directe, sans zéro-padding.

## Question

Combien de points faut-il par bloc ?

## Formule

$$\Delta f = \frac{f_s}{N} = \frac{1}{T}$$

## Explication

$N = f_s/\Delta f = 51\,200/0{,}5 = 102\,400$ points. Le bloc dure $T = 2\,\mathrm{s}$.

La résolution ne dépend que de la durée. Échantillonner plus vite à $N$ fixé la dégrade.

## En pratique

Pour séparer des raies proches, sous-échantillonne d'abord (décimation) si la bande utile est basse. $N$ diminue à durée égale.

## Reference

Oppenheim, Schafer, *Discrete-Time Signal Processing*, 3e éd.

## Verification

```python
reponse = 51200/0.5
```
