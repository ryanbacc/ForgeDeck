---
schema_version: 0
id: aco-db-008
type: numerique
domaine: acoustique
sous_domaine: decibels
notions: [2]
niveau: 1
statut: brouillon
cours: cours-decibels
tags: [bruit de fond, soustraction de niveaux, correction]
reponse: 83.35
unite: '\mathrm{dB}'
tolerance: 0.3%
---

## Enonce

Une machine en marche donne $85\,\mathrm{dB}$ au point de mesure. Machine arrêtée, le bruit de fond donne $80\,\mathrm{dB}$. Les deux bruits sont incohérents.

## Question

Quel est le niveau dû à la machine seule ?

## Formule

$$E_i = 10^{L_i/10}$$

$$L_m = 10\log_{10}(E_t - E_f)$$

## Explication

Des sources incohérentes ajoutent leurs carrés de pression efficace. On retire donc l'énergie du fond : $10^{8{,}5} - 10^{8{,}0} = 2{,}162\times10^{8}$. La machine seule donne $83{,}35\,\mathrm{dB}$. La correction vaut $1{,}65\,\mathrm{dB}$ pour un écart de $5\,\mathrm{dB}$. Plus l'écart est faible, plus la correction est grande et incertaine.

## En pratique

Les normes de mesure de puissance (ISO 3744) appliquent cette correction et exigent un écart minimal avec le fond, de l'ordre de $6\,\mathrm{dB}$. En dessous, le résultat n'est qu'une borne supérieure.

## Reference

ISO 3744, *Détermination des niveaux de puissance acoustique — Méthode d'expertise*.

## Verification

```python
import math
reponse = 10 * math.log10(10**8.5 - 10**8.0)
```
