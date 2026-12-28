---
schema_version: 0
id: aco-db-008
type: numerique
domaine: acoustique
sous_domaine: decibels
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-decibels
tags: [bruit de fond, soustraction de niveaux, correction]
reponse: 83.35
unite: '\mathrm{dB}'
tolerance: 0.3%
parametres:
  Lt: [85, 90, 78, 72, 95, 83]
  Lf: [80, 86, 70, 68, 89, 79]
---

## Enonce

Une machine en marche donne $[[Lt]]\,\mathrm{dB}$ au point de mesure. Machine arrêtée, le bruit de fond donne $[[Lf]]\,\mathrm{dB}$. Les deux bruits sont incohérents.

## Question

Quel est le niveau dû à la machine seule ?

## Formule

$$E_i = 10^{L_i/10}$$

$$L_m = 10\log_{10}(E_t - E_f)$$

## Explication

Des sources incohérentes ajoutent leurs carrés de pression efficace. On retire donc l'énergie du fond : $10^{[[et]]} - 10^{[[ef]]} = [[D]]$. La machine seule donne $[[Lm]]\,\mathrm{dB}$. La correction vaut $[[c]]\,\mathrm{dB}$ pour un écart de $[[e]]\,\mathrm{dB}$. Plus l'écart est faible, plus la correction est grande et incertaine.

## En pratique

Les normes de mesure de puissance (ISO 3744) appliquent cette correction et exigent un écart minimal avec le fond, de l'ordre de $6\,\mathrm{dB}$. En dessous, le résultat n'est qu'une borne supérieure.

## Reference

ISO 3744, *Détermination des niveaux de puissance acoustique — Méthode d'expertise*.

## Verification

```python
import math
D = 10**(Lt/10) - 10**(Lf/10)
reponse = 10 * math.log10(D)
affiche = {"et": Lt/10, "ef": Lf/10, "D": float(f"{D:.4g}"), "Lm": round(reponse, 2),
           "c": round(Lt - reponse, 2), "e": Lt - Lf}
```
