---
schema_version: 0
id: hel-eff-003
type: qcm
domaine: helices
sous_domaine: efforts-instationnaires
notions: [4]
niveau: 2
statut: brouillon
symboles: {Z: pales, 'n': rotation}
cours: cours-efforts-instationnaires
tags: [ligne d'arbres, butée, résonance axiale, resonance changer]
schema: [helice, coque, hélice, sillage]
choix:
  - texte: Rigidifier les paliers transverses
    pourquoi: "Le mode en cause est axial : les paliers transverses ne le touchent pas."
  - texte: Mieux équilibrer l'hélice
    pourquoi: "Le balourd agit à la fréquence de rotation, pas à la fréquence de pale."
  - texte: Décaler la résonance axiale ou ajouter un résonateur sur la butée
    correct: true
  - texte: Augmenter le rapport de surface des pales
    pourquoi: "Ce levier agit sur la cavitation, pas sur la fluctuation de poussée transmise."
---

## Enonce

Sur un sous-marin, une raie forte apparaît à la fréquence de pale dans le bruit rayonné. Elle est proche de la résonance axiale du système ligne d'arbres, butée et coque.

## Question

Quel remède agit sur la cause de cette raie ?

## Formule

$$f_\mathrm{pale} = Z\,n \approx f_\mathrm{axiale}$$

## Explication

La poussée fluctuante passe par l'arbre et la butée. Près de la résonance axiale, la force transmise à la coque est amplifiée. La coque rayonne alors fort à cette fréquence. Changer la raideur de la butée décale la résonance. Un résonateur hydraulique (resonance changer) ajoute raideur et amortissement accordés.

## En pratique

On vérifie dès la conception que la fréquence de pale, sur toute la plage de vitesse, évite cette résonance. Sinon, on prévoit une butée réglable.

## Reference

Ross, *Mechanics of Underwater Noise*, Pergamon.
