---
schema_version: 0
id: aco-perc-003
type: qcm
domaine: acoustique
sous_domaine: perception
notions: [3]
niveau: 2
statut: brouillon
cours: cours-perception
tags: [masquage fréquentiel, asymétrie, membrane basilaire]
choix:
  - texte: Le son à 500 Hz masque mieux le son à 1 kHz
    correct: true
  - texte: Le son à 1 kHz masque mieux le son à 500 Hz
    pourquoi: "C'est l'inverse : l'excitation d'un son s'étend vers les aigus sur la membrane basilaire."
  - texte: Le masquage est symétrique
    pourquoi: "Il est symétrique en basse intensité seulement. Il s'élargit vers les aigus quand le niveau monte."
  - texte: Il n'y a pas de masquage, les sons sont à une octave
    pourquoi: "Une octave n'empêche pas le masquage à fort niveau, surtout vers les aigus."
---

## Enonce

On compare deux situations à $80\,\mathrm{dB}$ : un son pur à $500\,\mathrm{Hz}$ en présence d'un son faible à $1\,\mathrm{kHz}$, puis l'inverse.

## Question

Quelle situation donne le plus fort masquage ?

## Explication

Sur la membrane basilaire, l'excitation d'un son s'étale plus vers les régions des fréquences hautes que vers les basses.

À fort niveau, un son grave masque donc bien un son plus aigu. Un son aigu masque peu un son plus grave.

## En pratique

Les codeurs MP3 et AAC exploitent cette asymétrie. En diagnostic à l'oreille, un fort bruit basse fréquence peut cacher une raie aiguë.

## Reference

Zwicker, Fastl, *Psychoacoustics: Facts and Models*.
