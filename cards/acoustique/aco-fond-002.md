---
schema_version: 0
id: aco-fond-002
type: qcm
domaine: acoustique
sous_domaine: fondements
notions: [2]
niveau: 1
statut: brouillon
symboles: {p: pression, rho: fluide, Q: debit, k: onde, r: distance}
cours: cours-fondements
tags: [compréhension, monopôle, débit volumique, tendance]
graphe: {y: 20*log10(f/100), x: [f, 50, 800, fréquence (Hz), log], axe: 'pression (dB, relatif)', en: 100}
choix:
  - texte: 'Elle ne change pas'
    pourquoi: 'Le débit est le même, mais il s''inverse deux fois plus vite. Le son suit cette variation, pas le débit.'
  - texte: 'Elle est divisée par 2'
    pourquoi: 'C''est l''inverse. À débit fixé, une petite source rayonne mieux dans les aigus.'
  - texte: 'Elle est multipliée par 4'
    pourquoi: 'C''est la puissance qui quadruple, car elle varie comme le carré de la pression.'
  - texte: 'Elle double (+6 dB)'
    correct: true
---

## Enonce

Une petite source pulse dans l'air. Son débit volumique reste le même, mais la fréquence **double**.

## Question

Que fait la pression rayonnée ?

## Formule

$$p = j\omega\rho\,Q\,\frac{e^{-jkr}}{4\pi r}$$

$$|p| = \frac{\omega\rho Q}{4\pi r}$$

## Explication

**Le mot.** Le débit volumique est la surface qui vibre multipliée par sa vitesse.

**L'image.** Une porte poussée lentement ne fait pas de bruit. La même porte claquée en fait. C'est l'accélération de l'air qui sonne, pas sa vitesse.

**Ce qui joue.** Fréquence ×2 : +6 dB. Débit ×2 : +6 dB. Distance ×2 : −6 dB.

**La limite.** La source doit rester petite devant la longueur d'onde.

**La même idée ailleurs.** En électromagnétisme, une charge rayonne aussi quand elle accélère, pas quand elle avance à vitesse constante.

## Calcul

**Données.** Une petite source pulsante a un débit volumique d'amplitude $Q = 1\,\mathrm{L/s}$, à $100\,\mathrm{Hz}$. Elle rayonne dans l'air en champ libre ($\rho = 1{,}21\,\mathrm{kg/m^3}$). On se place à $2\,\mathrm{m}$.

La fonction de Green en champ libre donne la pression d'une source ponctuelle. Ici : $|p| = 2\pi \times 100 \times 1{,}21 \times 0{,}001/(4\pi \times 2) \approx 0{,}0302\,\mathrm{Pa}$. Cela fait environ 61 dB re 20 µPa en valeur efficace. La pression croît avec $\omega$ : à débit fixé, un monopôle rayonne mieux en haute fréquence.

## En pratique

Le débit volumique est la bonne grandeur pour une petite source : surface vibrante × vitesse normale. Une plaque de $0{,}01\,\mathrm{m^2}$ à $0{,}1\,\mathrm{m/s}$ donne déjà $1\,\mathrm{L/s}$, si elle n'a pas de court-circuit acoustique.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*.

## Verification

```python
QL = 1
f = 100
r = 2
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
Q = QL*1e-3
reponse = 2*np.pi*f*1.21*Q/(4*np.pi*r)
affiche = {"Q": Q, "p": g3(reponse), "Lp": round(20*np.log10(reponse/np.sqrt(2)/2e-5))}
assert abs(reponse - 0.03025) <= 0.02*abs(reponse)
correct = 3
```
