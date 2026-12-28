---
schema_version: 0
id: mec-mat-006
type: qcm
domaine: mecanique
sous_domaine: materiaux
notions: [4]
niveau: 2
statut: brouillon
symboles: {k_b: boulon, Phi: vis}
cours: cours-materiaux
tags: [boulon, précharge, fatigue]
graphe: {y: 100/(1+r), x: [r, 0, 10, raideur pièces / boulon], axe: [part au boulon (%), 0, 100], en: 5}
choix:
  - texte: Le boulon ne voit qu'une petite fraction de l'effort variable
    detail: Φ = k_b/(k_b+k_p)
    correct: true
  - texte: La précharge augmente la limite d'endurance de l'acier du boulon
    pourquoi: "Le matériau ne change pas. C'est l'amplitude de contrainte dans le boulon qui baisse."
  - texte: La précharge supprime la concentration de contrainte au fond du filet
    pourquoi: "Le filet reste un fort concentrateur, avec K_t de 3 à 5. Seule l'amplitude baisse."
  - texte: Le boulon reprend tout l'effort, mais en compression
    pourquoi: "Le boulon reste tendu. Ce sont les pièces serrées qui se décompriment."
---

## Enonce

Une bride est assemblée par des boulons fortement préchargés. Elle subit un effort de traction qui varie de façon cyclique, sans jamais décoller les pièces.

## Question

Pourquoi la précharge protège-t-elle le boulon en fatigue ?

## Formule

$$\Delta F_b = \frac{k_b}{k_b + k_p}\,\Delta F$$

## Explication

Boulon et pièces serrées travaillent en parallèle. Les pièces sont bien plus raides que le boulon : $k_p$ vaut souvent 3 à 10 fois $k_b$.

L'effort extérieur décomprime surtout les pièces. Le boulon ne reprend qu'une fraction $\Phi$ de 10 à 25 % de l'effort variable. Son amplitude de contrainte reste faible.

Si les pièces décollent, le boulon reprend tout l'effort. La protection disparaît.

## En pratique

Un boulon de bride ou de palier mal serré casse en fatigue. Le couple de serrage spécifié n'est pas une option.

## Reference

Budynas, Nisbett, *Shigley's Mechanical Engineering Design*.
