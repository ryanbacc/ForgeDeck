---
schema_version: 0
id: vib-fond-002
type: qcm
domaine: vibrations
sous_domaine: fondements
notions: [2]
niveau: 2
statut: brouillon
symboles: {Z: raideur, K: matrice, M: matrice, C: amortissement, H: receptance}
cours: cours-dynamique
tags: [Maxwell-Betti, réciprocité, gyroscopique]
schema: [mesure, marteau en A, capteur en B, structure]
choix:
  - texte: "Toujours, même sur un rotor en rotation"
    pourquoi: "Les termes gyroscopiques donnent une matrice antisymétrique. La réciprocité est perdue."
  - texte: "Seulement si la structure n'a aucun amortissement"
    pourquoi: "Un amortissement visqueux ou structural à matrice symétrique garde la réciprocité."
  - texte: "Si le système est linéaire et que M, C et K sont symétriques"
    correct: true
  - texte: "Seulement si A et B sont symétriques par rapport à un plan de la structure"
    pourquoi: "La réciprocité ne demande aucune symétrie géométrique."
---

## Enonce

On mesure une FRF sur une structure : marteau au point A, accéléromètre au point B. Le point A est difficile d'accès pour le capteur. On veut taper en B et mesurer en A.

## Question

Quand obtient-on la même FRF ?

## Formule

$$Z = K - \omega^2 M + j\omega C$$

$$H = Z^{-1}$$

$$Z^T = Z \Rightarrow H^T = H$$

## Explication

La matrice des FRF est l'inverse de la raideur dynamique. Si $M$, $C$ et $K$ sont symétriques, cet inverse est symétrique : $H_{AB} = H_{BA}$, en module et en phase.

L'amortissement ne casse rien tant que sa matrice est symétrique. Les termes gyroscopiques d'un rotor et le couplage avec un écoulement donnent des matrices non symétriques.

Une non-linéarité (jeu, contact) casse aussi la réciprocité. Elle sert donc de contrôle de qualité d'une mesure.

## En pratique

Comparer $H_{AB}$ et $H_{BA}$ mesurés est un test simple de linéarité et de qualité des fixations.

## Reference

Ewins, *Modal Testing: Theory, Practice and Application*, 2e éd.

## Verification

```python
correct = 2
```
