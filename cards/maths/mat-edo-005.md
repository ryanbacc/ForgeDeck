---
schema_version: 0
id: mat-edo-005
type: numerique
domaine: maths
sous_domaine: edo
notions: [3]
niveau: 1
statut: brouillon
cours: cours-edo-analyse
tags: [premier ordre, régime sinusoïdal, déphasage, filtre passe-bas]
reponse: 72.34
unite: '{}^\circ'
tolerance: 1%
---

## Enonce

Un système du premier ordre obéit à $\tau\dot{y} + y = x(t)$, avec $\tau = 10\,\mathrm{ms}$. L'entrée vaut $x(t) = \cos(\omega t)$ à $f = 50\,\mathrm{Hz}$. On attend la fin du régime transitoire.

## Question

De combien de degrés la sortie est-elle en retard sur l'entrée ?

## Formule

$$H(j\omega) = \frac{1}{1 + j\omega\tau}$$

$$\varphi = \arctan(\omega\tau)$$

## Explication

En régime permanent, on cherche $y = \mathrm{Re}(Y e^{j\omega t})$. L'équation donne $Y = X/(1 + j\omega\tau)$.

Ici $\omega\tau = 2\pi \times 50 \times 0{,}01 = 3{,}14$. Le retard vaut $\arctan(3{,}14) = 72{,}3{}^\circ$. Le gain vaut $1/\sqrt{1 + 3{,}14^2} = 0{,}30$.

Le retard tend vers $90{}^\circ$ quand $\omega\tau \gg 1$. Il vaut $45{}^\circ$ à la fréquence de coupure $1/(2\pi\tau) = 15{,}9\,\mathrm{Hz}$.

## En pratique

Un capteur ou un filtre anti-repliement du premier ordre décale la phase bien avant de réduire l'amplitude. Corrige-le avant de calculer une fonction de transfert entre deux voies.

## Reference

Kreyszig, *Advanced Engineering Mathematics*.

## Verification

```python
import numpy as np
reponse = np.degrees(np.arctan(2*np.pi*50*0.01))
```
