---
schema_version: 0
id: vac-ray-003
type: qcm
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [4]
niveau: 1
statut: brouillon
symboles: {W: puissance}
cours: cours-rayonnement
tags: [compréhension, excitation ponctuelle, plaque, masse surfacique]
schema: [plaque, air, air]
graphe: {y: -20*log10(m/10), x: [m, 5, 200, masse (kg/m²), log], axe: 'rayonnement (dB, relatif)', en: 10}
choix:
  - texte: 'Sa raideur'
    pourquoi: 'Elle fixe les ondes qui partent au loin. Sous la fréquence critique, ces ondes ne rayonnent presque pas.'
  - texte: 'Sa masse par mètre carré'
    correct: true
  - texte: 'Son amortissement'
    pourquoi: 'Il agit sur les ondes libres et les résonances. Ici, le bruit vient du voisinage immédiat de la force.'
  - texte: 'La fréquence où elle est excitée'
    pourquoi: 'La fréquence s''élimine : la tôle bouge moins, mais rayonne mieux.'
---

## Enonce

Une force ponctuelle excite une très grande tôle, sous sa fréquence critique. Seule la zone autour du point rayonne.

## Question

Quelle propriété de la tôle règle ce rayonnement ?

## Formule

$$W = \frac{\rho_0\, F_\mathrm{eff}^2}{2\pi c_0\, m''^2}$$

## Explication

**Le mot.** La masse surfacique est la masse d'un mètre carré de tôle.

**L'image.** Donner un coup de poing dans un rideau ou dans un tapis épais. Près du poing, seule la masse à pousser compte.

**Ce qui joue.** Masse surfacique ×2 : −6 dB. Force ×2 : +6 dB. Fréquence et raideur : aucun effet.

**La limite.** Sur une tôle finie et peu amortie, les bords et les modes ajoutent leur propre rayonnement.

**La même idée ailleurs.** C'est la même inertie que dans la loi de masse d'une cloison : là aussi, doubler la masse donne 6 dB.

## Calcul

**Données.** Une force ponctuelle harmonique de $1\,\mathrm{N}$ efficace agit sur une grande tôle d'acier de $2\,\mathrm{mm}$ ($m'' = 15{,}7\,\mathrm{kg/m^2}$). La fréquence est sous la fréquence critique. La plaque rayonne d'un seul côté dans l'air : $\rho_0 = 1{,}2\,\mathrm{kg/m^3}$, $c_0 = 343\,\mathrm{m/s}$.

$W = 1{,}2/(2\pi \times 343 \times 15{,}7^2) = 2{,}26\cdot10^{-6}\,\mathrm{W}$, soit $L_W \approx 63{,}5\,\mathrm{dB}$.

Ce rayonnement vient du champ proche autour du point d'excitation. Il ne dépend ni de la fréquence ni de la raideur : seulement de la masse surfacique.

## En pratique

Doubler $m''$ autour du point d'attache d'une machine baisse ce rayonnement de 6 dB. D'où l'intérêt des masses locales sous les supports.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.

## Verification

```python
import numpy as np
reponse = 1.2/(2*np.pi*343*15.7**2)*1e6
assert abs(reponse - 2.26) <= 0.02*abs(reponse)
correct = 1
```
