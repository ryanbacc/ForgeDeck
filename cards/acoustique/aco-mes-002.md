---
schema_version: 0
id: aco-mes-002
type: numerique
domaine: acoustique
sous_domaine: mesure
notions: [1]
niveau: 1
statut: brouillon
cours: cours-mesure
tags: [sensibilité, microphone, tension]
reponse: 106.02
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Un microphone a une sensibilité de $50\,\mathrm{mV/Pa}$. Son préamplificateur a un gain unitaire. On lit une tension efficace de $0{,}2\,\mathrm{V}$.

## Question

Quel est le niveau de pression acoustique, en dB re 20 µPa ?

## Formule

$$L_p = 20\log_{10}\frac{V/S}{p_0}$$

## Explication

$p = 0{,}2/0{,}05 = 4\,\mathrm{Pa}$.

$L_p = 20\log_{10}(4/20\cdot10^{-6}) = 106{,}0\,\mathrm{dB}$.

Repère : $1\,\mathrm{Pa}$ donne $94\,\mathrm{dB}$. $4\,\mathrm{Pa}$ ajoute $20\log_{10}4 = 12\,\mathrm{dB}$.

## En pratique

Le calibreur à 94 dB permet de vérifier directement la sensibilité : il doit donner 50 mV sur ce micro.

## Reference

Brüel & Kjær, *Microphone Handbook*.

## Verification

```python
import math
reponse = 20*math.log10(0.2/0.05/20e-6)
```
