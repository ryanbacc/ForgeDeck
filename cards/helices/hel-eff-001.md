---
schema_version: 0
id: hel-eff-001
type: qcm
domaine: helices
sous_domaine: efforts-instationnaires
notions: [2]
niveau: 2
statut: brouillon
symboles: {p: pression, t: temps, rho: fluide, r: distance}
cours: cours-efforts-instationnaires
tags: [pression sur la coque, hull pressure, cavitation de poche]
schema: [helice, coque, hélice, pic de sillage]
choix:
  - texte: Elles baissent, car la poche décharge la pale
    pourquoi: "La perte de portance est faible. L'effet de volume de la poche domine."
  - texte: Elles changent peu, car la charge moyenne reste la même
    pourquoi: "Ce n'est pas la charge moyenne qui compte, mais la variation de volume de la poche."
  - texte: Elles augmentent fortement, d'un facteur de l'ordre de 5 à 10
    correct: true
  - texte: Elles n'augmentent qu'en haute fréquence, au-dessus de 1 kHz
    pourquoi: "La hausse touche surtout la fréquence de pale et ses premières harmoniques."
---

## Enonce

Un navire à hélice unique navigue d'abord sans cavitation. En accélérant, une poche de cavitation apparaît sur le dos des pales à chaque passage dans le pic de sillage, en haut.

## Question

Comment évoluent les pressions sur la coque au-dessus de l'hélice, à la fréquence de pale ?

## Formule

$$p(t) \approx \frac{\rho}{4\pi r}\,\ddot V_c(t)$$

## Explication

La poche grossit puis se résorbe à chaque tour. Sa variation de volume $V_c$ agit comme un monopôle. Ce terme dépasse de loin les termes d'épaisseur et de charge. Les pressions sur la coque montent d'un facteur 5 à 10 à la fréquence de pale et à ses harmoniques.

## En pratique

Les critères de vibration à bord se jouent souvent sur ce point. On agit sur le jeu entre bout de pale et coque, le dévers et le déchargement du bout.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
