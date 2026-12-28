---
schema_version: 0
id: prog-ia-004
type: code
mode: bug
langage: python
domaine: programmation
sous_domaine: ia
notions: [4]
niveau: 1
statut: brouillon
symboles: {'N': nombre}
cours: cours-ia
tags: [code généré, test sur cas connu, spectre d'amplitude]
ligne_bug: 5
---

## Enonce

Un assistant IA a écrit ce code pour lire l'amplitude d'une raie. Tu le testes sur un sinus d'amplitude 3 à 50 Hz. Il affiche 1.5.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
fs, N = 1000, 1000
t = np.arange(N) / fs
x = 3 * np.sin(2 * np.pi * 50 * t)
A = np.abs(np.fft.rfft(x)) / N
print(round(A[50], 2))
```

## Formule

$$A_k = \frac{2\,|X_k|}{N}$$

## Explication

Pour un spectre unilatéral, il faut le facteur 2 : l'énergie des fréquences négatives est repliée sur les positives. Ligne 5 corrigée : `2 * np.abs(...) / N`.

Le code tournait sans erreur. Seul le test sur un cas connu a révélé le défaut.

## En pratique

Garde une petite série de tests de référence (sinus, bruit blanc, impulsion). Passe tout code généré dessus avant usage.

## Reference

Documentation NumPy, module `numpy.fft`.
