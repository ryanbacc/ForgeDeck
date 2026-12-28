---
schema_version: 0
id: mec-rdm-010
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [3]
niveau: 1
statut: brouillon
symboles: {A: section, d: axes}
cours: cours-rdm
tags: [profilé en I, moment quadratique, Huygens]
schema: [section, plein, pleine, i, en I]
graphe: {y: 1+12*d**2, x: [d, 0, 3, distance à l'axe / épaisseur], axe: inertie (× au centre), en: 0}
choix:
  - texte: L'acier d'un profilé en I est plus résistant
    pourquoi: Le matériau est le même. Seule la forme change.
  - texte: Le profilé en I a un meilleur coefficient de Poisson
    pourquoi: Le coefficient de Poisson dépend du matériau, pas de la forme.
  - texte: Le profilé en I a plus de section
    pourquoi: Les deux poutres ont la même masse, donc la même aire.
  - texte: Le profilé en I place la matière loin de l'axe neutre
    detail: terme A d² de Huygens
    correct: true
---

## Enonce

Deux poutres en acier ont la même masse par mètre et la même hauteur. L'une a une section rectangulaire pleine. L'autre est un profilé en I.

## Question

Pourquoi le profilé en I est-il beaucoup plus raide en flexion ?

## Formule

$$I_\Delta = I_G + A\,d^2$$

## Explication

En flexion, la contrainte et la déformation croissent avec la distance à l'axe neutre. La matière proche de l'axe travaille peu. Le théorème de Huygens le montre : chaque semelle contribue par $A\,d^2$, avec $d$ sa distance à l'axe. Le profilé en I met presque toute sa matière dans les semelles, loin de l'axe. L'âme sert surtout à reprendre l'effort tranchant et à tenir les semelles écartées.

## En pratique

Même idée pour un tube : à masse égale, un tube est bien plus raide en flexion et en torsion qu'une barre pleine. Les os et les tiges des plantes sont creux pour cette raison.

## Reference

M. F. Ashby, *Materials Selection in Mechanical Design*, Butterworth-Heinemann.
