---
schema_version: 0
id: vac-sea-001
type: qcm
domaine: vibroacoustique
sous_domaine: sea
notions: [1, 4]
niveau: 1
statut: brouillon
cours: cours-sea
tags: [hypothèses SEA, recouvrement modal, basse fréquence]
choix:
  - texte: Elle est fiable, car elle repose sur un bilan d'énergie exact
    pourquoi: "Le bilan est exact en moyenne d'ensemble. Avec moins d'un mode par bande, un système réel s'en écarte fortement."
  - texte: Elle est peu fiable, car la bande contient trop peu de modes
    correct: true
  - texte: Elle est fiable si l'amortissement est très faible
    pourquoi: "Un amortissement faible rend la réponse encore plus dépendante de la position de chaque mode."
  - texte: Elle est peu fiable, car le couplage est trop faible
    pourquoi: "Un couplage faible est justement une hypothèse de la SEA."
---

## Enonce

On prédit par SEA la vibration d'un panneau dans la bande de tiers d'octave à $63\,\mathrm{Hz}$. La bande contient en moyenne 0,8 mode de ce panneau.

## Question

Que penser de cette prédiction ?

## Explication

La SEA suppose plusieurs modes par bande. Elle donne alors une moyenne d'ensemble, avec une dispersion faible.

Avec moins d'un mode, la réponse dépend de la position exacte d'un mode dans la bande. L'écart entre deux panneaux « identiques » peut dépasser 10 dB.

## En pratique

En basse fréquence, on passe aux éléments finis. Les méthodes hybrides (éléments finis + SEA) traitent les cas mixtes.

## Reference

Lyon, DeJong, *Theory and Application of Statistical Energy Analysis*, 2e éd.
