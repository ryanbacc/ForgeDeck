---
schema_version: 0
id: vac-coq-003
type: qcm
domaine: vibroacoustique
sous_domaine: coques
notions: [2]
niveau: 2
statut: brouillon
symboles: {f_r: anneau, a: rayon}
cours: cours-coques
tags: [fréquence d'anneau, isolation, creux de transmission]
graphe: {y: c/(2*pi*a), x: [a, 0.05, 5, rayon (m), log], p: [c, 1500, 5500, 5400, célérité dans la paroi (m/s)], axe: [fréquence d'anneau (Hz), log], en: 1}
choix:
  - texte: À la fréquence de coïncidence seulement
    pourquoi: "Ce creux existe aussi, mais une coque en a un second, propre à la courbure."
  - texte: À la fréquence du premier mode de la coque
    pourquoi: "Un premier mode isolé produit un pic étroit, pas le creux large observé."
  - texte: À la fréquence d'anneau
    correct: true
  - texte: À la résonance masse-air-masse
    pourquoi: "Elle concerne une paroi double. La coque est ici simple."
---

## Enonce

On mesure l'indice d'affaiblissement d'un tuyau à paroi simple, de rayon $a$. Outre le creux de coïncidence, on voit un second creux large, plus bas en fréquence.

## Question

À quelle fréquence se trouve ce second creux ?

## Formule

$$f_r = \frac{c_L}{2\pi a}$$

## Explication

À la fréquence d'anneau, les ondes de membrane font le tour de la coque en une période. Beaucoup de modes se regroupent près de $f_r$ et la coque répond fortement.

Elle rayonne alors bien, et l'isolation chute. Sous $f_r$, la courbure raidit la paroi et modifie fortement l'isolation par rapport à une plaque plane.

## En pratique

Pour les gaines et tuyauteries industrielles, la fréquence d'anneau tombe souvent dans la bande des bruits de soufflage. On la vérifie avant de choisir l'épaisseur.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.
