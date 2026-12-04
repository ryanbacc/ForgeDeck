---
schema_version: 0
id: hyd-bruit-003
type: qcm
domaine: hydroacoustique
sous_domaine: bruit
notions: [3]
niveau: 2
statut: brouillon
cours: cours-bruit-ambiant
tags: [bruit propre, bruit d'écoulement, dôme sonar]
choix:
  - texte: La cavitation de l'hélice
    pourquoi: "La cavitation rayonne fort au loin : la bouée verrait la hausse."
  - texte: Le bruit d'écoulement turbulent sur le dôme sonar
    correct: true
  - texte: Une machine tournante plus bruyante à haut régime
    pourquoi: "Une machine rayonne aussi vers la bouée : son niveau monterait."
  - texte: La hausse du bruit ambiant due au vent
    pourquoi: "Le vent ne dépend pas de la vitesse du porteur et toucherait aussi la bouée."
---

## Enonce

Un bâtiment passe de 10 à 18 nœuds. Le niveau reçu sur son antenne de proue monte de 15 dB. Une bouée placée à 1 km mesure son bruit rayonné : il monte à peine.

## Question

Quelle est la cause la plus probable de la hausse sur l'antenne ?

## Formule

$$\text{bruit propre} \ne \text{bruit rayonné}$$

## Explication

Les fluctuations de pression de la couche limite excitent directement les hydrophones. Ce champ est surtout hydrodynamique et convecté : il rayonne mal au loin. Il fait donc partie du bruit propre, pas du bruit rayonné. Il croît fortement avec la vitesse. Les autres causes proposées rayonneraient aussi vers la bouée.

## En pratique

Le dôme, sa forme et son matériau servent à éloigner et filtrer la couche limite. La vitesse d'écoute du sonar est souvent limitée par ce bruit.

## Reference

Ross, *Mechanics of Underwater Noise*, Pergamon.
