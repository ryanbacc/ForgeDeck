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
parametres:
  v: [20, 30, 15, 25, 40, 10]
  f0: [500, 800, 1000, 400, 300, 2000]
---

## Enonce

Un véhicule passe à $[[v]]\,\mathrm{m/s}$ devant un observateur immobile. Il émet un son pur à $[[f0]]\,\mathrm{Hz}$. La célérité du son vaut $343\,\mathrm{m/s}$. L'observateur est presque sur la trajectoire.

## Question

De combien la fréquence perçue chute-t-elle entre l'approche et l'éloignement ?

## Formule

$$f_\pm = f_0\,\frac{c}{c \mp v}$$

## Explication

À l'approche : $f_+ = [[f0]] \times 343/[[cm]] \approx [[fp]]\,\mathrm{Hz}$. À l'éloignement : $f_- = [[f0]] \times 343/[[cp]] \approx [[fm]]\,\mathrm{Hz}$. L'écart vaut $[[df]]\,\mathrm{Hz}$, soit environ [[pct]] % de $f_0$. Au premier ordre, l'écart vaut $2f_0 v/c$.

## En pratique

L'écart donne la vitesse de la source sans connaître $f_0$ : $v \approx c\,(f_+ - f_-)/(f_+ + f_-)$. Un sonar passif fait la même chose avec les raies d'un navire, avec $c \approx 1500\,\mathrm{m/s}$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
c = 343
fp, fm = f0*c/(c - v), f0*c/(c + v)
reponse = fp - fm
affiche = {"cm": c - v, "cp": c + v, "fp": round(fp, 1), "fm": round(fm, 1),
           "df": round(reponse, 1), "pct": round(100*reponse/f0)}
```
