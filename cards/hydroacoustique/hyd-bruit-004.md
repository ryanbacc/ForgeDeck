---
schema_version: 0
id: hyd-bruit-004
type: numerique
domaine: hydroacoustique
sous_domaine: bruit
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-bruit-ambiant
tags: [signature, raies, moteur diesel, fréquence d'allumage]
reponse: 75
unite: '\mathrm{Hz}'
tolerance: 1%
---

## Enonce

Un groupe électrogène diesel à 4 temps, 6 cylindres, tourne à $1500\,\mathrm{tr/min}$. On cherche ses raies dans le spectre rayonné.

## Question

Quelle est la fréquence d'allumage du moteur ?

## Formule

$$f_a = \frac{N_\mathrm{cyl}}{2}\,\frac{n}{60}$$

## Explication

La fréquence de rotation vaut $1500/60 = 25\,\mathrm{Hz}$. En 4 temps, chaque cylindre s'allume un tour sur deux. Avec 6 cylindres : $6/2 \times 25 = 75\,\mathrm{Hz}$. La signature contient aussi la raie à 25 Hz (balourd) et les harmoniques de 75 Hz.

## En pratique

Ces raies sont stables et typées : elles aident à classer une cible. Les suspensions élastiques des machines servent à les réduire.

## Reference

Ross, *Mechanics of Underwater Noise*, Pergamon.

## Verification

```python
reponse = 6/2*1500/60
```
