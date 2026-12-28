---
schema_version: 0
id: mec-rdm-006
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [6]
niveau: 2
statut: brouillon
cours: cours-rdm
tags: [concentration de contrainte, fatigue, trou]
schema: [section, trou, 50 MPa au loin]
graphe: {y: s/2*(2+1/r**2+3/r**4), x: [r, 1, 5, distance / rayon du trou], p: [s, 10, 100, 50, contrainte loin (MPa)], axe: contrainte (MPa), en: 1}
choix:
  - texte: Environ 150 MPa
    correct: true
  - texte: 50 MPa
    pourquoi: "C'est la contrainte nominale. Le bord du trou en voit environ trois fois plus."
  - texte: Environ 100 MPa
    pourquoi: "Le facteur théorique d'un trou circulaire en plaque large vaut 3, pas 2."
  - texte: Environ 500 MPa
    pourquoi: "Ce facteur 10 correspondrait à une fissure très aiguë, pas à un trou circulaire."
---

## Enonce

Une large plaque est tendue à $50\,\mathrm{MPa}$ loin de toute singularité. On y perce un petit trou circulaire. On reste en régime élastique.

## Question

Quelle contrainte maximale règne au bord du trou ?

## Formule

$$\sigma_\mathrm{max} = K_t\,\sigma_\mathrm{nom}, \quad K_t \approx 3$$

## Explication

Les lignes d'effort contournent le trou et se resserrent sur ses bords. Pour un trou circulaire dans une plaque infinie, $K_t = 3$. Donc $\sigma_\mathrm{max} \approx 150\,\mathrm{MPa}$.

$K_t$ ne dépend pas de la taille du trou, seulement de sa forme.

## En pratique

En statique, un matériau ductile plastifie localement et tolère le pic. En fatigue, ce pic amorce les fissures : c'est là que les pièces cassent.

## Reference

Pilkey, Pilkey, *Peterson's Stress Concentration Factors*, 3e éd.
