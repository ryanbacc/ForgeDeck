---
schema_version: 0
id: aco-db-006
type: code
mode: sortie
langage: python
domaine: acoustique
sous_domaine: decibels
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-decibels
tags: [valeur efficace, valeur crête, niveau de pression, numpy]
sortie: '94.0 91.0'
---

## Enonce

Un signal sinusoïdal de $1\,\mathrm{kHz}$ a une amplitude crête de $1\,\mathrm{Pa}$. On calcule son niveau de deux façons.

## Question

Qu'affiche ce code ?

## Code

```python
import numpy as np
fs = 48000
t = np.arange(fs) / fs
p = np.sin(2 * np.pi * 1000 * t)
pref = 20e-6
a = 20 * np.log10(p.max() / pref)
prms = np.sqrt(np.mean(p**2))
b = 20 * np.log10(prms / pref)
print(round(a, 1), round(b, 1))
```

## Formule

$$L_p = 20\log_{10}\frac{p_\mathrm{eff}}{p_\mathrm{ref}}$$

## Explication

`a` utilise la valeur crête : $20\log_{10}(1/2\times10^{-5}) = 94{,}0\,\mathrm{dB}$. `b` utilise la valeur efficace $1/\sqrt2 = 0{,}707\,\mathrm{Pa}$ : $91{,}0\,\mathrm{dB}$. L'écart vaut $20\log_{10}\sqrt2 = 3{,}0\,\mathrm{dB}$ pour un sinus. Le niveau de pression se définit avec la valeur efficace : `b` est juste.

## En pratique

Un calibreur à 94 dB produit $1\,\mathrm{Pa}$ **efficace**, soit $1{,}41\,\mathrm{Pa}$ crête. Confondre les deux décale toute une chaîne de mesure de 3 dB.

## Reference

IEC 61672-1, *Électroacoustique — Sonomètres*.

## Verification

```python
import numpy as np
fs = 48000
t = np.arange(fs) / fs
p = np.sin(2 * np.pi * 1000 * t)
a = 20 * np.log10(p.max() / 20e-6)
b = 20 * np.log10(np.sqrt(np.mean(p**2)) / 20e-6)
assert f"{round(a, 1)} {round(b, 1)}" == "94.0 91.0"
```
