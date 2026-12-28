---
schema_version: 0
id: mec-ef-003
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [3]
niveau: 1
statut: brouillon
symboles: {K: matrice}
cours: cours-elements-finis
tags: [modes de corps rigide, structure libre, analyse modale]
choix:
  - texte: '6'
    correct: true
  - texte: '0'
    pourquoi: "Sans appui, rien n'empêche les mouvements d'ensemble : ils donnent des fréquences nulles."
  - texte: '3'
    pourquoi: "C'est le nombre en 2D plan (2 translations, 1 rotation)."
  - texte: '1'
    pourquoi: "En 3D, il y a 3 translations et 3 rotations."
---

## Enonce

On fait l'analyse modale d'une pièce 3D sans aucun appui (conditions libre-libre), en éléments volumiques.

## Question

Combien de modes à fréquence nulle (ou quasi nulle) doit-on trouver ?

## Formule

$$K \varphi_\mathrm{rigide} = 0$$

## Explication

Trois translations et trois rotations ne déforment pas la pièce : elles ne stockent aucune énergie. Elles donnent 6 valeurs propres nulles.

Le solveur les trouve à quelques millihertz, à cause des arrondis.

## En pratique

C'est un bon test de maillage : moins de 6 modes nuls signale un appui caché. Plus de 6 signale une pièce mal connectée (éléments non fusionnés).

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
