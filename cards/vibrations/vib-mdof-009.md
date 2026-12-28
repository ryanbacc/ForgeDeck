---
schema_version: 0
id: vib-mdof-009
type: qcm
domaine: vibrations
sous_domaine: mdof
notions: [1]
niveau: 1
statut: brouillon
symboles: {K: matrice, M: matrice, phi_i: mode}
cours: cours-mdof
tags: [compréhension, mode propre, déformée modale]
choix:
  - texte: Une forme de vibration où tous les points oscillent à la même fréquence, en phase ou en opposition
    correct: true
  - texte: La forme que prend la structure sous une charge statique
    pourquoi: C'est la déformée statique. Elle dépend de la charge. Un mode est une propriété de la structure seule.
  - texte: La réponse de la structure à une force à n'importe quelle fréquence
    pourquoi: La réponse forcée est une **somme** de modes. Elle n'est proche d'un seul mode qu'au voisinage de sa fréquence.
  - texte: La vibration la plus forte mesurée sur la structure
    pourquoi: Ce que l'on mesure dépend de l'excitation. Un mode existe même s'il n'est pas excité.
---

## Enonce

Une poutre a plusieurs modes propres.

## Question

Qu'est-ce qu'un mode propre ?

## Formule

$$\left(K - \omega_i^2 M\right)\phi_i = 0$$

## Explication

Un mode est un couple fréquence propre $\omega_i$ - déformée $\phi_i$. Lâchée dans cette forme, la structure non amortie vibre seule, à $\omega_i$, sans changer de forme. Tous les points passent par zéro en même temps. Il dépend seulement des matrices de masse $M$ et de raideur $K$, pas de l'excitation.

## En pratique

On décrit une réponse complexe comme une somme de quelques modes : c'est la base de l'analyse modale et de la superposition modale.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
