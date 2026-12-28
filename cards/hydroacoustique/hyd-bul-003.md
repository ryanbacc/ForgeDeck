---
schema_version: 0
id: hyd-bul-003
type: numerique
domaine: hydroacoustique
sous_domaine: bulles
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-bulles
tags: [rideau de bulles, sillage, équation de Wood, masquage, transmission]
reponse: 9.93
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Un rideau de bulles épais entoure une coque. Fraction volumique d'air : $1\,\%$. Pression statique : $1{,}5\times10^5\,\mathrm{Pa}$. Gaz adiabatique, $\gamma = 1{,}4$. Eau : $\rho = 1000\,\mathrm{kg/m^3}$, $c = 1500\,\mathrm{m/s}$. Les bulles ont $1\,\mathrm{mm}$ de rayon ; on regarde $500\,\mathrm{Hz}$, bien sous leur résonance (environ $4\,\mathrm{kHz}$).

Modèle simple : on multiplie les intensités transmises par les deux faces du rideau. On néglige les réflexions multiples et l'absorption.

## Question

Quelle perte en transmission le rideau apporte-t-il, en dB ?

## Formule

$$\frac{1}{\rho_m c_m^2} = \frac{1-\beta}{\rho_e c_e^2} + \frac{\beta}{\gamma P_0}$$

$$\tau = \frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$$

## Explication

L'équation de Wood donne $c_m \approx 145\,\mathrm{m/s}$ : l'air rend le mélange très compressible, sans l'alléger. L'impédance tombe à $Z_m = 1{,}44\times10^5\,\mathrm{Pa{\cdot}s/m}$, dix fois moins que l'eau. Chaque face transmet $\tau = 0{,}319$ de l'intensité, soit $-5{,}0\,\mathrm{dB}$. Les deux faces donnent $9{,}9\,\mathrm{dB}$. Près de la fréquence de Minnaert, la diffusion et l'amortissement des bulles ajoutent une forte atténuation.

## En pratique

Les rideaux de bulles masquent le bruit rayonné par une coque ou un chantier sous-marin. Le sillage d'un navire agit de même : il atténue le bruit d'hélice vers l'arrière et masque les cibles situées derrière lui.

## Reference

Leighton, *The Acoustic Bubble*, Academic Press.

## Verification

```python
import math
rw, cw, beta = 1000.0, 1500.0, 0.01
P0, gam = 1.5e5, 1.4
inv = (1 - beta) / (rw * cw**2) + beta / (gam * P0)
rm = (1 - beta) * rw + beta * 1.8
cm = math.sqrt(1 / (inv * rm))
Z1, Z2 = rw * cw, rm * cm
tau = 4 * Z1 * Z2 / (Z1 + Z2)**2
reponse = -10 * math.log10(tau**2)
```
