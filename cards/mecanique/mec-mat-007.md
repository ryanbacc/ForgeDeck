---
schema_version: 0
id: mec-mat-007
type: numerique
domaine: mecanique
sous_domaine: materiaux
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-materiaux
tags: [couple de serrage, précharge, coefficient K]
reponse: 72
unite: '\mathrm{N{\cdot}m}'
tolerance: 2%
---

## Enonce

On veut une précharge $F_0 = 30\,\mathrm{kN}$ dans une vis M12 ($d = 12\,\mathrm{mm}$). Filetage sec, coefficient de couple $K = 0{,}2$.

## Question

Quel couple de serrage faut-il appliquer ?

## Formule

$$T = K\,F_0\,d$$

## Explication

$T = 0{,}2 \times 30\,000 \times 0{,}012 = 72\,\mathrm{N{\cdot}m}$.

$K$ regroupe le frottement dans le filet et sous la tête. Environ 90 % du couple sert à vaincre ces frottements. Seuls 10 % environ produisent la précharge.

## En pratique

Un filet lubrifié a $K \approx 0{,}15$ : au même couple, la précharge monte d'un tiers. Il faut appliquer le couple prévu pour l'état de surface réel.

## Reference

Budynas, Nisbett, *Shigley's Mechanical Engineering Design*.

## Verification

```python
reponse = 0.2*30e3*0.012
```
