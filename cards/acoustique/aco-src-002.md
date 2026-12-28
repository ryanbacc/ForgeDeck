---
schema_version: 0
id: aco-src-002
type: qcm
domaine: acoustique
sous_domaine: sources
notions: [2]
niveau: 1
statut: brouillon
symboles: {Q: directivite}
cours: cours-sources
tags: [facteur de directivité, coin, source image]
graphe: {y: 10*log10(Q), x: [Q, 1, 8, facteur de directivité Q], axe: gain (dB), en: 1}
choix:
  - texte: +3 dB
    pourquoi: "C'est le cas d'une source posée sur un seul plan rigide (Q = 2)."
  - texte: +6 dB
    pourquoi: "C'est le cas d'une arête, à l'intersection de deux plans (Q = 4)."
  - texte: +9 dB
    detail: Q = 8
    correct: true
  - texte: +18 dB
    pourquoi: "Les 8 sources images sont cohérentes, mais on raisonne en puissance rayonnée dans 1/8 d'espace : le gain est 10 log 8."
---

## Enonce

Une petite source omnidirectionnelle, de puissance fixée, est placée dans le coin d'une pièce : à l'intersection de trois plans rigides. On écoute loin d'elle, en champ direct, en basse fréquence.

## Question

Quel gain de niveau de pression obtient-on par rapport au champ libre ?

## Formule

$$DI = 10\log_{10} Q$$

## Explication

Toute la puissance se répartit dans un huitième d'espace. L'intensité est donc 8 fois plus forte : $Q = 8$ et $DI = 9\,\mathrm{dB}$.

Cela suppose une source petite devant la longueur d'onde et proche des parois. Sinon, les sources images interfèrent et le gain varie avec la fréquence.

## En pratique

Un caisson de basses dans un coin donne plus de grave. Une machine placée contre un mur ou dans un angle paraît plus bruyante.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
