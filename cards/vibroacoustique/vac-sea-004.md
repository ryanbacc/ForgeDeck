---
schema_version: 0
id: vac-sea-004
type: ordre-grandeur
domaine: vibroacoustique
sous_domaine: sea
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-sea
tags: [densité modale, cavité, croissance en f²]
reponse: 3.89
unite: '\mathrm{modes/Hz}'
facteur: 2
---

## Enonce

Un local de $50\,\mathrm{m^3}$ est rempli d'air ($c = 343\,\mathrm{m/s}$).

## Question

Quelle est sa densité modale acoustique à $500\,\mathrm{Hz}$ ?

## Formule

$$n(f) = \frac{4\pi V f^2}{c^3}$$

## Explication

$n = 4\pi \times 50 \times 500^2/343^3 = 3{,}9\,\mathrm{modes/Hz}$.

Dans un tiers d'octave à 500 Hz (116 Hz de large), cela fait environ 450 modes.

La densité croît comme $f^2$ : à 50 Hz, elle est 100 fois plus faible.

## En pratique

C'est l'origine de la fréquence de Schroeder : en dessous, on voit les modes un par un ; au-dessus, le champ est diffus.

## Reference

Kuttruff, *Room Acoustics*, 6e éd.

## Verification

```python
import math
reponse = 4*math.pi*50*500**2/343**3
```
