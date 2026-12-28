---
schema_version: 0
id: vib-fond-003
type: numerique
domaine: vibrations
sous_domaine: fondements
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-dynamique
tags: [Duhamel, impulsion rectangulaire, spectre de choc]
reponse: 4.794
unite: '\mathrm{mm}'
tolerance: 2%
---

## Enonce

Un oscillateur non amorti a une masse $m = 10\,\mathrm{kg}$ et une raideur $k = 10^5\,\mathrm{N/m}$. Il est au repos. On applique une force constante $F_0 = 500\,\mathrm{N}$ pendant $t_d = 10\,\mathrm{ms}$, puis on la coupe.

## Question

Quel est le déplacement maximal, en mm ?

## Formule

$$x(t) = \int_0^t \frac{\sin\omega_0(t-\tau)}{m\omega_0}F(\tau)\,\mathrm{d}\tau$$

$$x_\mathrm{max} = \frac{2F_0}{k}\sin\frac{\pi t_d}{T}$$

## Explication

Ici $f_0 = 15{,}9\,\mathrm{Hz}$ et $T = 62{,}8\,\mathrm{ms}$. Donc $t_d/T = 0{,}159$, inférieur à $1/2$.

Pendant la force, la masse n'a pas le temps d'atteindre son maximum. Le maximum arrive en vibration libre. Duhamel donne une amplitude résiduelle $(2F_0/k)\sin(\pi t_d/T)$.

Avec $F_0/k = 5\,\mathrm{mm}$ et $\sin(0{,}5) = 0{,}479$, on trouve $x_\mathrm{max} = 4{,}79\,\mathrm{mm}$.

Pour $t_d \ge T/2$, le maximum vaut $2F_0/k$ : c'est le facteur 2 de l'échelon.

## En pratique

Une impulsion courte devant $T$ n'agit que par son impulsion $F_0 t_d$. Ici $x \approx F_0 t_d/(m\omega_0) = 5{,}0\,\mathrm{mm}$, proche du résultat exact.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd.

## Verification

```python
import math
m, k, F0, td = 10.0, 1e5, 500.0, 0.010
w0 = math.sqrt(k / m)
T = 2 * math.pi / w0
reponse = 2 * F0 / k * math.sin(math.pi * td / T) * 1e3
```
