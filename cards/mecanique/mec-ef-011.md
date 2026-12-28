---
schema_version: 0
id: mec-ef-011
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [8]
niveau: 2
statut: brouillon
symboles: {h: maille, L: longueur}
cours: cours-ef-elements
tags: [poutre, Timoshenko, Euler-Bernoulli, cisaillement]
graphe: {y: 312/r**2, x: [r, 2, 20, portée / hauteur], axe: [cisaillement (% flexion), 0, 80], en: 3}
choix:
  - texte: Euler-Bernoulli, car il est plus précis
    pourquoi: Il néglige le cisaillement. Pour une poutre courte ou des modes élevés, il surestime la raideur.
  - texte: Timoshenko, car le cisaillement n'est plus négligeable
    detail: portée ≈ 3 hauteurs
    correct: true
  - texte: Les deux donnent le même résultat à moins de 0,1 %
    pourquoi: Pour une portée de 3 hauteurs, le cisaillement ajoute environ 9 % à la flèche d'une console.
---

## Enonce

On modélise une poutre en acier épaisse : portée environ 3 fois sa hauteur. On veut sa flèche et ses premiers modes de flexion.

## Question

Quel élément de poutre choisir ?

## Explication

L'élément d'Euler-Bernoulli suppose que les sections restent perpendiculaires à la fibre neutre. Il néglige la déformation de cisaillement et l'inertie de rotation. Ces effets croissent comme $(h/L)^2$. Pour une console rectangulaire en acier, le cisaillement ajoute environ $0{,}8\,(h/L)^2$ à la flèche : 3 % pour $L = 5h$, 9 % pour $L = 3h$. Pour les modes, c'est la longueur d'onde qui compte : les modes élevés sont plus touchés que le premier.

## En pratique

Les éléments de poutre de la plupart des logiciels sont de type Timoshenko par défaut. Vérifier l'option : certains demandent un coefficient de cisaillement de la section.

## Reference

S. Timoshenko, D. H. Young, W. Weaver, *Vibration Problems in Engineering*, Wiley.
