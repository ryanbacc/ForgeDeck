---
schema_version: 0
id: vib-cont-003
type: ordre-grandeur
domaine: vibrations
sous_domaine: continus
notions: [1]
niveau: 1
statut: brouillon
masque: true
cours: cours-continus
tags: [barre, ondes longitudinales, mode libre-libre]
reponse: 2586
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Une barre d'acier de $1\,\mathrm{m}$ est suspendue par des fils : ses deux bouts sont libres. On la frappe en bout, dans l'axe. Acier : $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$.

## Question

Ordre de grandeur de la première fréquence propre longitudinale ?

## Formule

$$c_L = \sqrt{E/\rho}$$

$$f_1 = \frac{c_L}{2L}$$

## Explication

$c_L = \sqrt{210\cdot10^9/7850} \approx 5170\,\mathrm{m/s}$. Bouts libres : la barre contient une demi-longueur d'onde. $f_1 = 5170/2 \approx 2600\,\mathrm{Hz}$.

Le modèle de barre vaut tant que la section est petite devant la longueur d'onde (ici environ 5 m).

## En pratique

C'est une méthode simple pour mesurer le module d'Young : on mesure $f_1$, la longueur et la masse volumique.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

## Verification

```python
import numpy as np
reponse = np.sqrt(210e9/7850)/2
```
