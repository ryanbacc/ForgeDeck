---
schema_version: 0
id: mat-edo-002
type: numerique
domaine: maths
sous_domaine: edo
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-edo-analyse
tags: [premier ordre, constante de temps, décroissance exponentielle]
reponse: 2.303
unite: '\mathrm{s}'
tolerance: 1%
---

## Enonce

Une grandeur suit $\dot x + x/\tau = 0$, avec $\tau = 0{,}5\,\mathrm{s}$ et $x(0) = x_0$.

## Question

Au bout de combien de temps $x$ vaut-il 1 % de $x_0$ ?

## Formule

$$x(t) = x_0\, e^{-t/\tau}$$

$$t = \tau \ln 100$$

## Explication

$e^{-t/\tau} = 0{,}01$ donne $t = \tau\ln 100 = 0{,}5 \times 4{,}605 = 2{,}30\,\mathrm{s}$.

Repère : 5 % au bout de $3\tau$, 1 % au bout de $4{,}6\tau$.

## En pratique

Un capteur ou un filtre du premier ordre met environ $5\tau$ à se stabiliser. Attends ce délai avant de lire une valeur.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
import numpy as np
reponse = 0.5*np.log(100)
```
