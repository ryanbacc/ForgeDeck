---
schema_version: 0
id: hel-geo-003
type: numerique
domaine: helices
sous_domaine: geometrie
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-helice
tags: [rendement en eau libre, KQ]
reponse: 0.796
unite: ''
tolerance: 2%
---

## Enonce

Un essai en eau libre donne, pour $J = 0{,}75$ : $K_T = 0{,}20$ et $K_Q = 0{,}030$.

## Question

Quel est le rendement en eau libre ?

## Formule

$$\eta_0 = \frac{J}{2\pi}\,\frac{K_T}{K_Q}$$

## Explication

$\eta_0 = (0{,}75/2\pi) \times (0{,}20/0{,}030) = 0{,}119 \times 6{,}67 = 0{,}80$.

C'est le rapport entre la puissance utile $T V_a$ et la puissance absorbée $2\pi n Q$.

## En pratique

Une hélice de navire marchand atteint 0,55 à 0,75. Une valeur de 0,80 suppose une hélice peu chargée. Vérifie $K_Q$ avant de croire un rendement élevé.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
import numpy as np
reponse = 0.75/(2*np.pi)*0.20/0.030
```
