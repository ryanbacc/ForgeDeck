---
schema_version: 0
id: mec-ener-004
type: qcm
domaine: mecanique
sous_domaine: energie
notions: [2]
niveau: 1
statut: brouillon
symboles: {h: hyperstatisme}
cours: cours-energie
tags: [degré d'hyperstatisme, poutre continue, appuis]
schema: [poutre, quatre-appuis, aucune, 'un appui articulé, trois à rouleau']
choix:
  - texte: "1"
    pourquoi: "Ce serait le cas de trois appuis : 4 inconnues moins 3 équations."
  - texte: "2"
    correct: true
  - texte: "3"
    pourquoi: "On a compté 6 inconnues. Un appui simple n'apporte qu'une réaction verticale."
  - texte: "0"
    pourquoi: "Une poutre sur deux appuis est isostatique. Chaque appui en plus ajoute une inconnue."
---

## Enonce

Une poutre continue, dans un plan, repose sur quatre appuis : une articulation à gauche et trois appuis simples à rouleau.

## Question

Quel est son degré d'hyperstatisme ?

## Formule

$$h = n_\mathrm{inconnues} - 3$$

## Explication

L'articulation donne 2 réactions. Chaque rouleau en donne 1. Total : 5 inconnues.

La statique plane fournit 3 équations. Degré d'hyperstatisme : $5 - 3 = 2$.

Il faut donc 2 équations de compatibilité : flèche nulle à deux appuis intermédiaires.

## En pratique

Une ligne d'arbres sur plusieurs paliers est hyperstatique. Les réactions dépendent alors de l'alignement des paliers, pas seulement des charges.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.
