---
schema_version: 0
id: prog-out-003
type: code
mode: bug
langage: python
domaine: programmation
sous_domaine: outils
notions: [2]
niveau: 1
statut: brouillon
cours: cours-outils
tags: [pytest, flottants, tolérance]
ligne_bug: 7
---

## Enonce

Ce test vérifie la somme des énergies de trois bandes. Il échoue alors que le calcul est juste.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import pytest

def somme(e):
    return sum(e)

def test_somme():
    assert somme([0.1]*3) == 0.3
```

## Explication

La ligne 7 compare deux flottants avec `==`. En binaire, $0{,}1$ n'est pas exact : la somme vaut `0.30000000000000004`.

Corrigé : `assert somme([0.1]*3) == pytest.approx(0.3)`. Par défaut, la tolérance relative vaut $10^{-6}$.

## En pratique

Choisir la tolérance selon le calcul : $10^{-12}$ pour une opération exacte, $10^{-3}$ pour un schéma numérique d'ordre 2 sur un maillage grossier.

## Reference

Documentation pytest, `pytest.approx`.
