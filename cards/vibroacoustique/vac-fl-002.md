---
schema_version: 0
id: vac-fl-002
type: ordre-grandeur
domaine: vibroacoustique
sous_domaine: fluide-lourd
notions: [3]
niveau: 2
statut: brouillon
tags: [fréquence critique, eau, rayonnement]
reponse: 22300
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Une plaque d'acier de $10\,\mathrm{mm}$ a une fréquence critique d'environ $1{,}2\,\mathrm{kHz}$ dans l'air. On la place dans l'eau ($c = 1480\,\mathrm{m/s}$). On néglige l'effet de la masse ajoutée sur la vitesse des ondes de flexion.

## Question

Quel est l'ordre de grandeur de sa fréquence critique dans l'eau ?

## Formule

$$f_c = \frac{c^2}{2\pi}\sqrt{\frac{m''}{D}}$$

## Explication

$f_c$ varie comme $c^2$. Rapport : $(1480/343)^2 = 18{,}6$. Donc $f_c \approx 1{,}2 \times 18{,}6 \approx 22\,\mathrm{kHz}$.

Dans la bande sonar basse fréquence, une coque est donc presque toujours sous sa fréquence critique.

## En pratique

Dans l'eau, le rayonnement d'une coque vient surtout des discontinuités : raidisseurs, bords, points d'attache des machines.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.

## Verification

```python
import numpy as np
D = 210e9*0.01**3/(12*0.91)
reponse = 1480**2/(2*np.pi)*np.sqrt(78.5/D)
```
