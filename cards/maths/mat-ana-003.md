---
schema_version: 0
id: mat-ana-003
type: numerique
domaine: maths
sous_domaine: analyse
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-edo-analyse
tags: [valeur moyenne, sinus redressé, intégrale]
reponse: 0.6366
unite: ''
tolerance: 1%
---

## Enonce

On considère le signal $|\sin t|$ (sinus redressé double alternance), d'amplitude 1.

## Question

Quelle est sa valeur moyenne ?

## Formule

$$\bar x = \frac{1}{\pi}\int_0^\pi \sin t\,\mathrm{d}t$$

## Explication

$\int_0^\pi \sin t\,\mathrm{d}t = 2$. Donc $\bar x = 2/\pi = 0{,}637$.

Sa valeur efficace reste $1/\sqrt2 = 0{,}707$ : redresser ne change pas le carré.

Le rapport efficace/moyenne vaut $\pi/(2\sqrt2) = 1{,}11$ : c'est le facteur de forme du sinus.

## En pratique

Un vieux voltmètre « à valeur moyenne » multiplie par 1,11 pour afficher une valeur efficace. Il se trompe sur tout signal non sinusoïdal.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
import numpy as np
reponse = 2/np.pi
```
