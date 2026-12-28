---
schema_version: 0
id: mec-stab-004
type: qcm
domaine: mecanique
sous_domaine: stabilite
notions: [3]
niveau: 2
statut: brouillon
symboles: {k: voilement, E: young, nu: poisson, t: epaisseur, b: largeur}
cours: cours-stabilite
tags: [voilement, plaque mince, épaisseur]
graphe: {y: r**2, x: [r, 0.5, 3, épaisseur (× départ)], axe: contrainte critique (×), en: 1}
choix:
  - texte: Multipliée par 8
    pourquoi: "C'est l'effort critique par unité de largeur, σ t, qui varie en t³. La contrainte varie en t²."
  - texte: Multipliée par 4
    correct: true
  - texte: Multipliée par 2
    pourquoi: "La rigidité de flexion D varie en t³ ; la contrainte critique varie donc en t², pas en t."
  - texte: Inchangée
    pourquoi: "Le voilement dépend fortement de l'épaisseur, par la rigidité de flexion de la plaque."
---

## Enonce

Un panneau de bordé, appuyé sur ses quatre bords, est comprimé dans son plan. On double son épaisseur $t$. La largeur $b$ entre raidisseurs ne change pas.

## Question

Comment varie la contrainte critique de voilement ?

## Formule

$$\sigma_\mathrm{cr} = k\,\frac{\pi^2 E}{12(1-\nu^2)}\left(\frac{t}{b}\right)^2$$

## Explication

La contrainte critique varie comme $(t/b)^2$. Doubler $t$ la multiplie par 4.

Piège : l'effort critique par unité de largeur vaut $\sigma_\mathrm{cr}\,t$. Il varie en $t^3$, donc il est multiplié par 8.

## En pratique

Ajouter un raidisseur au milieu divise $b$ par 2 : même gain de 4 sur la contrainte, pour beaucoup moins de matière qu'un bordé deux fois plus épais.

## Reference

Timoshenko, Gere, *Theory of Elastic Stability*.
