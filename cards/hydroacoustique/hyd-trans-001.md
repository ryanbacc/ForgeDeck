---
schema_version: 0
id: hyd-trans-001
type: numerique
domaine: hydroacoustique
sous_domaine: transducteurs
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-transducteurs
tags: [piézoélectricité, coefficient d33, PZT-4]
reponse: 0.289
unite: '\mu\mathrm{m}'
tolerance: 2%
---

## Enonce

Une pastille de PZT-4 libre a un coefficient $d_{33} = 289\,\mathrm{pm/V}$. On applique $1000\,\mathrm{V}$ dans son épaisseur, dans l'axe de polarisation.

## Question

De combien varie son épaisseur ?

## Formule

$$\Delta e = d_{33}\,V$$

## Explication

$\Delta e = 289 \times 10^{-12} \times 1000 = 2{,}89 \times 10^{-7}\,\mathrm{m}$, soit $0{,}29\,\mu\mathrm{m}$. Le résultat ne dépend pas de l'épaisseur : le champ croît quand elle diminue, mais la déformation relative se rapporte à une épaisseur plus faible. Pour gagner du déplacement, on empile des pastilles en parallèle électrique.

## En pratique

Ce déplacement est minuscule. Un Tonpilz l'amplifie en travaillant à la résonance et grâce au pavillon.

## Reference

Sherman, Butler, *Transducers and Arrays for Underwater Sound*, Springer.

## Verification

```python
reponse = 289e-12*1000*1e6
```
