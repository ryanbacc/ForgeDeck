---
schema_version: 0
id: vib-fond-005
type: code
mode: bug
langage: python
domaine: vibrations
sous_domaine: fondements
notions: [3]
niveau: 1
statut: brouillon
symboles: {x: deplacement, k: entier, h: impulsionnelle, f: force, t: temps, f_s: echantillonnage}
cours: cours-dynamique
tags: [Duhamel, convolution discrète, pas de temps]
ligne_bug: 7
widget_verso: convolution
---

## Enonce

On calcule la réponse d'un système à un échelon unité par convolution discrète. La réponse impulsionnelle vaut $h(t) = e^{-5t}$. La valeur attendue à $t = 1\,\mathrm{s}$ est environ $0{,}199$. Le code affiche $199{,}149$.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
fs = 1000.0
dt = 1 / fs
t = np.arange(0, 1, dt)
h = np.exp(-5 * t)
f = np.ones_like(t)
x = np.convolve(f, h)[:t.size]
print(round(x[-1], 3))
```

## Formule

$$x(t_n) \approx \Delta t\sum_k h(t_n - t_k)\,f(t_k)$$

## Explication

`np.convolve` calcule une somme, pas une intégrale. Il manque le facteur $\Delta t$ de la ligne 7.

Corrigé : `x = dt * np.convolve(f, h)[:t.size]`. On obtient $0{,}199$, proche de la valeur exacte $(1 - e^{-5})/5 = 0{,}1987$.

Sans $\Delta t$, le résultat dépend de $f_s$ : doubler $f_s$ double la réponse.

## En pratique

Contrôle rapide : changer $f_s$ ne doit pas changer le résultat. Pour de longs signaux, `scipy.signal.fftconvolve` est plus rapide, avec le même facteur $\Delta t$.

## Reference

Oppenheim, Schafer, *Discrete-Time Signal Processing*, 3e éd.
