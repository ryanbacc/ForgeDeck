---
schema_version: 0
id: mat-ana-001
type: numerique
domaine: maths
sous_domaine: analyse
notions: [1, 4]
niveau: 1
statut: brouillon
masque: true
cours: cours-edo-analyse
tags: [développement limité, décibels, petite erreur]
reponse: 0.0864
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Une chaîne de mesure surestime l'amplitude de pression de 1 %.

## Question

Quelle erreur cela fait-il sur le niveau en dB ?

## Formule

$$20\log_{10}(1 + \varepsilon) \approx \frac{20}{\ln 10}\,\varepsilon$$

## Explication

$\ln(1 + \varepsilon) \approx \varepsilon$. Donc $20\log_{10}(1 + \varepsilon) \approx 8{,}69\,\varepsilon$.

Pour $\varepsilon = 0{,}01$ : $0{,}087\,\mathrm{dB}$.

Retiens : 1 % en amplitude, c'est environ 0,09 dB. 1 dB, c'est environ 12 % en amplitude.

## En pratique

Un calibreur de classe 1 garantit environ ±0,2 dB, soit ±2,3 % en pression.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
import numpy as np
reponse = 20*np.log10(1.01)
```
