---
schema_version: 0
id: vac-cl-001
type: ordre-grandeur
domaine: vibroacoustique
sous_domaine: couche-limite
notions: [1, 2]
niveau: 2
statut: brouillon
cours: cours-couche-limite
tags: [Corcos, longueur de corrélation, vitesse de convection]
reponse: 20.26
unite: '\mathrm{mm}'
facteur: 2
---

## Enonce

Une coque avance dans l'eau à $U_\infty = 10\,\mathrm{m/s}$. La couche limite est turbulente. On prend $U_c = 0{,}7\,U_\infty$ et les coefficients de Corcos $\alpha_x = 0{,}11$, $\alpha_y = 0{,}7$.

## Question

Quel est l'ordre de grandeur de la longueur de corrélation longitudinale à $500\,\mathrm{Hz}$, en millimètres ?

## Formule

$$L_x = \frac{U_c}{\alpha_x\,\omega}$$

## Explication

La vitesse de convection vaut $U_c = 7\,\mathrm{m/s}$. La pulsation vaut $\omega = 3142\,\mathrm{rad/s}$.

$L_x = 7/(0{,}11 \times 3142) \approx 0{,}020\,\mathrm{m}$, soit environ $20\,\mathrm{mm}$.

En transversal, $L_y = 7/(0{,}7 \times 3142) \approx 3{,}2\,\mathrm{mm}$. Les structures sont allongées dans le sens de l'écoulement, d'un facteur $\alpha_y/\alpha_x \approx 6$.

La longueur d'onde convective vaut $U_c/f = 14\,\mathrm{mm}$. $L_x$ couvre donc environ une longueur d'onde et demie : les tourbillons perdent leur cohérence après peu de cycles.

## En pratique

Ces longueurs fixent la taille utile d'un hydrophone. Un capteur plus grand que $L_y$ moyenne la pression et réduit le bruit d'écoulement mesuré.

## Reference

Corcos, « The structure of the turbulent pressure field in boundary-layer flows », *Journal of Fluid Mechanics*, 1964.

## Verification

```python
import math
Uc = 0.7 * 10
reponse = Uc / (0.11 * 2 * math.pi * 500) * 1e3
```
