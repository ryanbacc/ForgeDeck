---
schema_version: 0
id: hyd-piston-001
type: qcm
domaine: hydroacoustique
sous_domaine: rayonnement
notions: [2]
niveau: 3
statut: brouillon
symboles: {rho: fluide, c: son, S: aire, k: onde, a: rayon, W: puissance, u: piston, f: frequence, lambda: onde}
tags: [piston bafflé, impédance de rayonnement, basses fréquences]
widget: piston
widget_verso: rayonnement
choix:
  - texte: Divisée par 2
    detail: ≈ −3 dB
    pourquoi: Ce serait vrai si la résistance de rayonnement variait comme f, pas comme f².
  - texte: Divisée par 4
    detail: ≈ −6 dB
    correct: true
  - texte: Inchangée
    detail: 0 dB
    pourquoi: Vrai seulement pour ka ≫ 1, où la résistance tend vers ρcS.
  - texte: Divisée par 8
    detail: ≈ −9 dB
    pourquoi: Aucun régime du piston bafflé ne donne une loi en f³.
---

## Enonce

Un émetteur sonar se comporte comme un piston bafflé de rayon $a = 5\,\mathrm{cm}$. Il émet à $2\,\mathrm{kHz}$ dans l'eau, donc $ka \approx 0{,}42$. Tu descends à $1\,\mathrm{kHz}$, à vitesse de piston constante.

## Question

Comment varie la puissance rayonnée ?

## Formule

$$R_r = \rho c S\left[1 - \frac{J_1(2ka)}{ka}\right]$$

$$ka \ll 1 : \quad R_r \approx \rho c S\,\frac{(ka)^2}{2}$$

$$W = \tfrac12 R_r |u|^2 \propto f^2$$

## Explication

À $ka \ll 1$, le piston est petit devant $\lambda$. Il déplace le fluide sans le comprimer : la réactance (masse ajoutée $8\rho a^3/3$) domine. Diviser $f$ par 2 divise $R_r$ par 4. Le calcul exact donne $-5{,}9\,\mathrm{dB}$ (points roses).

## En pratique

Un sonar basse fréquence demande une grande antenne.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 7.

## Verification

```python
from scipy.special import j1
import numpy as np
R = lambda ka: 1 - j1(2*ka)/ka
dB = 10*np.log10(R(0.21)/R(0.42))
correct = int(np.argmin(np.abs(np.array([-3, -6, 0, -9]) - dB)))
```
