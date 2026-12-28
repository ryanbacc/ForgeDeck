---
schema_version: 0
id: mec-rdm-018
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [7]
niveau: 2
statut: brouillon
symboles: {tau: cisaillement, theta: facette, sigma: contrainte}
cours: cours-rdm
tags: [cercle de Mohr, cisaillement maximal, traction simple]
schema: [poutre, libre-libre, traction, contrainte σ]
graphe: {y: s/2*sin(2*a*pi/180), x: [a, 0, 90, angle de la facette (°)], p: [s, 10, 200, 100, traction σ (MPa)], axe: cisaillement (MPa), en: 45}
choix:
  - texte: σ, sur la facette perpendiculaire à l'axe
    pourquoi: Sur cette facette, la contrainte est purement normale. Le cisaillement y est nul.
  - texte: σ/2, sur les facettes à 45° de l'axe
    detail: rayon du cercle de Mohr
    correct: true
  - texte: Nul partout
    pourquoi: Il est nul seulement sur les facettes principales. Le cercle de Mohr a un rayon σ/2.
  - texte: σ/√3, à 30° de l'axe
    pourquoi: √3 vient de von Mises, pas de la géométrie du cercle de Mohr.
---

## Enonce

Une éprouvette est en traction simple, contrainte $\sigma$ selon son axe.

## Question

Quel est le cisaillement maximal dans le matériau, et sur quelles facettes ?

## Formule

$$\tau(\theta) = \frac{\sigma}{2}\sin 2\theta$$

## Explication

Le cercle de Mohr passe par $(0, 0)$ et $(\sigma, 0)$. Son centre est en $\sigma/2$, son rayon vaut $\sigma/2$. Le cisaillement maximal vaut donc $\sigma/2$. Il agit sur les facettes à 45° de l'axe : sur le cercle, l'angle est doublé (90°).

## En pratique

La plasticité des métaux vient du glissement, donc du cisaillement. Dans un essai de traction, les bandes de glissement (bandes de Lüders) apparaissent à environ 45°.

## Reference

J. Salençon, *Mécanique des milieux continus*, Éditions de l'École polytechnique.
