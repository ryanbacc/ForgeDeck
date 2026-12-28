---
schema_version: 0
id: aco-db-004
type: qcm
domaine: acoustique
sous_domaine: decibels
notions: [3]
niveau: 2
statut: brouillon
cours: cours-decibels
tags: [bande d'octave, tiers d'octave, bruit blanc]
schema: [signal, spectre-blanc, bruit blanc]
graphe: {y: 60 + 10*log10(B), x: [B, 1, 10, largeur de bande (× 1/3 oct.)], axe: niveau (dB), en: 1}
choix:
  - texte: 60 dB
    pourquoi: L'octave contient plus d'énergie que le seul tiers central.
  - texte: 63 dB
    pourquoi: Ce serait le cas pour une bande deux fois plus large. L'octave est environ trois fois plus large que le tiers.
  - texte: Environ 65 dB
    correct: true
  - texte: 69 dB
    pourquoi: Le niveau croît en 10 log de la largeur de bande, pas en 20 log.
---

## Enonce

Un bruit blanc donne $60\,\mathrm{dB}$ dans la bande de tiers d'octave centrée sur $1\,\mathrm{kHz}$.

## Question

Quel niveau donne-t-il dans la bande d'octave centrée sur $1\,\mathrm{kHz}$ ?

## Formule

$$L_2 = L_1 + 10\log_{10}\frac{\Delta f_2}{\Delta f_1}$$

## Explication

Bruit blanc : la densité spectrale est constante, l'énergie est proportionnelle à la largeur de bande. Octave à 1 kHz : $707\,\mathrm{Hz}$. Tiers d'octave : $232\,\mathrm{Hz}$. Rapport 3,05, soit $+4{,}8\,\mathrm{dB}$.

Pour un bruit rose (énergie constante par bande relative), les trois tiers ont le même niveau et l'octave vaut exactement $+4{,}8\,\mathrm{dB}$ aussi.

## En pratique

Avant de comparer deux spectres, vérifier qu'ils ont la même largeur de bande ou ramener les deux en niveau spectral (dB/Hz).

## Reference

IEC 61260-1, filtres de bande d'octave et de fractions d'octave.

## Verification

```python
import numpy as np
b13 = 1000*(2**(1/6) - 2**(-1/6))
b1 = 1000*(2**0.5 - 2**-0.5)
dL = 10*np.log10(b1/b13)
assert 4.7 < dL < 4.9
correct = 2
```
