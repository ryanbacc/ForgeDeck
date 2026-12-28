---
schema_version: 0
id: hyd-tl-004
type: numerique
domaine: hydroacoustique
sous_domaine: pertes
notions: [4]
niveau: 2
statut: brouillon
masque: true
tags: [réverbération de volume, indice de rétrodiffusion, sonar actif]
reponse: 88.75
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Un sonar actif émet $SL = 220\,\mathrm{dB}$ re 1 µPa à 1 m. Impulsion $\tau = 0{,}1\,\mathrm{s}$, $c = 1500\,\mathrm{m/s}$. L'angle solide équivalent du faisceau aller-retour vaut $\psi = 0{,}1\,\mathrm{sr}$. Indice de rétrodiffusion de volume $S_v = -80\,\mathrm{dB}$. Divergence sphérique, sans absorption.

## Question

Quel est le niveau de réverbération de volume à $1\,\mathrm{km}$ ?

## Formule

$$V = \frac{c\tau}{2}\,\psi\,r^2$$

$$RL = SL - 40\log_{10} r$$

$$\quad + S_v + 10\log_{10} V$$

## Explication

$V = 75 \times 0{,}1 \times 10^{6} = 7{,}5 \times 10^{6}\,\mathrm{m^3}$, soit $68{,}75\,\mathrm{dB}$. On obtient $RL = 220 - 120 - 80 + 68{,}75 = 88{,}75\,\mathrm{dB}$. Le volume insonifié croît en $r^2$ : la réverbération de volume ne décroît qu'en $20\log_{10} r$. La réverbération de surface décroît en $30\log_{10} r$.

## En pratique

Raccourcir l'impulsion ou affiner le faisceau réduit la réverbération. Monter $SL$ ne sert à rien quand elle domine.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
import math
V = 1500*0.1/2*0.1*1000**2
reponse = 220 - 40*3 - 80 + 10*math.log10(V)
```
