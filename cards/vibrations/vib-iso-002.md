---
schema_version: 0
id: vib-iso-002
type: numerique
domaine: vibrations
sous_domaine: isolation
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-isolation
tags: [plot élastomère, raideur dynamique, flèche statique]
reponse: 8.34
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Une machine écrase ses plots élastomères de $5\,\mathrm{mm}$ sous son poids. Le fabricant indique un rapport raideur dynamique / raideur statique de 1,4.

## Question

Quelle est la fréquence propre verticale réelle de la suspension ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{k_d}{k_s}\,\frac{g}{\delta}}$$

## Explication

Par la flèche seule : $f = \sqrt{9{,}81/0{,}005}/(2\pi) = 7{,}05\,\mathrm{Hz}$.

Avec la raideur dynamique : $f_0 = 7{,}05 \times \sqrt{1{,}4} = 8{,}34\,\mathrm{Hz}$.

L'isolation réelle commence donc plus haut que prévu, vers $\sqrt2 \times 8{,}34 \approx 11{,}8\,\mathrm{Hz}$.

## En pratique

Le rapport dynamique/statique croît avec la dureté du caoutchouc et la fréquence. Il baisse quand la température monte.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd.

## Verification

```python
import numpy as np
reponse = np.sqrt(1.4*9.81/0.005)/(2*np.pi)
```
