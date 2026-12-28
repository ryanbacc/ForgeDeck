---
schema_version: 0
id: hyd-ant-004
type: numerique
domaine: hydroacoustique
sous_domaine: antennes
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-antennes
tags: [lobes de réseau, échantillonnage spatial, demi-longueur d'onde]
reponse: 3000
unite: '\mathrm{Hz}'
tolerance: 1%
---

## Enonce

Une antenne linéaire a des capteurs au pas $d = 0{,}25\,\mathrm{m}$. On veut pouvoir dépointer dans tout le demi-espace, jusqu'à l'axe de l'antenne. $c = 1500\,\mathrm{m/s}$.

## Question

Jusqu'à quelle fréquence l'antenne reste-t-elle sans lobe de réseau ?

## Formule

$$d < \frac{\lambda}{1 + |\sin\theta_0|}$$

## Explication

Avec $\theta_0 = 90{}^\circ$, la condition devient $d \le \lambda/2$. On obtient $f_{\max} = c/(2d) = 1500/0{,}5 = 3000\,\mathrm{Hz}$. Pour une voie au travers seulement, la limite monte à $c/d = 6\,\mathrm{kHz}$. Au-delà, un lobe de réseau aussi fort que le lobe principal crée une ambiguïté de direction.

## En pratique

C'est le critère de Shannon appliqué à l'espace. On l'utilise pour fixer le pas des capteurs à la fréquence maximale de travail.

## Reference

Van Trees, *Optimum Array Processing*, Wiley.

## Verification

```python
reponse = 1500/(2*0.25)
```
