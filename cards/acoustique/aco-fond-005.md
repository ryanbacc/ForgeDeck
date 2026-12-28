---
schema_version: 0
id: aco-fond-005
type: qcm
domaine: acoustique
sous_domaine: fondements
notions: [5]
niveau: 1
statut: brouillon
symboles: {Delta f: doppler, f_0: emise, v: cible, c: son}
cours: cours-fondements
tags: [compréhension, effet Doppler, ordre de grandeur]
widget_verso: doppler
choix:
  - texte: 'Environ 12 %, soit un ton'
    correct: true
  - texte: 'Environ 1 %'
    pourquoi: 'Il faudrait rouler à 6 km/h. L''écart relatif vaut environ deux fois v/c.'
  - texte: 'Environ 50 %'
    pourquoi: 'Il faudrait rouler à près de 300 km/h.'
  - texte: 'La note ne change pas, seul le niveau change'
    pourquoi: 'Le niveau change aussi, mais la source rattrape ses propres ondes et les serre devant elle.'
---

## Enonce

Une voiture passe devant toi à 72 km/h, en klaxonnant.

## Question

De combien la note chute-t-elle entre l'approche et l'éloignement ?

## Formule

$$\frac{\Delta f}{f_0} \approx \frac{2v}{c}$$

## Explication

**L'image.** Un tapis roulant qui dépose des colis à cadence fixe. Si tu avances vers eux, les colis arrivent plus serrés. Si tu recules, ils arrivent plus espacés.

**Ce qui joue.** Vitesse ×2 : écart ×2. Fréquence émise ×2 : écart ×2 en Hz, mais le même en pourcentage. Seul le rapport $v/c$ compte.

**La même idée ailleurs.** Même effet pour un radar de vitesse, et pour la lumière des galaxies qui s'éloignent.

## Calcul

**Données.** Un véhicule passe à $20\,\mathrm{m/s}$ devant un observateur immobile. Il émet un son pur à $500\,\mathrm{Hz}$. La célérité du son vaut $343\,\mathrm{m/s}$. L'observateur est presque sur la trajectoire.

À l'approche : $f_+ = 500 \times 343/323 \approx 531\,\mathrm{Hz}$. À l'éloignement : $f_- = 500 \times 343/363 \approx 472{,}5\,\mathrm{Hz}$. L'écart vaut $58{,}5\,\mathrm{Hz}$, soit environ 12 % de $f_0$. Au premier ordre, l'écart vaut $2f_0 v/c$.

## En pratique

L'écart donne la vitesse de la source sans connaître $f_0$ : $v \approx c\,(f_+ - f_-)/(f_+ + f_-)$. Un sonar passif fait la même chose avec les raies d'un navire, avec $c \approx 1500\,\mathrm{m/s}$.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
v = 20
f0 = 500
c = 343
fp, fm = f0*c/(c - v), f0*c/(c + v)
reponse = fp - fm
affiche = {"cm": c - v, "cp": c + v, "fp": round(fp, 1), "fm": round(fm, 1),
           "df": round(reponse, 1), "pct": round(100*reponse/f0)}
assert abs(reponse - 58.51) <= 0.02*abs(reponse)
assert abs(20*3.6 - 72) < 1e-9
assert abs((343/323)/(343/363) - 2**(2/12)) < 0.002
assert 80 < 0.25*343 < 90
correct = 0
```
