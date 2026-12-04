---
schema_version: 0
id: aco-fond-005
type: numerique
domaine: acoustique
sous_domaine: fondements
notions: [5]
niveau: 1
statut: brouillon
cours: cours-fondements
tags: [effet Doppler, source mobile]
reponse: 58.51
unite: '\mathrm{Hz}'
tolerance: 1%
widget_verso: doppler
widget_params: {M: 0.3}
---

## Enonce

Un véhicule passe à $20\,\mathrm{m/s}$ devant un observateur immobile. Il émet un son pur à $500\,\mathrm{Hz}$. La célérité du son vaut $343\,\mathrm{m/s}$. L'observateur est presque sur la trajectoire.

## Question

De combien la fréquence perçue chute-t-elle entre l'approche et l'éloignement ?

## Formule

$$f_\pm = f_0\,\frac{c}{c \mp v}$$

## Explication

À l'approche : $f_+ = 500 \times 343/323 \approx 531{,}0\,\mathrm{Hz}$. À l'éloignement : $f_- = 500 \times 343/363 \approx 472{,}5\,\mathrm{Hz}$. L'écart vaut $58{,}5\,\mathrm{Hz}$, soit environ 12 % de $f_0$. Au premier ordre, l'écart vaut $2f_0 v/c$.

## En pratique

L'écart donne la vitesse de la source sans connaître $f_0$ : $v \approx c\,(f_+ - f_-)/(f_+ + f_-)$. Un sonar passif fait la même chose avec les raies d'un navire, avec $c \approx 1500\,\mathrm{m/s}$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
c, v, f0 = 343, 20, 500
reponse = f0*c/(c - v) - f0*c/(c + v)
```
