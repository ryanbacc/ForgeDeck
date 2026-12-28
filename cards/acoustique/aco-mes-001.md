---
schema_version: 0
id: aco-mes-001
type: qcm
domaine: acoustique
sous_domaine: mesure
notions: [1]
niveau: 1
statut: brouillon
symboles: {lambda: onde}
cours: cours-mesure
tags: [microphone, champ libre, incidence]
schema: [source, équipement, micro, 1 m]
choix:
  - texte: Un micro à incidence aléatoire (champ diffus)
    pourquoi: "Il est corrigé pour des ondes venant de toutes les directions, comme en salle réverbérante."
  - texte: Un micro de pression, membrane face à la source
    pourquoi: "Face à la source, la membrane subit une surpression due à la réflexion sur le micro. Sans correction, on surestime en haute fréquence."
  - texte: Un micro de champ libre, pointé vers la source
    correct: true
  - texte: Le type n'a pas d'importance avec un micro de 1/2 pouce
    pourquoi: "Au-dessus de quelques kHz, un micro de 1/2 pouce n'est plus petit devant λ. L'écart entre types atteint plusieurs dB."
---

## Enonce

On mesure en chambre anéchoïque le bruit d'un équipement jusqu'à $16\,\mathrm{kHz}$. Le micro est à $1\,\mathrm{m}$, dans l'axe de la source.

## Question

Quel microphone choisir, et comment l'orienter ?

## Explication

Le micro perturbe le champ qu'il mesure. Sur la membrane, la pression dépasse celle du champ sans micro quand $\lambda$ devient comparable à son diamètre.

Un micro de champ libre a une réponse corrigée pour compenser cet effet à 0°. Il donne la pression du champ non perturbé, à condition de le pointer vers la source.

## En pratique

Un micro de champ libre pointé à 90° de la source, ou un micro diffus utilisé à 0°, donne quelques dB d'erreur à $10\,\mathrm{kHz}$.

## Reference

Brüel & Kjær, *Microphone Handbook*.
