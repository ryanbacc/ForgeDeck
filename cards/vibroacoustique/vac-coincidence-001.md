---
schema_version: 0
id: vac-coincidence-001
type: ordre-grandeur
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [1]
niveau: 2
statut: brouillon
tags: [fréquence critique, ondes de flexion, coïncidence]
reponse: 1193
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Une plaque d'acier de $10\,\mathrm{mm}$ rayonne dans l'air ($c_0 = 343\,\mathrm{m/s}$). Acier : $E = 210\,\mathrm{GPa}$, $\rho = 7800\,\mathrm{kg/m^3}$, $\nu = 0{,}3$.

## Question

Donne l'ordre de grandeur de sa fréquence critique (coïncidence).

## Formule

$$f_c = \frac{c_0^2}{2\pi}\sqrt{\frac{\rho h}{D}} = \frac{\sqrt{12}\,c_0^2}{2\pi\,c_L\,h}$$

$$f_c \approx \frac{c_0^2}{1{,}8\,c_L h}$$

$$c_L = \sqrt{\frac{E}{\rho(1-\nu^2)}}$$

## Explication

La vitesse des ondes de flexion croît comme $\sqrt{\omega}$. À $f_c$, elle égale $c_0$ et la plaque rayonne efficacement. Ici $c_L \approx 5440\,\mathrm{m/s}$, donc $f_c \approx 343^2/(1{,}81 \times 54{,}4)$, soit $f_c \approx 1{,}2\,\mathrm{kHz}$.

Retenir : $f_c\,h \approx 12\,\mathrm{Hz{\cdot}m}$ pour l'acier ou l'aluminium dans l'air.

## En pratique

Doubler l'épaisseur divise $f_c$ par 2. Une tôle épaisse rayonne bien dès les basses fréquences.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd., chap. 1 et 3.

## Verification

```python
import numpy as np
E, rho, nu, h, c0 = 210e9, 7800, 0.3, 0.01, 343
cL = np.sqrt(E/(rho*(1-nu**2)))
reponse = np.sqrt(12)*c0**2/(2*np.pi*cL*h)
```
