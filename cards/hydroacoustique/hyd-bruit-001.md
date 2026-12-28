---
schema_version: 0
id: hyd-bruit-001
type: qcm
domaine: hydroacoustique
sous_domaine: bruit
notions: [1]
niveau: 1
statut: brouillon
symboles: {f: frequence}
cours: cours-bruit-ambiant
tags: [courbes de Wenz, trafic maritime, bruit ambiant]
schema: [mer, '?', hydrophone]
choix:
  - texte: Le vent et l'état de mer
    pourquoi: "Ils dominent surtout de 500 Hz à quelques dizaines de kHz."
  - texte: L'agitation thermique
    pourquoi: "Elle ne domine qu'au-dessus de 50 à 100 kHz."
  - texte: Le trafic maritime lointain
    correct: true
  - texte: La turbulence océanique
    pourquoi: "Elle domine sous 10 Hz environ."
---

## Enonce

Un hydrophone est posé en eau profonde, dans une zone de trafic modéré. On analyse le bruit ambiant vers $50\,\mathrm{Hz}$. Mer calme.

## Question

Quelle source domine le bruit ambiant à cette fréquence ?

## Formule

$$10\,\mathrm{Hz} < f < 200\,\mathrm{Hz} : \text{trafic}$$

## Explication

Les courbes de Wenz classent les sources par bande. Entre 10 et 200 Hz environ, le bruit des navires lointains domine. Ce bruit se propage loin, car l'absorption est très faible en basse fréquence. Le vent ne domine qu'au-dessus de quelques centaines de hertz. L'agitation thermique n'apparaît qu'en très haute fréquence.

## En pratique

Les sonars passifs basse fréquence voient leur portée liée au trafic de la zone. Le même système porte plus loin en zone peu fréquentée.

## Reference

Wenz, « Acoustic Ambient Noise in the Ocean: Spectra and Sources », *J. Acoust. Soc. Am.*, 1962.
