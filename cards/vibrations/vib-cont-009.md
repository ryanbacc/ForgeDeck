---
schema_version: 0
id: vib-cont-009
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [1]
niveau: 2
statut: brouillon
symboles: {h: epaisseur}
cours: cours-continus
tags: [Timoshenko, Euler-Bernoulli, cisaillement, inertie de rotation]
choix:
  - texte: Une fréquence trop basse
    pourquoi: "Les deux effets oubliés ajoutent de la souplesse et de l'inertie. Les retirer rend le modèle trop raide, donc trop haut en fréquence."
  - texte: Une fréquence trop haute
    correct: true
  - texte: La même fréquence, car le modèle de Timoshenko ne change que les contraintes
    pourquoi: "Le cisaillement et l'inertie de rotation changent la relation de dispersion, donc les fréquences propres."
  - texte: Une fréquence trop haute, car il néglige l'amortissement
    pourquoi: "Aucun des deux modèles ne contient d'amortissement. La différence vient de la déformation de cisaillement et de l'inertie de rotation."
---

## Enonce

Une poutre en acier a une hauteur $h = 0{,}2\,\mathrm{m}$. On calcule un de ses modes de flexion élevés : la longueur d'onde de flexion vaut environ $1\,\mathrm{m}$, soit $5h$.

## Question

Que donne le modèle d'Euler-Bernoulli pour ce mode, par rapport au modèle de Timoshenko ?

## Formule

$$\text{E-B valable si } \lambda_B \gtrsim 10\,h$$

## Explication

Euler-Bernoulli suppose que les sections restent droites et normales à la fibre neutre. Il néglige la déformation de cisaillement et l'inertie de rotation des sections.

Le cisaillement ajoute de la souplesse. L'inertie de rotation ajoute de l'inertie. Les deux baissent la fréquence. Euler-Bernoulli surestime donc la fréquence, et l'écart croît quand $\lambda_B/h$ diminue.

Ici, $\lambda_B \approx 5h$ : l'écart dépasse quelques pour cent. Le modèle de Timoshenko est nécessaire.

## En pratique

En éléments finis, les éléments de poutre « Timoshenko » sont le choix par défaut pour les poutres épaisses et les modes élevés. Pour les plaques, le même rôle revient à la théorie de Mindlin.

## Reference

S. Timoshenko, D. H. Young, W. Weaver, *Vibration Problems in Engineering*, Wiley.
