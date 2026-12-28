---
schema_version: 0
id: aco-ondes-009
type: qcm
domaine: acoustique
sous_domaine: ondes
notions: [3]
niveau: 1
statut: brouillon
symboles: {c: son, K: compressibilite, rho: milieu, gamma: gaz}
cours: cours-ondes
tags: [compréhension, célérité, compressibilité, eau]
graphe: {y: sqrt(K*1e9/rho), x: [rho, 500, 3000, masse volumique (kg/m³)], p: [K, 0.5, 10, 2.2, rigidité K (GPa)], axe: célérité (m/s), en: 1000}
choix:
  - texte: L'eau est beaucoup moins compressible que l'air
    correct: true
  - texte: L'eau est plus dense que l'air
    pourquoi: "Une densité plus forte **ralentit** l'onde : plus d'inertie à mettre en mouvement. Seule, elle donnerait un son plus lent dans l'eau."
  - texte: Les molécules d'eau sont plus proches, le choc se transmet plus vite
    pourquoi: Image intuitive mais fausse. Ce qui compte est le rapport raideur / inertie du milieu, pas la distance entre molécules.
  - texte: La température de l'eau est plus élevée
    pourquoi: La température joue peu dans l'eau. L'écart air-eau (facteur 4) vient de la compressibilité.
---

## Enonce

Le son va à environ $343\,\mathrm{m/s}$ dans l'air et $1480\,\mathrm{m/s}$ dans l'eau. Pourtant l'eau est environ 800 fois plus dense que l'air.

## Question

Pourquoi le son va-t-il plus vite dans l'eau ?

## Formule

$$c = \sqrt{\frac{K}{\rho}}$$

## Explication

La célérité est le rapport d'une raideur (module de compressibilité $K$) et d'une inertie (masse volumique $\rho$). La densité freine l'onde. Mais $K$ de l'eau ($\approx 2{,}2\,\mathrm{GPa}$) vaut environ 15 000 fois celui de l'air en régime adiabatique ($\gamma P_0 \approx 0{,}14\,\mathrm{MPa}$). La raideur gagne sur l'inertie : $\sqrt{15\,000/800} \approx 4$.

## En pratique

Même logique pour une corde ou une poutre : une vitesse d'onde est toujours la racine d'une raideur sur une inertie.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
