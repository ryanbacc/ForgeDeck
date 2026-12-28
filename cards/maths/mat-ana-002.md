---
schema_version: 0
id: mat-ana-002
type: ordre-grandeur
domaine: maths
sous_domaine: analyse
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-edo-analyse
tags: [analyse dimensionnelle, bulle, Minnaert]
reponse: 3280
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Une bulle d'air de rayon $R = 1\,\mathrm{mm}$ oscille dans l'eau ($\rho = 1000\,\mathrm{kg/m^3}$), sous $p_0 = 1\,\mathrm{atm}$. Le gaz se comprime de façon adiabatique ($\gamma = 1{,}4$). On cherche sa fréquence propre par analyse dimensionnelle, puis par la formule de Minnaert.

## Question

Ordre de grandeur de la fréquence de résonance ?

## Formule

$$f \sim \frac{1}{R}\sqrt{\frac{p_0}{\rho}}$$

$$f_M = \frac{1}{2\pi R}\sqrt{\frac{3\gamma p_0}{\rho}}$$

## Explication

Seule combinaison de $R$, $p_0$, $\rho$ ayant la dimension d'une fréquence : $\sqrt{p_0/\rho}/R \approx 10\,\mathrm{m/s}/1\,\mathrm{mm} = 10^4\,\mathrm{s^{-1}}$.

Minnaert précise la constante : $f_M = 3{,}3\,\mathrm{kHz}$. Le raisonnement dimensionnel donnait l'ordre de grandeur à un facteur 3 près.

## En pratique

C'est pourquoi un ruisseau « glougloute » dans les kHz. Les bulles de cavitation rayonnent aussi à leur fréquence de Minnaert.

## Reference

Leighton, *The Acoustic Bubble*.

## Verification

```python
import numpy as np
reponse = np.sqrt(3*1.4*101325/1000)/(2*np.pi*1e-3)
```
