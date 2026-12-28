---
schema_version: 0
id: prog-fft-001
type: code
mode: sortie
langage: python
domaine: programmation
sous_domaine: traitement-signal
notions: [1]
niveau: 1
statut: brouillon
masque: true
tags: [FFT, normalisation, numpy]
sortie: '1000.0'
---

## Enonce

Un sinus d'amplitude 2 à 50 Hz est échantillonné sur exactement 50 périodes.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
fs, N = 1000, 1000
t = np.arange(N) / fs
x = 2 * np.sin(2 * np.pi * 50 * t)
X = np.fft.rfft(x)
print(round(abs(X[50]), 1))
```

## Formule

$$|X_k| = \frac{A N}{2}$$

$$A = \frac{2|X_k|}{N}$$

## Explication

`numpy` ne normalise pas la FFT directe. Un sinus d'amplitude $A$ tombant pile sur une raie donne $|X_k| = AN/2 = 2 \times 1000 / 2 = 1000$. La raie 50 correspond à $50\,\mathrm{Hz}$ car $\Delta f = f_s/N = 1\,\mathrm{Hz}$.

## En pratique

Pour un spectre d'amplitude, multiplie par $2/N$. Avec une fenêtre, divise aussi par son gain cohérent.

## Reference

Documentation NumPy, module `numpy.fft`.
