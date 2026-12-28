---
schema_version: 0
id: vac-num-004
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [4]
niveau: 2
statut: brouillon
symboles: {K: matrice, M: matrice, C: couplage, rho: fluide, H: fluide, Q: fluide}
cours: cours-simulation
tags: [couplage fluide-structure, eau, formulation déplacement-pression]
choix:
  - texte: Le fluide lourd modifie fortement les modes de la structure
    correct: true
  - texte: Le couplage rend le calcul plus rapide
    pourquoi: "Le couplage ajoute des inconnues et casse la symétrie : le calcul est plus lourd."
  - texte: La structure est plus raide dans l'eau
    pourquoi: "L'eau agit surtout comme une masse ajoutée : les fréquences baissent."
  - texte: L'eau ne rayonne pas
    pourquoi: "L'eau rayonne très bien. C'est justement ce qu'on veut calculer."
---

## Enonce

On veut calculer le bruit rayonné dans l'eau par une coque excitée par une machine. Un collègue propose de calculer d'abord la vibration de la coque seule (dans le vide), puis le rayonnement à partir de cette vibration.

## Question

Pourquoi cette méthode découplée est-elle fausse dans l'eau ?

## Formule

$$\begin{pmatrix} K - \omega^2 M & -C \\ \omega^2\rho C^T & H - \omega^2 Q \end{pmatrix}$$

## Explication

Dans l'eau, la masse ajoutée et l'amortissement de rayonnement sont du même ordre que la masse de la coque. Les fréquences propres baissent de 30 à 50 % et les formes changent.

Il faut résoudre le système couplé déplacement-pression, non symétrique. Dans l'air, le découplage est souvent acceptable.

## En pratique

Pour un premier ordre de grandeur, ajoute une masse ajoutée estimée à la structure. Le calcul couplé reste nécessaire pour le niveau rayonné.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.
