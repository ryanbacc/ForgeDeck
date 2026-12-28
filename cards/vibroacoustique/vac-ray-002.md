---
schema_version: 0
id: vac-ray-002
type: qcm
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [3]
niveau: 2
statut: brouillon
symboles: {f: frequence, f_c: coincidence}
cours: cours-rayonnement
tags: [court-circuit acoustique, modes de coin, modes de bord]
graphe: {y: sqrt(1/r), x: [r, 0.05, 4, fréquence / fréq. critique, log], axe: 'nombre d’onde : plaque / air', en: 0.25}
choix:
  - texte: Par ses coins, puis ses bords
    correct: true
  - texte: Par sa zone centrale
    pourquoi: "Au centre, les zones en opposition de phase se compensent."
  - texte: Uniformément sur toute sa surface
    pourquoi: "C'est le comportement au-dessus de f_c, pas en dessous."
  - texte: Elle ne rayonne pas du tout
    pourquoi: "La compensation est incomplète aux frontières : il reste un rayonnement."
---

## Enonce

Une plaque rectangulaire bafflée vibre sur un mode résonant. La fréquence est bien inférieure à la fréquence critique.

## Question

Par où la plaque rayonne-t-elle surtout ?

## Formule

$$k_f > k_0 \quad (f < f_c)$$

## Explication

L'onde de flexion est plus courte que l'onde acoustique. Les cellules voisines, en opposition de phase, échangent du fluide sans rayonner : c'est le court-circuit acoustique.

Près des bords, une partie des cellules n'a pas de voisine pour la compenser. Aux coins, la compensation manque dans deux directions. Les modes de coin rayonnent donc encore plus mal que les modes de bord, mais ils dominent en très basse fréquence.

## En pratique

Sous $f_c$, fixer ou amortir les bords d'un panneau agit sur le rayonnement. Le centre compte peu.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.
