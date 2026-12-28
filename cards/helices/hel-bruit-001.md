---
schema_version: 0
id: hel-bruit-001
type: numerique
domaine: helices
sous_domaine: bruit
notions: [1]
niveau: 1
statut: brouillon
symboles: {Z: pales, 'n': rotation}
cours: cours-bruit-helice
tags: [fréquence de passage de pale, raies]
graphe: {y: Z*N/60, x: [N, 30, 300, rotation (tr/min)], p: [Z, 3, 9, 5, nombre de pales, entier], axe: fréquence de pale (Hz), en: 120}
reponse: 10
unite: '\mathrm{Hz}'
tolerance: 1%
---

## Enonce

Une hélice à 5 pales tourne à $120\,\mathrm{tr/min}$.

## Question

Quelle est la fréquence de passage de pale ?

## Formule

$$f_\mathrm{BPF} = Z\,n$$

## Explication

$n = 120/60 = 2\,\mathrm{tr/s}$. $f_\mathrm{BPF} = 5 \times 2 = 10\,\mathrm{Hz}$. Ses harmoniques tombent à 20, 30, 40 Hz.

La raie d'arbre est à 2 Hz.

## En pratique

Sur un spectre de bruit rayonné, des raies espacées de $Z n$ signent l'hélice. Le rapport avec les raies d'arbre donne le nombre de pales : c'est une information de classification.

## Reference

Ross, *Mechanics of Underwater Noise*.

## Verification

```python
reponse = 5*120/60
```
