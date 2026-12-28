---
schema_version: 0
id: hel-geo-006
type: numerique
domaine: helices
sous_domaine: geometrie
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-helice
tags: [disque actif, quantité de mouvement, rendement idéal]
reponse: 0.8457
unite: ''
tolerance: 1%
---

## Enonce

Une hélice de $4\,\mathrm{m}$ de diamètre fournit $200\,\mathrm{kN}$ de poussée. Vitesse d'avance $V_a = 6\,\mathrm{m/s}$, $\rho = 1025\,\mathrm{kg/m^3}$. On la modélise par un disque actif (théorie de la quantité de mouvement).

## Question

Quel est le rendement idéal ?

## Formule

$$C_T = \frac{T}{\tfrac12\rho A V_a^2}$$

$$\eta_i = \frac{2}{1 + \sqrt{1 + C_T}}$$

## Explication

$A = 12{,}57\,\mathrm{m^2}$ et $\tfrac12\rho A V_a^2 = 231{,}8\,\mathrm{kN}$. Donc $C_T = 0{,}863$ et $\eta_i \approx 0{,}846$. Ce rendement est une borne haute : il ignore la rotation du sillage et le frottement des pales. La théorie de l'élément de pale, puis la ligne portante, ajoutent ces pertes.

## En pratique

Une hélice plus grande réduit $C_T$ et augmente le rendement idéal. Le tirant d'eau et le jeu avec la coque limitent ce gain.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
import math
A = math.pi*4**2/4
CT = 200e3/(0.5*1025*A*6**2)
reponse = 2/(1 + math.sqrt(1 + CT))
```
