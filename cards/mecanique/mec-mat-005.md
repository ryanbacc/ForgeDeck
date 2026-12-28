---
schema_version: 0
id: mec-mat-005
type: qcm
domaine: mecanique
sous_domaine: materiaux
notions: [3]
niveau: 2
statut: brouillon
symboles: {sigma: contrainte, E: young, alpha: dilatation, A: section, L: longueur}
cours: cours-materiaux
tags: [contrainte thermique, longueur, dilatation empêchée]
schema: [poutre, encastre-encastre, aucune, barre chauffée de ΔT, longueur L]
graphe: {y: E*1000*12e-6*T, x: [T, 0, 100, échauffement (°C)], p: [E, 70, 210, 210, module E (GPa)], axe: contrainte (MPa), en: 50}
choix:
  - texte: Elle double
    pourquoi: "L'allongement libre double, mais la déformation α ΔT, elle, ne change pas."
  - texte: Elle reste la même
    correct: true
  - texte: Elle est divisée par 2
    pourquoi: "La raideur de la barre est divisée par 2, mais l'allongement à compenser double. Les deux effets se compensent."
  - texte: Elle est multipliée par 4
    pourquoi: "Aucune grandeur n'intervient ici au carré de la longueur, sauf pour le flambement."
---

## Enonce

Une barre est bloquée entre deux appuis rigides et chauffée de $\Delta T$. On refait l'essai avec une barre identique, mais deux fois plus longue. On néglige le flambement.

## Question

Comment varie la contrainte d'origine thermique ?

## Formule

$$\sigma = E\,\alpha\,\Delta T$$

## Explication

La contrainte dépend de la déformation empêchée, $\alpha\,\Delta T$. Celle-ci ne dépend pas de la longueur.

L'allongement libre double, mais la raideur $EA/L$ est divisée par 2. L'effort et la contrainte restent les mêmes.

## En pratique

En revanche, la barre longue flambe plus tôt : la charge d'Euler varie en $1/L^2$. Pour une longue tuyauterie, le flambement thermique devient le vrai risque.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.
