---
schema_version: 0
id: vib-rot-004
type: qcm
domaine: vibrations
sous_domaine: rotors
notions: [3]
niveau: 2
statut: brouillon
symboles: {Omega: rotation}
cours: cours-rotors
tags: [effet gyroscopique, Campbell, précession directe et rétrograde]
schema: [rotor, palier, "", palier, disque]
choix:
  - texte: L'assouplissement centrifuge de l'arbre
    pourquoi: "Cet effet existe pour les aubes, et il raidit plutôt. Il ne sépare pas un mode en deux."
  - texte: L'anisotropie des paliers
    pourquoi: "Elle sépare les modes même à l'arrêt, en deux directions. Ici les fréquences sont confondues à vitesse nulle."
  - texte: L'effet gyroscopique du disque
    detail: directe ↗, rétrograde ↘
    correct: true
  - texte: L'amortissement interne de l'arbre
    pourquoi: "Il peut déstabiliser la précession directe au-dessus de la critique, mais il ne sépare pas les fréquences."
---

## Enonce

Un rotor porte un disque en porte-à-faux, sur paliers isotropes. Sur le diagramme de Campbell, le premier mode de flexion a une seule fréquence à l'arrêt. Quand la vitesse monte, il se sépare en deux branches : l'une monte, l'autre descend.

## Question

Quel phénomène cause cette séparation ?

## Explication

Le disque bascule pendant la flexion. En rotation, ce basculement crée un moment gyroscopique, proportionnel à $\Omega$.

En précession directe, ce moment raidit le mode : la fréquence monte. En précession rétrograde, il l'assouplit : la fréquence baisse.

Les vitesses critiques se lisent aux croisements des branches avec la droite $1\times$. Un balourd excite surtout la précession directe.

## En pratique

Un disque en porte-à-faux (hélice, roue de pompe) a un fort effet gyroscopique. Un modèle sans gyroscopie se trompe sur les vitesses critiques.

## Reference

Lalanne, Ferraris, *Rotordynamics Prediction in Engineering*, 2e éd.
