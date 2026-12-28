---
schema_version: 0
id: mat-four-005
type: code
mode: bug
langage: python
domaine: maths
sous_domaine: fourier
notions: [4]
niveau: 1
statut: brouillon
symboles: {k: entier, 'N': nombre, f_s: echantillonnage}
cours: cours-fourier
tags: [axe des fréquences, rfftfreq, numpy]
ligne_bug: 6
---

## Enonce

On cherche la fréquence d'un sinus de 50 Hz. Le code affiche $5\cdot10^{-5}$ au lieu de 50.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
fs, N = 1000, 1000
t = np.arange(N) / fs
x = np.sin(2 * np.pi * 50 * t)
X = np.abs(np.fft.rfft(x))
f = np.fft.rfftfreq(N, fs)
print(f[np.argmax(X)])
```

## Formule

$$f_k = \frac{k}{N\,\Delta t}$$

## Explication

`rfftfreq` attend le **pas de temps** $\Delta t = 1/f_s$, pas $f_s$. Il faut `np.fft.rfftfreq(N, 1/fs)`.

Avec `fs` à la place, l'axe est divisé par $f_s^2 = 10^6$ : 50 Hz devient $5\cdot10^{-5}$.

## En pratique

Écris l'argument nommé : `rfftfreq(N, d=1/fs)`. L'erreur saute alors aux yeux.

## Reference

Documentation NumPy, module `numpy.fft`.
