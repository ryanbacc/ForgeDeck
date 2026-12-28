---
schema_version: 0
id: prog-sig-004
type: qcm
domaine: programmation
sous_domaine: traitement-signal
notions: [3]
niveau: 3
statut: brouillon
symboles: {k: entier, f_s: echantillonnage, z: complexe, a: filtre}
cours: cours-traitement-signal
tags: [stabilité, sos, filtre IIR]
choix:
  - texte: Les coefficients (b, a) placent un pôle hors du cercle unité
    correct: true
  - texte: Butterworth est instable au-delà de l'ordre 8
    pourquoi: "Le filtre théorique est stable à tout ordre. C'est l'arrondi des coefficients qui casse."
  - texte: filtfilt double l'ordre, ce qui rend le filtre instable
    pourquoi: "filtfilt applique deux fois un filtre. Si le filtre est stable, le résultat l'est aussi."
  - texte: Le signal d'entrée est trop long
    pourquoi: "La longueur du signal ne change pas la stabilité d'un filtre."
---

## Enonce

On conçoit `b, a = signal.butter(10, 5, fs=1000)` : passe-bas d'ordre 10 à $5\,\mathrm{Hz}$. La sortie de `lfilter` diverge vers l'infini.

## Question

Quelle est la cause ?

## Formule

$$\max_k |p_k| > 1 \Rightarrow \text{divergence}$$

## Explication

La coupure est très basse devant $f_s$. Les pôles sont tous près de $z = 1$. Le polynôme $a$ d'ordre 10 est alors très mal conditionné. En double précision, sa plus grande racine sort du cercle unité (module environ 1,03).

Avec `output='sos'`, chaque section d'ordre 2 garde ses pôles justes.

## En pratique

Utilise `sos` par défaut : `sos = signal.butter(10, 5, fs=1000, output='sos')`, puis `signal.sosfiltfilt(sos, x)`.

## Reference

Documentation SciPy, `scipy.signal.butter`.

## Verification

```python
import numpy as np
from scipy import signal
correct = 0
b, a = signal.butter(10, 5, fs=1000)
assert np.abs(np.roots(a)).max() > 1
```
