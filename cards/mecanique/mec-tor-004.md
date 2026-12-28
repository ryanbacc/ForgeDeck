---
schema_version: 0
id: mec-tor-004
type: qcm
domaine: mecanique
sous_domaine: torsion-cisaillement
notions: [3]
niveau: 1
statut: brouillon
symboles: {tau: cisaillement, 'y': fibre, V: tranchant, S: statique, I: quadratique, b: largeur, A: section}
cours: cours-torsion
tags: [effort tranchant, cisaillement en flexion, section rectangulaire]
schema: [section, plein, 'aire A, effort V']
graphe: {y: 1.5*(1-4*y**2), x: [y, -0.5, 0.5, hauteur dans la section], axe: cisaillement (× V/A), en: 0}
choix:
  - texte: V/A, uniforme sur la section
    pourquoi: "C'est la contrainte moyenne. Le cisaillement est nul sur les faces libres, il ne peut pas être uniforme."
  - texte: 1,5 V/A, aux fibres extrêmes
    pourquoi: "Les fibres extrêmes portent la contrainte normale maximale. Le cisaillement y est nul."
  - texte: 2 V/A, sur l'axe neutre
    pourquoi: "Le facteur 2 vaut pour un tube mince, pas pour un rectangle plein."
  - texte: 1,5 V/A, sur l'axe neutre
    correct: true
---

## Enonce

Une poutre de section rectangulaire pleine, d'aire $A$, subit un effort tranchant $V$.

## Question

Quelle est la contrainte de cisaillement maximale, et où se trouve-t-elle ?

## Formule

$$\tau(y) = \frac{V\,S(y)}{I\,b}$$

## Explication

Le moment statique $S(y)$ est nul aux faces et maximal sur l'axe neutre. La répartition est parabolique.

Pour un rectangle, $\tau_\mathrm{max} = \frac32\,V/A$, sur l'axe neutre.

## En pratique

Dans un profilé en I, l'âme porte presque tout l'effort tranchant, et les semelles presque tout le moment. On vérifie l'âme au cisaillement.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.
