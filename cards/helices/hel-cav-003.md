---
schema_version: 0
id: hel-cav-003
type: qcm
domaine: helices
sous_domaine: cavitation
notions: [4]
niveau: 2
statut: brouillon
symboles: {Delta L: niveau}
cours: cours-cavitation
tags: [bruit de cavitation, vitesse critique, large bande]
choix:
  - texte: Le bruit large bande monte brusquement, surtout en haute fréquence
    correct: true
  - texte: Seules les raies de passage de pale augmentent
    pourquoi: "La cavitation agit d'abord sur le large bande. Les raies changent peu à l'inception."
  - texte: Le spectre baisse, car les bulles absorbent le son
    pourquoi: "L'implosion des bulles est une source très efficace : le bruit augmente."
  - texte: Rien ne change avant l'érosion des pales
    pourquoi: "L'effet acoustique précède largement l'érosion."
---

## Enonce

On mesure le bruit rayonné d'un sous-marin en augmentant sa vitesse. À une certaine vitesse, la cavitation apparaît sur l'hélice.

## Question

Comment évolue le spectre rayonné au passage de cette vitesse ?

## Formule

$$\Delta L \approx 10 \text{ à } 20\,\mathrm{dB}$$

## Explication

L'implosion des bulles crée des impulsions brèves et violentes. Leur spectre est large, de quelques centaines de Hz à plus de 100 kHz.

Le niveau large bande saute de 10 à 20 dB en quelques nœuds. La cavitation domine alors toutes les autres sources.

## En pratique

On parle de vitesse critique de cavitation. Elle croît avec l'immersion : plonger plus profond permet d'aller plus vite sans être entendu.

## Reference

Ross, *Mechanics of Underwater Noise*.
