---
schema_version: 0
id: aco-gr-008
type: qcm
domaine: acoustique
sous_domaine: grandeurs
notions: [2]
niveau: 1
statut: brouillon
symboles: {u: vitesse, p: pression, rho: fluide, c: son}
cours: cours-grandeurs
tags: [compréhension, vitesse particulaire, célérité]
graphe: {y: 20e-6*10**(L/20)/Z*1000, x: [L, 40, 140, 'niveau (dB, réf. 20 µPa)'], p: [Z, 413, 1500000.0, 413, ρc (Pa·s/m), log], axe: [vitesse (mm/s), log], en: 94}
choix:
  - texte: La vitesse d'oscillation des particules autour de leur position moyenne
    correct: true
  - texte: La vitesse à laquelle l'onde avance
    pourquoi: "C'est la célérité $c$. La vitesse particulaire décrit le mouvement local du fluide, pas la propagation."
  - texte: La vitesse moyenne du vent qui porte le son
    pourquoi: Un écoulement moyen existe parfois, mais ce n'est pas la vitesse particulaire. Celle-ci est de moyenne nulle.
  - texte: La vitesse d'agitation thermique des molécules
    pourquoi: Cette agitation est aléatoire et vaut des centaines de m/s. La vitesse particulaire est le mouvement d'ensemble, cohérent, causé par l'onde.
---

## Enonce

Une onde plane de niveau $94\,\mathrm{dB}$ ($p_\mathrm{eff} = 1\,\mathrm{Pa}$) se propage dans l'air à $343\,\mathrm{m/s}$.

## Question

Que désigne la vitesse particulaire $u$ ?

## Formule

$$u = \frac{p}{\rho c}$$

## Explication

Le fluide ne voyage pas avec l'onde. Chaque petit volume oscille autour de sa position : c'est la vitesse particulaire. Ici $u = 1/413 \approx 2{,}4\,\mathrm{mm/s}$, soit environ 140 000 fois moins que $c$. L'onde transporte de l'énergie, pas de la matière.

## En pratique

Une sonde d'intensité p-u ou p-p mesure cette petite vitesse, pas la célérité.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
