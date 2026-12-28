---
schema_version: 0
id: hel-sim-003
type: qcm
domaine: helices
sous_domaine: similitude
notions: [3]
niveau: 1
statut: brouillon
symboles: {sigma: cavitation, p: statique, rho: fluide, V: avance, J: avance}
cours: cours-similitude
tags: [tunnel de cavitation, bassin des carènes, essais]
choix:
  - texte: Le bassin des carènes
    pourquoi: "Il travaille à pression atmosphérique : $\\sigma$ y est bien trop élevé."
  - texte: Le tunnel de cavitation
    correct: true
  - texte: Une soufflerie
    pourquoi: "L'air ne cavite pas."
  - texte: Les essais en mer seulement
    pourquoi: "Ils viennent trop tard et ne permettent pas de balayer $J$ et $\\sigma$ librement."
---

## Enonce

On veut trouver le nombre de cavitation d'inception d'une hélice, à plusieurs rapports d'avance $J$. On veut aussi mesurer le bruit associé.

## Question

Quelle installation convient ?

## Formule

$$\sigma = \frac{p - p_v}{\tfrac12\rho V^2}$$

## Explication

À l'échelle du modèle, les vitesses sont faibles. Pour retrouver le $\sigma$ du réel, il faut baisser la pression statique. Seul le tunnel de cavitation le permet, avec un réglage de la teneur en gaz. Le bassin des carènes sert aux essais de résistance, d'autopropulsion et d'eau libre.

## En pratique

Les grands tunnels ont une veine silencieuse pour mesurer le bruit. Les essais en mer valident ensuite la vitesse critique de cavitation.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
