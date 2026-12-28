---
schema_version: 0
id: cours-traitement-signal
type: cours
titre: Traitement du signal
domaine: programmation
sous_domaine: traitement-signal
niveau: 1
statut: brouillon
symboles: {f_s: echantillonnage, 'N': nombre, L: segment, D: pas}
---

## Welch

1. On découpe le signal en segments de `nperseg` points, avec recouvrement.
2. On fenêtre chaque segment, on calcule sa FFT, on moyenne les spectres.
3. Résolution : $f_s/\mathtt{nperseg}$. Nombre de moyennes : $\lfloor (N - L)/D \rfloor + 1$, avec $D$ le pas.
4. Segments longs : meilleure résolution, moins de moyennes, plus de variance.
5. Hann avec 50 % de recouvrement : bon compromis par défaut.

## Filtres

1. `signal.butter(n, fc, fs=fs)` : sans `fs`, la fréquence doit être normalisée par Nyquist.
2. Forme `(b, a)` : instable numériquement pour les ordres élevés ou les coupures très basses.
3. Préférer `output='sos'` et `sosfiltfilt`.
4. `filtfilt` filtre aller et retour : phase nulle, ordre doublé. Il n'est pas causal.
