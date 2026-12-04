---
schema_version: 0
id: vib-fond-001
type: numerique
domaine: vibrations
sous_domaine: fondements
notions: [1]
niveau: 2
statut: brouillon
cours: cours-dynamique
tags: [Lagrange, roulement sans glissement, masse équivalente]
reponse: 5.033
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Un cylindre plein homogène, de masse $m = 2\,\mathrm{kg}$, roule sans glisser sur un plan horizontal. Son axe est relié à un mur par un ressort de raideur $k = 3000\,\mathrm{N/m}$. On note $x$ le déplacement de l'axe.

## Question

Quelle est la fréquence propre du système, en Hz ?

## Formule

$$T = \tfrac12 m\dot x^2 + \tfrac12 J\dot\theta^2 = \tfrac34 m\dot x^2$$

$$\tfrac32 m\,\ddot x + kx = 0$$

## Explication

Le roulement sans glissement impose $\dot\theta = \dot x / R$. Avec $J = mR^2/2$, l'énergie cinétique vaut $\tfrac34 m\dot x^2$. L'énergie potentielle vaut $\tfrac12 kx^2$.

Lagrange donne une masse équivalente $3m/2 = 3\,\mathrm{kg}$. Donc $\omega_0 = \sqrt{2k/(3m)} = 31{,}6\,\mathrm{rad/s}$ et $f_0 = 5{,}03\,\mathrm{Hz}$.

La force de contact ne travaille pas : elle n'apparaît pas dans l'équation. C'est l'intérêt de Lagrange par rapport à Newton.

## En pratique

Toute inertie liée par une cinématique (rotor, engrenage, bielle) s'ajoute à la masse équivalente, pondérée par le carré du rapport de vitesse.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.

## Verification

```python
import math
m, k = 2.0, 3000.0
w0 = math.sqrt(k / (1.5 * m))
reponse = w0 / (2 * math.pi)
```
