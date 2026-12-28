---
schema_version: 0
id: hel-cav-004
type: qcm
domaine: helices
sous_domaine: cavitation
notions: [3]
niveau: 2
statut: brouillon
symboles: {J: avance, sigma: cavitation}
cours: cours-cavitation
tags: [inception, effets d'échelle, teneur en gaz, Reynolds]
graphe: {y: r**0.4, x: [r, 1, 100, Reynolds réel / modèle, log], axe: σ inception réel / modèle, en: 30}
choix:
  - texte: Le modèle cavite au même nombre de cavitation que le réel
    pourquoi: "Ce serait vrai si $\\sigma$ seul pilotait l'inception. Le Reynolds et les germes comptent aussi."
  - texte: Le modèle cavite plus tôt, car il est plus petit
    pourquoi: "Le Reynolds plus faible et l'eau pauvre en germes retardent l'inception sur le modèle."
  - texte: Le modèle cavite plus tard, il faut corriger ou ensemencer l'eau
    correct: true
  - texte: L'échelle ne joue que sur le bruit, pas sur l'inception
    pourquoi: "L'inception du tourbillon de bout de pale dépend nettement du Reynolds."
---

## Enonce

On essaie une maquette d'hélice au tunnel de cavitation, à même $J$ et même $\sigma$ que le réel. Le Reynolds du modèle est 30 fois plus faible. L'eau du tunnel est désaérée.

## Question

Comment se compare l'inception de la cavitation de tourbillon sur le modèle ?

## Formule

$$\frac{\sigma_{i,\mathrm{reel}}}{\sigma_{i,\mathrm{mod}}} \approx \left(\frac{Re_\mathrm{reel}}{Re_\mathrm{mod}}\right)^{0{,}4}$$

## Explication

À Reynolds plus faible, le cœur du tourbillon est plus gros et sa pression moins basse. Une eau pauvre en germes demande aussi une tension plus forte pour caviter. Le modèle cavite donc à un $\sigma$ plus bas que le réel. Avec la loi de McCormick, le rapport vaut environ $30^{0{,}4} \approx 3{,}9$.

## En pratique

On contrôle la teneur en gaz, on ensemence l'eau ou on déclenche la couche limite. Puis on extrapole l'inception avec une loi d'échelle.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.
