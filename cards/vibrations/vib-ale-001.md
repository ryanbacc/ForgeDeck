---
schema_version: 0
id: vib-ale-001
type: numerique
domaine: vibrations
sous_domaine: aleatoire
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-aleatoire
tags: [DSP, valeur efficace, spécification d'essai]
reponse: 2.79
unite: '\mathrm{g}'
tolerance: 2%
---

## Enonce

Une spécification d'essai aléatoire donne une DSP d'accélération en deux paliers : $0{,}01\,\mathrm{g^2/Hz}$ de 20 à 500 Hz, puis $0{,}002\,\mathrm{g^2/Hz}$ de 500 à 2000 Hz.

## Question

Quelle est la valeur efficace de l'accélération ?

## Formule

$$a_\mathrm{eff} = \sqrt{\sum S_i\, \Delta f_i}$$

## Explication

Premier palier : $0{,}01 \times 480 = 4{,}8\,\mathrm{g^2}$. Second : $0{,}002 \times 1500 = 3{,}0\,\mathrm{g^2}$.

$a_\mathrm{eff} = \sqrt{7{,}8} = 2{,}79\,\mathrm{g}$.

On additionne les carrés (les énergies), jamais les valeurs efficaces des paliers.

## En pratique

Le palier haut fréquence, bien plus bas, pèse presque autant que l'autre : il est trois fois plus large.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 3.

## Verification

```python
import numpy as np
reponse = np.sqrt(0.01*480 + 0.002*1500)
```
