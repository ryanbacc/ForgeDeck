---
schema_version: 0
id: vac-fl-003
type: qcm
domaine: vibroacoustique
sous_domaine: fluide-lourd
notions: [4]
niveau: 2
statut: brouillon
symboles: {rho: fluide, c: son, S: aire, k: onde, a: rayon, m_a: totale}
tags: [impédance de rayonnement, masse ajoutée, résistance de rayonnement]
widget: piston
graphe: {y: 16/(3*pi*x), x: [x, 0.01, 0.5, ka, log], axe: [masse / rayonnement, log], en: 0.1}
choix:
  - texte: Surtout réactive, de type masse
    detail: Im ≫ Re
    correct: true
  - texte: Surtout résistive, égale à ρcS
    pourquoi: "La partie réelle atteint ρcS seulement pour ka ≫ 1. Ici ka = 0,1."
  - texte: Surtout réactive, de type raideur
    pourquoi: "Un fluide extérieur infini ne se comprime pas autour d'une petite source : il agit comme une masse."
  - texte: Nulle, le piston ne rayonne pas sous ka = 1
    pourquoi: "Il rayonne, mais faiblement : la partie réelle varie en (ka)²."
---

## Enonce

Un piston circulaire de rayon $a$, monté dans un baffle rigide, vibre dans l'eau. À la fréquence étudiée, $ka = 0{,}1$.

## Question

Comment est son impédance de rayonnement ?

## Formule

$$\frac{Z_r}{\rho c S} \approx \frac{(ka)^2}{2} + j\,\frac{8\,ka}{3\pi}$$

## Explication

Partie réelle : $(ka)^2/2 = 0{,}005$. Partie imaginaire : $8ka/(3\pi) = 0{,}085$, environ 17 fois plus.

La partie imaginaire vaut $j\omega m_a$ : c'est la masse ajoutée, $m_a = 8\rho a^3/3$. La partie réelle donne la puissance rayonnée.

Dans l'eau, $\rho$ est 830 fois celui de l'air. La masse ajoutée devient comparable à la masse de la structure.

## En pratique

En basse fréquence, une structure immergée « porte » surtout son eau : les fréquences baissent. Elle rayonne peu, mais l'énergie rayonnée amortit aussi les modes.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.
