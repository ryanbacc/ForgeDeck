---
schema_version: 0
id: hyd-tl-003
type: qcm
domaine: hydroacoustique
sous_domaine: pertes
notions: [3]
niveau: 1
statut: brouillon
symboles: {R: reflexion, Z_2: milieu, Z_1: milieu}
cours: cours-propagation
tags: [surface libre, coefficient de réflexion, paroi molle]
schema: [interface, air, eau, '', bas]
graphe: {y: (z-1)/(z+1), x: [z, 0.0001, 10000, impédance 2 / impédance 1, log], axe: coefficient R, en: 0.0003}
choix:
  - texte: '−1'
    correct: true
  - texte: '+1'
    pourquoi: "C'est le cas d'une paroi rigide : la vitesse s'annule, pas la pression."
  - texte: '0'
    pourquoi: "La surface réfléchit presque toute l'énergie : elle n'absorbe pas."
  - texte: Environ −0,5
    pourquoi: "Calme et plane, la surface réfléchit tout. Seule la rugosité réduit |R|."
---

## Enonce

Une onde plane se propage dans l'eau et frappe la surface de la mer. La surface est calme. L'air au-dessus a une impédance environ 3600 fois plus faible que l'eau.

## Question

Que vaut le coefficient de réflexion en pression ?

## Formule

$$R = \frac{Z_2 - Z_1}{Z_2 + Z_1} \approx -1$$

## Explication

$Z_\mathrm{air} \ll Z_\mathrm{eau}$ : la surface est une paroi molle. La pression s'y annule. L'onde réfléchie a la même amplitude, en opposition de phase.

Il n'y a pas de perte d'énergie, mais l'inversion de signe crée des interférences : c'est le dipôle de Lloyd.

## En pratique

Une source proche de la surface rayonne mal vers l'horizontale en basse fréquence. Son image, en opposition, l'annule.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.
