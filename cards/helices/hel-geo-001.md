---
schema_version: 0
id: hel-geo-001
type: code
mode: bug
langage: python
domaine: helices
sous_domaine: geometrie
notions: [2]
niveau: 1
statut: brouillon
symboles: {J: avance, 'n': rotation, D: diametre}
cours: cours-helice
tags: [rapport d'avance, unités, tours par seconde]
ligne_bug: 3
---

## Enonce

Une hélice de $4\,\mathrm{m}$ tourne à $120\,\mathrm{tr/min}$. La vitesse d'avance vaut $6\,\mathrm{m/s}$. Le code affiche $J = 0{,}01$, une valeur absurde.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
V, rpm, D = 6.0, 120.0, 4.0
n = rpm / 60
J = V / (rpm * D)
print(round(J, 2))
```

## Formule

$$J = \frac{V_a}{nD}$$

## Explication

$n$ doit être en tours par seconde. La ligne 3 utilise `rpm` au lieu de `n`. Corrigé : $J = 6/(2 \times 4) = 0{,}75$.

La valeur fausse est 60 fois trop petite. Un $J$ réaliste est entre 0,4 et 1,2.

## En pratique

La même erreur d'unité fausse $K_T$ et $K_Q$ d'un facteur 3600. Range les vitesses de rotation en tr/s dès la lecture des données.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
