---
schema_version: 0
id: vib-sdof-013
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [2]
niveau: 1
statut: brouillon
symboles: {zeta: amortissement, k: raideur, x: deplacement, m: masse}
cours: cours-sdof
tags: [compréhension, résonance, amortissement]
schema: [masse-ressort, ↕masse, 'k, c', bâti]
graphe: {y: 1/(2*z), x: [z, 0.005, 0.5, amortissement ζ, log], axe: [amplification, log], en: 0.05}
choix:
  - texte: L'amortissement
    correct: true
  - texte: La raideur
    pourquoi: "À la résonance, l'effort de raideur et l'effort d'inertie se compensent. La raideur ne limite plus rien."
  - texte: La masse
    pourquoi: Même raison que la raideur. Masse et raideur fixent la fréquence de résonance, pas la hauteur du pic.
  - texte: Rien, l'amplitude devient infinie
    pourquoi: Seulement si l'amortissement est nul. Toute structure réelle a un peu d'amortissement.
---

## Enonce

Un oscillateur masse-ressort-amortisseur est excité par une force sinusoïdale à sa fréquence propre.

## Question

Qu'est-ce qui limite l'amplitude de la réponse ?

## Formule

$$\frac{X_\mathrm{res}}{X_\mathrm{stat}} \approx \frac{1}{2\zeta}$$

## Explication

À la résonance, $k x$ et $m \ddot x$ s'annulent. La force extérieure n'est équilibrée que par l'amortisseur. Le pic vaut environ $1/(2\zeta)$ fois la flèche statique : 50 pour $\zeta = 1\,\%$. Loin de la résonance, l'amortissement change peu la réponse.

## En pratique

Ajouter de l'amortissement est efficace à la résonance. Hors résonance, il faut agir sur la masse ou la raideur.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
