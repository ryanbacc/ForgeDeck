---
schema_version: 0
id: prog-num-002
type: numerique
domaine: programmation
sous_domaine: numerique
notions: [4]
niveau: 2
statut: brouillon
masque: true
tags: [Euler explicite, stabilité, équation raide]
reponse: 2
unite: '\mathrm{ms}'
tolerance: 1%
---

## Enonce

On intègre $\dot y = -1000\,y$ par la méthode d'Euler explicite, à pas constant $h$.

## Question

Au-delà de quel pas la solution numérique diverge-t-elle ?

## Formule

$$y_{n+1} = (1 + h\lambda)\, y_n$$

$$|1 + h\lambda| < 1$$

## Explication

Avec $\lambda = -1000\,\mathrm{s^{-1}}$ : $|1 - 1000h| < 1$ impose $h < 2/1000 = 2\,\mathrm{ms}$.

Entre 1 et 2 ms, la solution reste bornée mais oscille de signe : elle est fausse qualitativement.

## En pratique

Un système avec des constantes de temps très différentes est raide. Le pas est imposé par la plus rapide. Utilise un schéma implicite : `solve_ivp(..., method='BDF')` ou `'Radau'`.

## Reference

Hairer, Wanner, *Solving Ordinary Differential Equations II*.

## Verification

```python
reponse = 2/1000*1000
```
