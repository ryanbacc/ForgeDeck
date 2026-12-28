---
schema_version: 0
id: aco-db-007
type: numerique
domaine: acoustique
sous_domaine: decibels
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-decibels
tags: [niveau spectral, tiers d'octave, bruit blanc, largeur de bande]
reponse: 63.65
unite: '\mathrm{dB}'
tolerance: 0.5%
parametres:
  Ls: [40, 35, 50, 30, 45, 25]
  fc: [1000, 500, 2000, 4000, 250, 8000]
---

## Enonce

Un bruit blanc a un niveau spectral de $[[Ls]]\,\mathrm{dB}$ re $(20\,\mu\mathrm{Pa})^2/\mathrm{Hz}$. On le filtre dans la bande de tiers d'octave centrée sur $[[fc]]\,\mathrm{Hz}$. Bornes de la bande : $f_c\,2^{\pm 1/6}$.

## Question

Quel est le niveau dans cette bande, en dB re $20\,\mu\mathrm{Pa}$ ?

## Formule

$$L_\mathrm{bande} = L_s + 10\log_{10}\Delta f$$

$$\Delta f = f_c\,(2^{1/6} - 2^{-1/6})$$

## Explication

La largeur de bande vaut $[[fc]] \times 0{,}2316 = [[df]]\,\mathrm{Hz}$. Un bruit blanc a la même densité à toutes les fréquences : l'énergie de bande est proportionnelle à $\Delta f$. On ajoute $10\log_{10} [[df]] = [[g]]\,\mathrm{dB}$. Le niveau de bande vaut $[[L]]\,\mathrm{dB}$. Un tiers d'octave a une largeur d'environ 23 % de sa fréquence centrale.

## En pratique

Pour comparer un spectre en bandes à un critère en dB/Hz, on retire $10\log_{10}\Delta f$ bande par bande. En hydroacoustique, les niveaux de bruit propre se donnent souvent ramenés à $1\,\mathrm{Hz}$.

## Reference

IEC 61260-1, *Filtres de bande d'octave et de fractions d'octave*.

## Verification

```python
import math
df = fc * (2**(1/6) - 2**(-1/6))
reponse = Ls + 10 * math.log10(df)
affiche = {"df": round(df, 1), "g": round(10*math.log10(df), 1), "L": round(reponse, 1)}
```
