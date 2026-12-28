---
schema_version: 0
id: prog-out-005
type: numerique
domaine: programmation
sous_domaine: outils
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-outils
tags: [profilage, loi d'Amdahl, optimisation]
reponse: 1.22
unite: ''
tolerance: 2%
---

## Enonce

Un calcul dure 10 minutes. Le profileur montre que la boucle d'assemblage pèse 20 % du temps. On la vectorise : elle devient 10 fois plus rapide.

## Question

Quel est le gain de vitesse global du calcul ?

## Formule

$$S = \frac{1}{(1-p) + p/s}$$

## Explication

$p = 0{,}2$, $s = 10$. $S = 1/(0{,}8 + 0{,}02) = 1{,}22$.

Le calcul passe de 10 à 8,2 minutes. Même avec une boucle infiniment rapide, le gain serait borné à $1/0{,}8 = 1{,}25$.

## En pratique

Profiler d'abord (`cProfile`), puis optimiser la partie qui pèse le plus. Optimiser au jugé vise souvent une partie secondaire.

## Reference

Gorelick, Ozsvald, *High Performance Python*, 2e éd.

## Verification

```python
reponse = 1/(0.8 + 0.2/10)
```
