---
schema_version: 0
id: hyd-prop-003
type: qcm
domaine: hydroacoustique
sous_domaine: propagation
notions: [2]
niveau: 1
statut: brouillon
symboles: {theta: rasance, c: son}
cours: cours-propagation
tags: [réfraction, gradient de célérité, zone d'ombre]
schema: [mer, source, récepteur]
choix:
  - texte: Vers le fond, avec une zone d'ombre près de la surface au loin
    correct: true
  - texte: Vers la surface, ce qui crée un chenal de surface
    pourquoi: "C'est le cas d'une couche isotherme, où c croît avec la profondeur."
  - texte: Ils restent droits
    pourquoi: "Un gradient de célérité courbe toujours les rayons."
  - texte: Vers la surface, puis ils sont absorbés
    pourquoi: "Les rayons se courbent vers la célérité faible, donc vers le fond ici."
---

## Enonce

En été, l'eau de surface est chaude. La célérité décroît avec la profondeur dans les 100 premiers mètres. Une source est placée à 10 m de profondeur.

## Question

Comment se courbent les rayons émis presque horizontalement ?

## Formule

$$\frac{\cos\theta}{c} = \mathrm{cte}$$

## Explication

En descendant, $c$ diminue. Pour garder $\cos\theta/c$ constant, $\cos\theta$ diminue : le rayon plonge davantage. Les rayons se courbent vers la faible célérité, donc vers le fond.

Aucun rayon direct n'atteint la surface loin de la source : c'est la zone d'ombre.

## En pratique

L'après-midi, un sous-marin sous la thermocline échappe plus facilement à un sonar de coque : c'est l'« effet d'après-midi ».

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.
