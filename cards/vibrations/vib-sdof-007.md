---
schema_version: 0
id: vib-sdof-007
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [4]
niveau: 2
statut: brouillon
symboles: {T: transmissibilite, r: rapport, zeta: amortissement, f: frequence, f_0: propre, c: amortissement, x: deplacement}
cours: cours-sdof
widget_verso: transmissibilite
widget_params: {r: 3.5714, zeta: 0.05, zeta2: 0.1}
tags: [transmissibilité, amortissement, isolation]
schema: [masse-ressort, ↕machine, 'plots k, c', sol]
choix:
  - texte: Elle baisse nettement
    pourquoi: L'amortissement ne réduit la force transmise qu'au voisinage de la résonance, sous r = √2.
  - texte: Elle augmente un peu
    detail: ≈ +1 dB
    correct: true
  - texte: Elle ne change pas
    pourquoi: Le terme 2ζr du numérateur n'est pas négligeable à r = 3,6.
  - texte: Elle baisse un peu
    pourquoi: Au-dessus de r = √2, plus d'amortissement transmet plus de force.
---

## Enonce

Une machine tourne à $r = f/f_0 = 3{,}6$ sur des plots à $\zeta = 0{,}05$. La force transmise au sol vaut $9\,\%$ de la force de balourd. Pour « mieux isoler », on remplace les plots par des plots deux fois plus amortis ($\zeta = 0{,}10$), de même raideur.

## Question

Comment évolue la force transmise au sol à la vitesse de service ?

## Formule

$$T \underset{r \gg 1}{\approx} \frac{\sqrt{1 + (2\zeta r)^2}}{r^2}$$

## Explication

Au-dessus de $r = \sqrt2$, l'amortisseur transmet au sol une force $c\dot x$ qui s'ajoute à celle du ressort. $T$ passe de $9{,}0\,\%$ à $10{,}4\,\%$ : $+1{,}3\,\mathrm{dB}$.

L'amortissement reste utile au passage de la résonance, au démarrage et à l'arrêt.

## En pratique

Le bon compromis : juste assez d'amortissement pour limiter le pic au passage de $f_0$, pas plus. Pour aller plus loin, une suspension double étage gagne $-24\,\mathrm{dB}$ par octave au lieu de $-12$.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd., chapitre sur l'isolation des vibrations.

## Verification

```python
import numpy as np
r = 25/7
T = lambda z: np.sqrt((1 + (2*z*r)**2) / ((1 - r**2)**2 + (2*z*r)**2))
dB = 20*np.log10(T(0.10)/T(0.05))
assert 0.8 < dB < 1.6
correct = 1
```
