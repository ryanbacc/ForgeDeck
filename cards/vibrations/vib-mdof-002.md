---
schema_version: 0
id: vib-mdof-002
type: qcm
domaine: vibrations
sous_domaine: mdof
notions: [2]
niveau: 2
statut: brouillon
symboles: {K: matrice, M: matrice, omega_1: premier}
cours: cours-mdof
tags: [orthogonalité, modes propres, masse modale]
choix:
  - texte: '$\varphi_1^T M \varphi_2 = 0$'
    correct: true
  - texte: '$\varphi_1^T \varphi_2 = 0$'
    pourquoi: "Faux en général. C'est vrai seulement si M est proportionnelle à l'identité."
  - texte: '$\varphi_1^T M \varphi_1 = 1$'
    pourquoi: "Cela dépend de la normalisation choisie. Ce n'est pas une propriété du système."
  - texte: '$\varphi_1^T K \varphi_2 = \omega_1^2$'
    pourquoi: "Le produit croisé par K est nul, comme celui par M."
---

## Enonce

Un système non amorti a une matrice de masse $M$ pleine et une matrice de raideur $K$. On note $\varphi_1$ et $\varphi_2$ deux modes propres de fréquences distinctes.

## Question

Quelle relation est toujours vraie ?

## Formule

$$K\varphi_i = \omega_i^2 M\varphi_i$$

## Explication

On multiplie l'équation du mode 1 par $\varphi_2^T$, et celle du mode 2 par $\varphi_1^T$. Par symétrie de $K$ et $M$, la différence donne $(\omega_1^2 - \omega_2^2)\,\varphi_1^T M \varphi_2 = 0$.

Comme $\omega_1 \ne \omega_2$, le produit par $M$ est nul. Le produit par $K$ l'est donc aussi.

## En pratique

Le critère MAC compare des formes modales sans $M$. Il ne vaut donc pas zéro entre deux modes distincts d'un modèle à masse non uniforme.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
