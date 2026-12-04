---
schema_version: 0
id: vac-num-001
type: code
mode: sortie
langage: python
domaine: vibroacoustique
sous_domaine: numerique
notions: [1]
niveau: 1
statut: brouillon
tags: [maillage, éléments par longueur d'onde, éléments finis]
sortie: '123'
---

## Enonce

On prépare un maillage éléments finis d'un domaine d'eau. On applique la règle de 6 éléments linéaires par longueur d'onde à la fréquence maximale.

## Question

Qu'affiche ce code ?

## Code

```python
c, fmax = 1480.0, 2000.0
n_par_lambda = 6
lam = c / fmax
h = lam / n_par_lambda
print(round(h * 1000))
```

## Formule

$$h \le \frac{c}{n\, f_\mathrm{max}}$$

## Explication

$\lambda = 1480/2000 = 0{,}74\,\mathrm{m}$. $h = 0{,}74/6 = 0{,}123\,\mathrm{m}$. Le code affiche la taille en millimètres : 123.

La règle de 6 éléments contrôle l'erreur locale. Sur de grands domaines, l'erreur de dispersion s'accumule : il faut alors plus d'éléments.

## En pratique

Pour une structure, applique la règle à la longueur d'onde de **flexion**, souvent bien plus courte que la longueur d'onde acoustique.

## Reference

Ihlenburg, *Finite Element Analysis of Acoustic Scattering*.
