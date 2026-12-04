---
schema_version: 0
id: aco-mat-001
type: numerique
domaine: acoustique
sous_domaine: materiaux
notions: [1]
niveau: 1
statut: brouillon
cours: cours-traitements
tags: [quart d'onde, matériau poreux, épaisseur]
reponse: 1715
unite: '\mathrm{Hz}'
tolerance: 2%
parametres:
  ecm: [5, 10, 3, 8, 15, 2]
---

## Enonce

Un panneau de laine minérale de $[[ecm]]\,\mathrm{cm}$ est collé contre un mur rigide. Air : $c = 343\,\mathrm{m/s}$.

## Question

Au-dessus de quelle fréquence la règle du quart d'onde prévoit-elle une bonne absorption ?

## Formule

$$f = \frac{c}{4e}$$

## Explication

Contre un mur rigide, la vitesse particulaire est nulle. Elle est maximale à $\lambda/4$ du mur.

Le poreux dissipe par frottement : il n'agit que là où l'air bouge. Il faut $e \ge \lambda/4$.

$f = 343/(4 \times [[e]]) = [[f]]\,\mathrm{Hz}$.

## En pratique

Décoller le même panneau de quelques centimètres du mur place la laine là où la vitesse est plus forte. On gagne en basse fréquence sans ajouter de matière.

## Reference

Cox, D'Antonio, *Acoustic Absorbers and Diffusers*, 3e éd.

## Verification

```python
e = ecm/100
reponse = 343/(4*e)
affiche = {"e": e, "f": round(reponse)}
```
