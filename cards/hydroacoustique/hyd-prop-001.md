---
schema_version: 0
id: hyd-prop-001
type: numerique
domaine: hydroacoustique
sous_domaine: propagation
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-propagation
tags: [célérité, Mackenzie]
reponse: 1491.4
unite: '\mathrm{m/s}'
tolerance: 0.2%
---

## Enonce

On utilise la formule de Mackenzie (1981). Conditions : $T = 10\,{}^\circ\mathrm{C}$, salinité $S = 35\,\mathrm{psu}$, profondeur $z = 100\,\mathrm{m}$.

## Question

Quelle est la célérité du son ?

## Formule

$$c \approx 1449 + 4{,}59T - 0{,}053T^2$$

$$\quad + 0{,}00024T^3 + 0{,}0163z$$

## Explication

Avec $S = 35$, les termes de salinité s'annulent. Termes en $T$ : $45{,}9 - 5{,}3 + 0{,}24$. Terme de profondeur : $1{,}63$. Les termes en $z^2$ et $Tz^3$ sont négligeables ici.

$c \approx 1449 + 40{,}8 + 1{,}6 = 1491{,}4\,\mathrm{m/s}$.

## En pratique

Une erreur de 1 °C sur le profil change $c$ d'environ 3,6 m/s. C'est assez pour déplacer une zone de convergence de plusieurs kilomètres.

## Reference

Mackenzie, *Nine-term equation for sound speed in the oceans*, JASA, 1981.

## Verification

```python
T, S, D = 10, 35, 100
reponse = (1448.96 + 4.591*T - 5.304e-2*T**2
  + 2.374e-4*T**3 + 1.340*(S - 35)
  + 1.630e-2*D + 1.675e-7*D**2
  - 1.025e-2*T*(S - 35) - 7.139e-13*T*D**3)
```
