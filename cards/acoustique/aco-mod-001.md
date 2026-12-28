---
schema_version: 0
id: aco-mod-001
type: numerique
domaine: acoustique
sous_domaine: modes
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-modes
tags: [tuyau quart d'onde, correction de bout]
reponse: 167.4
unite: '\mathrm{Hz}'
tolerance: 2%
parametres:
  L: [0.5, 0.3, 1.0, 0.2, 0.75, 0.4]
  a: [2, 1.5, 3, 2.5, 4, 1]
---

## Enonce

Un tube de longueur $L = [[L]]\,\mathrm{m}$ et de rayon $a = [[a]]\,\mathrm{cm}$ est fermé à un bout. L'autre bout est ouvert, sans baffle. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence du premier mode, avec la correction de bout ?

## Formule

$$L' = L + 0{,}61\,a$$

$$f_1 = \frac{c}{4L'}$$

## Explication

$L' = [[L]] + 0{,}61 \times [[am]] = [[Lc]]\,\mathrm{m}$. Donc $f_1 = 343/(4 \times [[Lc]]) = [[f1]]\,\mathrm{Hz}$.

Sans correction, on trouverait $[[f0]]\,\mathrm{Hz}$ : une erreur de [[err]] %. Le bout fermé ne demande pas de correction.

## En pratique

La correction compte surtout pour les tubes courts et larges. Un baffle à l'ouverture la porte à environ $0{,}85\,a$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
am = a/100
Lc = L + 0.61*am
reponse = 343/(4*Lc)
f0 = 343/(4*L)
affiche = {"am": am, "Lc": float(f"{Lc:.4g}"), "f1": round(reponse, 1), "f0": round(f0, 1),
           "err": round(100*(f0 - reponse)/reponse, 1)}
```
