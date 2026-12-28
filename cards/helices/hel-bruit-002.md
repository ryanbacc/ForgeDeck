---
schema_version: 0
id: hel-bruit-002
type: ordre-grandeur
domaine: helices
sous_domaine: bruit
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-bruit-helice
tags: [chant d'hélice, Strouhal, bord de fuite]
reponse: 800
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Le bord de fuite d'une pale a une épaisseur de $5\,\mathrm{mm}$. Sur la section étudiée, l'eau passe à $20\,\mathrm{m/s}$. On prend un nombre de Strouhal de 0,2 basé sur l'épaisseur.

## Question

Ordre de grandeur de la fréquence des lâchers tourbillonnaires ?

## Formule

$$f = \frac{St\, V}{t}$$

## Explication

$f = 0{,}2 \times 20/0{,}005 = 800\,\mathrm{Hz}$.

Le Strouhal exact dépend de la forme du bord de fuite. D'où l'ordre de grandeur, pas une valeur précise.

Si un mode de flexion ou de torsion de la pale est proche, la pale se met à « chanter » : une raie pure et forte apparaît.

## En pratique

Le biseau anti-chant (bord de fuite dissymétrique) désorganise les lâchers et supprime le verrouillage.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*.

## Verification

```python
reponse = 0.2*20/0.005
```
