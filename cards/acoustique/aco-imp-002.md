---
schema_version: 0
id: aco-imp-002
type: qcm
domaine: acoustique
sous_domaine: impedance
notions: [3]
niveau: 1
statut: brouillon
symboles: {I: intensite, rho: fluide, c: son, P: puissance, U: tension, R: resistance}
cours: cours-ondes-planes
tags: [compréhension, intensité, décibels, onde plane]
graphe: {y: 10**(G/10), x: [G, 0, 20, hausse du niveau (dB)], axe: [intensité (× départ), log], en: 10}
choix:
  - texte: 'Elle est multipliée par 10'
    correct: true
  - texte: 'Elle double'
    pourquoi: 'C''est la sensation de force sonore qui double à peu près. L''énergie, elle, est multipliée par 10.'
  - texte: 'Elle est multipliée par 3,2'
    pourquoi: 'C''est la pression. L''intensité varie comme son carré.'
  - texte: 'Elle est multipliée par 100'
    pourquoi: 'Ce serait pour +20 dB.'
---

## Enonce

Une onde plane se propage dans l'air. Son niveau monte de **10 dB**.

## Question

Que fait son intensité ?

## Formule

$$p_\mathrm{eff} = p_\mathrm{ref}\,10^{L_p/20}, \qquad I = \frac{p_\mathrm{eff}^2}{\rho c}$$

## Explication

**Le mot.** L'intensité est la puissance qui traverse un mètre carré.

**L'image.** Le décibel compte les zéros. Chaque tranche de 10 dB ajoute un zéro à l'énergie.

**Ce qui joue.** Pression ×2 : intensité ×4, soit +6 dB. Milieu d'impédance $\rho c$ deux fois plus forte : intensité ÷2, à pression égale.

**La même idée ailleurs.** Comme en électricité, où $P = U^2/R$ : la pression joue la tension et $\rho c$ la résistance.

## Calcul

**Données.** Une onde plane progressive a un niveau de pression de $100\,\mathrm{dB}$ re 20 µPa, dans l'air ($\rho c = 413\,\mathrm{Pa{\cdot}s/m}$).

$p_\mathrm{eff} = 20\cdot10^{-6} \times 10^{L_p/20} = 2\,\mathrm{Pa}$. $I = p_\mathrm{eff}^2/413 = 9{,}69\,\mathrm{mW/m^2}$.

Son niveau d'intensité vaut $L_I = 99{,}9\,\mathrm{dB}$ : dans l'air, $L_I \approx L_p$ car $\rho c \approx 400$.

## En pratique

Repère : 100 dB dans l'air donnent environ 10 mW/m². Ce lien entre niveau et intensité ne vaut que pour une onde progressive.

## Reference

Fahy, *Sound Intensity*, 2e éd., chap. 2.

## Verification

```python
L = 100
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
p = 20e-6*10**(L/20)
reponse = 1e3*p**2/413
LI = 10*np.log10(reponse*1e-3/1e-12)
assert abs(LI - L) < 0.2
affiche = {"p": g3(p), "I": g3(reponse), "LI": round(LI, 1)}
assert abs(reponse - 9.68) <= 0.02*abs(reponse)
correct = 0
```
