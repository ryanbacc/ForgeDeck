---
schema_version: 0
id: vib-sdof-003
type: numerique
domaine: vibrations
sous_domaine: sdof
notions: [1, 2]
niveau: 2
statut: brouillon
masque: true
cours: cours-sdof
tags: [bande passante, temps de décroissance, facteur de qualité]
reponse: 0.4398
unite: '\mathrm{s}'
tolerance: 3%
---

## Enonce

Sur une FRF, un mode isolé est à $f_0 = 250\,\mathrm{Hz}$. Sa bande à −3 dB mesure $\Delta f = 5\,\mathrm{Hz}$.

## Question

Après un choc, combien de temps faut-il pour que l'amplitude de ce mode baisse de 60 dB ?

## Formule

$$\Delta f \approx 2\zeta f_0 \quad\Rightarrow\quad \zeta\omega_0 = \pi\,\Delta f$$

$$T_{60} = \frac{\ln 1000}{\zeta\omega_0} = \frac{6{,}91}{\pi\,\Delta f} \approx \frac{2{,}2}{\Delta f}$$

## Explication

$\zeta = 5/(2 \times 250) = 0{,}01$. L'enveloppe décroît en $e^{-\zeta\omega_0 t}$, avec $\zeta\omega_0 = 15{,}7\,\mathrm{s^{-1}}$. Pour 60 dB, le rapport d'amplitudes vaut 1000 : $t = 6{,}91/15{,}7 = 0{,}44\,\mathrm{s}$.

Le résultat ne dépend que de $\Delta f$, pas de $f_0$.

## En pratique

C'est le lien entre le temps de réverbération d'une salle et la largeur de ses modes : $T_{60} \approx 2{,}2/\Delta f$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 1.

## Verification

```python
import numpy as np
f0, df = 250, 5
zeta = df/(2*f0)
reponse = np.log(1000)/(zeta*2*np.pi*f0)
assert abs(reponse - 2.2/df) / reponse < 0.01
```
