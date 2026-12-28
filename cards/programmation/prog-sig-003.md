---
schema_version: 0
id: prog-sig-003
type: code
mode: bug
langage: python
domaine: programmation
sous_domaine: traitement-signal
notions: [3]
niveau: 1
statut: brouillon
symboles: {f_c: coupure, f_s: echantillonnage}
cours: cours-traitement-signal
tags: [butter, fréquence normalisée, scipy]
ligne_bug: 5
---

## Enonce

On veut un passe-bas de Butterworth d'ordre 4 à $100\,\mathrm{Hz}$. Le code lève une erreur : « Digital filter critical frequencies must be 0 < Wn < 1 ».

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
from scipy import signal
fs = 1000
x = np.random.randn(fs)
b, a = signal.butter(4, 100)
y = signal.filtfilt(b, a, x)
```

## Formule

$$W_n = \frac{f_c}{f_s/2}$$

## Explication

Sans argument `fs`, `butter` attend une fréquence normalisée par Nyquist, entre 0 et 1. Ici, 100 est hors domaine.

Correction : `signal.butter(4, 100, fs=fs)`, ou `signal.butter(4, 0.2)`.

## En pratique

Passe toujours `fs=` : le code se lit mieux, et il reste juste si la fréquence d'échantillonnage change.

## Reference

Documentation SciPy, `scipy.signal.butter`.
