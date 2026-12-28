---
schema_version: 0
id: mat-proba-007
type: ordre-grandeur
domaine: maths
sous_domaine: probabilites
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-probabilites
tags: [densité spectrale, Welch, erreur aléatoire, durée d'acquisition]
reponse: 100
unite: '\mathrm{s}'
facteur: 2
---

## Enonce

On estime la densité spectrale d'un bruit stationnaire avec une résolution $\Delta f = 1\,\mathrm{Hz}$. On moyenne des blocs sans recouvrement. On vise une erreur aléatoire normalisée de 10 %.

## Question

Quelle durée d'enregistrement faut-il, en secondes ?

## Formule

$$\varepsilon = \frac{1}{\sqrt{n_d}}$$

$$T = \frac{n_d}{\Delta f}$$

## Explication

Pour $\varepsilon = 0{,}1$, il faut $n_d = 100$ blocs. Chaque bloc dure $1/\Delta f = 1\,\mathrm{s}$. La durée totale vaut donc 100 s.

Diviser l'erreur par 2 demande 4 fois plus de blocs. Affiner la résolution d'un facteur 2 double aussi la durée.

## En pratique

Un recouvrement de 50 % avec une fenêtre de Hann récupère une bonne part des blocs. La durée nécessaire baisse alors presque de moitié.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.

## Verification

```python
nd = (1/0.1)**2
reponse = nd/1.0
```
