---
schema_version: 0
id: aco-mod-001
type: numerique
domaine: acoustique
sous_domaine: modes
notions: [1]
niveau: 2
statut: brouillon
cours: cours-modes
tags: [tuyau quart d'onde, correction de bout]
reponse: 167.4
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Un tube de longueur $L = 0{,}50\,\mathrm{m}$ et de rayon $a = 2\,\mathrm{cm}$ est fermé à un bout. L'autre bout est ouvert, sans baffle. Air : $c = 343\,\mathrm{m/s}$.

## Question

Quelle est la fréquence du premier mode, avec la correction de bout ?

## Formule

$$L' = L + 0{,}61\,a$$

$$f_1 = \frac{c}{4L'}$$

## Explication

$L' = 0{,}50 + 0{,}61 \times 0{,}02 = 0{,}512\,\mathrm{m}$. Donc $f_1 = 343/(4 \times 0{,}512) = 167{,}4\,\mathrm{Hz}$.

Sans correction, on trouverait $171{,}5\,\mathrm{Hz}$ : une erreur de 2,4 %. Le bout fermé ne demande pas de correction.

## En pratique

La correction compte surtout pour les tubes courts et larges. Un baffle à l'ouverture la porte à environ $0{,}85\,a$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
reponse = 343 / (4*(0.50 + 0.61*0.02))
```
