---
schema_version: 0
id: hyd-bruit-002
type: numerique
domaine: hydroacoustique
sous_domaine: bruit
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-bruit-ambiant
tags: [niveau spectral, tiers d'octave, conversion de bande]
reponse: 83.65
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Le bruit ambiant a un niveau spectral de $60\,\mathrm{dB}$ re 1 µPa²/Hz autour de $1\,\mathrm{kHz}$. On le suppose plat dans la bande.

## Question

Quel est le niveau dans le tiers d'octave centré sur $1\,\mathrm{kHz}$ ?

## Formule

$$B = f_c\,(2^{1/6} - 2^{-1/6})$$

$$L_B = N_s + 10\log_{10} B$$

## Explication

La largeur du tiers d'octave vaut $B \approx 0{,}2316 \times 1000 = 231{,}6\,\mathrm{Hz}$. On ajoute $10\log_{10} 231{,}6 = 23{,}6\,\mathrm{dB}$. Le niveau en bande vaut donc $83{,}6\,\mathrm{dB}$ re 1 µPa. Cette conversion n'est juste que si le spectre est plat dans la bande.

## En pratique

Toujours vérifier si une valeur est spectrale (re 1 µPa²/Hz) ou en bande. L'écart dépasse souvent 20 dB.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
import math
B = 1000*(2**(1/6) - 2**(-1/6))
reponse = 60 + 10*math.log10(B)
```
