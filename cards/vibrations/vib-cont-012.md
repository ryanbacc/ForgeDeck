---
schema_version: 0
id: vib-cont-012
type: ordre-grandeur
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-continus
tags: [plaque appuyée, premier mode, fréquence propre]
reponse: 18.80
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Un panneau en aluminium mesure $1\,\mathrm{m} \times 0{,}8\,\mathrm{m}$, épaisseur $3\,\mathrm{mm}$. Ses quatre bords sont simplement appuyés. $E = 70\,\mathrm{GPa}$, $\rho = 2700\,\mathrm{kg/m^3}$, $\nu = 0{,}33$.

## Question

Quel est l'ordre de grandeur de sa première fréquence propre de flexion ?

## Formule

$$f_{11} = \frac{\pi}{2}\sqrt{\frac{D}{\rho h}}\left(\frac{1}{a^2}+\frac{1}{b^2}\right)$$

## Explication

$D = E h^3/(12(1-\nu^2)) \approx 177\,\mathrm{N{\cdot}m}$. La masse surfacique vaut $8{,}1\,\mathrm{kg/m^2}$, donc $\sqrt{D/\rho h} \approx 4{,}68\,\mathrm{m^2/s}$.

Avec $1/a^2 + 1/b^2 = 2{,}56\,\mathrm{m^{-2}}$, on trouve $f_{11} \approx 19\,\mathrm{Hz}$.

Un panneau mince de la taille d'une porte a donc son premier mode vers $20\,\mathrm{Hz}$. Il a des centaines de modes sous quelques kilohertz.

## En pratique

Les capots et les panneaux de carrosserie minces ont des premiers modes bas. On les raidit par des nervures ou par un emboutissage pour pousser ces modes hors des excitations du moteur.

## Reference

A. W. Leissa, *Vibration of Plates*, NASA SP-160.

## Verification

```python
import numpy as np
E, rho, nu, h = 70e9, 2700, 0.33, 3e-3
D = E*h**3/(12*(1 - nu**2))
reponse = np.pi/2*np.sqrt(D/(rho*h))*(1/1**2 + 1/0.8**2)
```
