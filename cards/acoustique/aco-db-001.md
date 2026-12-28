---
schema_version: 0
id: aco-db-001
type: numerique
domaine: acoustique
sous_domaine: decibels
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-decibels
tags: [addition de niveaux, sources incohérentes]
reponse: 92.9
unite: '\mathrm{dB}'
tolerance: 1%
parametres:
  L1: [85, 80, 90, 78, 82, 88]
  L2: [88, 86, 90, 84, 85, 91]
  L3: [90, 87, 93, 89, 85, 92]
---

## Enonce

Dans un atelier, trois machines indépendantes produisent chacune, seules, $[[L1]]$, $[[L2]]$ et $[[L3]]\,\mathrm{dB}$ au poste de travail.

## Question

Quel est le niveau total quand elles tournent ensemble ?

## Formule

$$L = 10\log_{10}\left(\sum_i 10^{L_i/10}\right)$$

## Explication

Les sources sont incohérentes : les énergies s'additionnent. $10^{[[e1]]} + 10^{[[e2]]} + 10^{[[e3]]} = [[S]]$. Donc $L = [[L]]\,\mathrm{dB}$.

Méthode rapide : $[[L2]] \oplus [[L3]] = [[L23]]$, puis $[[L23]] \oplus [[L1]] = [[L]]$.

## En pratique

Arrêter la machine à [[L1]] dB ne gagne que [[g]] dB. Il faut traiter d'abord la source la plus forte.

## Reference

Bies, Hansen, *Engineering Noise Control*, 5e éd., chap. 1.

## Verification

```python
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
S = sum(10**(L/10) for L in (L1, L2, L3))
reponse = 10*np.log10(S)
L23 = 10*np.log10(10**(L2/10) + 10**(L3/10))
affiche = {"e1": L1/10, "e2": L2/10, "e3": L3/10, "S": g3(S), "L": round(reponse, 1),
           "L23": round(L23, 1), "g": round(reponse - L23, 1)}
```
