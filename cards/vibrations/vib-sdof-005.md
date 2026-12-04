---
schema_version: 0
id: vib-sdof-005
type: ordre-grandeur
domaine: vibrations
sous_domaine: sdof
notions: [1]
niveau: 1
statut: brouillon
cours: cours-sdof
tags: [flèche statique, fréquence propre, suspension]
reponse: 7.05
unite: '\mathrm{Hz}'
facteur: 1.5
---

## Enonce

On pose une machine sur ses plots élastiques. Elle s'enfonce de $5\,\mathrm{mm}$ sous son propre poids. On ne connaît ni sa masse ni la raideur des plots.

## Question

Ordre de grandeur de la fréquence propre verticale de la machine suspendue ?

## Formule

$$k\,\delta_{st} = m g \;\Rightarrow\; f_0 = \frac{1}{2\pi}\sqrt{\frac{g}{\delta_{st}}}$$

$$f_0 \approx \frac{15{,}8}{\sqrt{\delta_{st}[\mathrm{mm}]}}\ \mathrm{Hz}$$

## Explication

La masse disparaît : seule la flèche statique compte. $f_0 = \sqrt{9{,}81/0{,}005}/2\pi = 7{,}0\,\mathrm{Hz}$.

Limite : la raideur dynamique d'un élastomère dépasse sa raideur statique (souvent de 1,2 à 2 fois). La fréquence réelle est donc un peu plus haute.

## En pratique

Pour isoler une machine qui tourne à 1500 tr/min (25 Hz), il faut $f_0 < 25/\sqrt2 \approx 18\,\mathrm{Hz}$, donc une flèche d'au moins $0{,}8\,\mathrm{mm}$. En pratique on vise 3 à 5 fois moins que la fréquence d'excitation.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd., chapitre sur l'isolation des vibrations.

## Verification

```python
import numpy as np
reponse = np.sqrt(9.81/0.005)/(2*np.pi)
assert abs(15.8/np.sqrt(5) - reponse) / reponse < 0.01
```
