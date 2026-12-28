---
schema_version: 0
id: vac-coq-005
type: qcm
domaine: vibroacoustique
sous_domaine: coques
notions: [4]
niveau: 2
statut: brouillon
symboles: {m_a: surfacique, a: rayon, 'n': circonferentiel}
cours: cours-coques
tags: [coque immergée, masse ajoutée, ordre circonférentiel]
graphe: {y: 1025*a/n, x: [n, 1, 20, ordre circonférentiel n], p: [a, 0.5, 5, 3, rayon (m)], axe: [eau entraînée (kg/m²), log], en: 2}
choix:
  - texte: Les modes à fort n circonférentiel
    pourquoi: "À fort n, la pression change de signe sur de courtes distances. Le fluide est peu entraîné : peu de masse ajoutée."
  - texte: Tous les modes baissent du même facteur
    pourquoi: "La masse ajoutée dépend de la longueur d'onde de la déformée. Elle varie fortement avec n."
  - texte: Les modes à faible n circonférentiel
    detail: masse ajoutée ≈ ρa/n
    correct: true
  - texte: Aucun, l'eau raidit la coque autant qu'elle l'alourdit
    pourquoi: "Un fluide extérieur sans pression statique agit surtout comme une masse en basse fréquence."
---

## Enonce

On compare les fréquences propres d'une coque cylindrique dans l'air puis immergée dans l'eau.

## Question

Quels modes voient leur fréquence baisser le plus ?

## Formule

$$m_a \approx \frac{\rho_e\,a}{n}$$

## Explication

La masse ajoutée par unité de surface est le fluide mis en mouvement par la paroi. Elle s'étend sur une distance de l'ordre de la longueur d'onde circonférentielle, $2\pi a/n$.

À faible $n$, la déformée est large : beaucoup d'eau suit. La masse ajoutée peut dépasser plusieurs fois la masse de la tôle.

À fort $n$, les zones de pression positive et négative sont proches. Le fluide circule localement, et la masse ajoutée est faible.

## En pratique

Un modèle « dans l'air » d'une coque immergée surestime fortement les premiers modes de basse fréquence. Il faut le couplage fluide-structure.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.
