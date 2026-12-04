---
schema_version: 0
id: hyd-sonar-003
type: code
mode: bug
langage: python
domaine: hydroacoustique
sous_domaine: sonar
notions: [2]
niveau: 1
statut: brouillon
cours: cours-sonar
tags: [sonar actif, aller-retour, excès de signal]
ligne_bug: 5
---

## Enonce

On calcule l'excès de signal d'un sonar actif limité par le bruit, à 5 km, en divergence sphérique. Le code trouve 86 dB. La bonne valeur est voisine de 12 dB.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
SL, TS, NL, DI, DT = 210, 10, 70, 20, 10
r = 5000.0
TL = 20 * np.log10(r)
EE = SL - TL + TS - (NL - DI) - DT
print(round(EE))
```

## Formule

$$SE = SL - 2TL + TS$$

$$\quad - (NL - DI) - DT$$

## Explication

En actif, le son fait l'aller et le retour : $TL$ compte deux fois. La ligne 5 l'oublie.

Corrigé : $210 - 2 \times 74 + 10 - 50 - 10 = 12\,\mathrm{dB}$.

## En pratique

Ce facteur 2 explique pourquoi la portée d'un actif croît bien moins vite que celle d'un passif quand on gagne des décibels.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.
