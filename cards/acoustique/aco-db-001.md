---
schema_version: 0
id: aco-db-001
type: numerique
domaine: acoustique
sous_domaine: decibels
notions: [2]
niveau: 1
statut: brouillon
cours: cours-decibels
tags: [addition de niveaux, sources incohérentes]
reponse: 92.9
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Dans un atelier, trois machines indépendantes produisent chacune, seules, $85$, $88$ et $90\,\mathrm{dB}$ au poste de travail.

## Question

Quel est le niveau total quand elles tournent ensemble ?

## Formule

$$L = 10\log_{10}\left(\sum_i 10^{L_i/10}\right)$$

## Explication

Les sources sont incohérentes : les énergies s'additionnent. $10^{8{,}5} + 10^{8{,}8} + 10^{9} = 1{,}95\cdot10^{9}$. Donc $L = 92{,}9\,\mathrm{dB}$.

Méthode rapide : $88 \oplus 90 = 92{,}1$, puis $92{,}1 \oplus 85 = 92{,}9$.

## En pratique

Arrêter la machine à 85 dB ne gagne que 0,8 dB. Il faut traiter d'abord la source la plus forte.

## Reference

Bies, Hansen, *Engineering Noise Control*, 5e éd., chap. 1.

## Verification

```python
import numpy as np
reponse = 10*np.log10(sum(10**(L/10) for L in (85, 88, 90)))
```
