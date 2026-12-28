---
schema_version: 0
id: mec-rdm-003
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [3]
niveau: 1
statut: brouillon
symboles: {I: quadratique, b: largeur, h: hauteur, E: young, d: axes}
cours: cours-rdm
tags: [moment quadratique, raideur en flexion, hauteur de section]
schema: [section, chant, hauteur h, demi, h / 2]
graphe: {y: 100*h**3, x: [h, 0.25, 2, hauteur (× départ)], axe: raideur (%), en: 1}
choix:
  - texte: Divisée par 8
    correct: true
  - texte: Divisée par 2
    pourquoi: "Ce serait vrai pour la largeur b, qui intervient à la puissance 1."
  - texte: Divisée par 4
    pourquoi: "La hauteur intervient au cube dans I = bh³/12."
  - texte: Divisée par 16
    pourquoi: "C'est la puissance 4, valable pour le diamètre d'un arbre plein."
---

## Enonce

Une poutre rectangulaire fléchit dans le sens de sa hauteur $h$. On divise $h$ par 2, à largeur égale. Même chargement, même portée.

## Question

Comment varie la raideur en flexion $EI$ ?

## Formule

$$I = \frac{b h^3}{12}$$

## Explication

$I$ varie comme $h^3$ : diviser $h$ par 2 divise $I$ par 8. La flèche est multipliée par 8.

La masse, elle, n'est divisée que par 2. C'est pourquoi on donne de la hauteur aux poutres, et qu'on utilise des profilés en I.

## En pratique

Une tôle raidie par des nervures gagne beaucoup de raideur pour peu de masse. Huygens montre pourquoi : la matière loin de l'axe neutre compte en $d^2$.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.
