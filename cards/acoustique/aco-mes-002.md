---
schema_version: 0
id: aco-mes-002
type: numerique
domaine: acoustique
sous_domaine: mesure
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-mesure
tags: [sensibilité, microphone, tension]
reponse: 106.02
unite: '\mathrm{dB}'
tolerance: 2%
parametres:
  S: [50, 12.5, 4, 50, 25, 10]
  V: [0.2, 0.1, 0.5, 0.02, 1, 0.3]
---

## Enonce

Un microphone a une sensibilité de $[[S]]\,\mathrm{mV/Pa}$. Son préamplificateur a un gain unitaire. On lit une tension efficace de $[[V]]\,\mathrm{V}$.

## Question

Quel est le niveau de pression acoustique, en dB re 20 µPa ?

## Formule

$$L_p = 20\log_{10}\frac{V/S}{p_0}$$

## Explication

$p = [[V]]/[[Sv]] = [[p]]\,\mathrm{Pa}$.

$L_p = 20\log_{10}([[p]]/20\cdot10^{-6}) = [[L]]\,\mathrm{dB}$.

Repère : $1\,\mathrm{Pa}$ donne $94\,\mathrm{dB}$. $[[p]]\,\mathrm{Pa}$ ajoute $20\log_{10}[[p]] = [[g]]\,\mathrm{dB}$.

## En pratique

Le calibreur à 94 dB permet de vérifier directement la sensibilité : il doit donner [[S]] mV sur ce micro.

## Reference

Brüel & Kjær, *Microphone Handbook*.

## Verification

```python
import math
g3 = lambda x: float(f"{x:.3g}")
Sv = S/1000
p = V/Sv
reponse = 20*math.log10(p/20e-6)
affiche = {"Sv": Sv, "p": g3(p), "L": round(reponse, 1), "g": round(20*math.log10(p), 1)}
```
