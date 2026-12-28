---
schema_version: 0
id: mec-tor-002
type: qcm
domaine: mecanique
sous_domaine: torsion-cisaillement
notions: [1]
niveau: 1
statut: brouillon
symboles: {theta: torsion, T: torsion, L: longueur, G: cisaillement, J: torsion, d: diametre}
cours: cours-torsion
tags: [angle de torsion, diamètre, moment polaire]
graphe: {y: d**(-n), x: [d, 1, 3, diamètre (× départ)], p: [n, 3, 4, 3, '3 : contrainte, 4 : angle', entier], axe: [valeur (× départ), 0.01, 1, log], en: 2}
choix:
  - texte: Angle divisé par 16, contrainte divisée par 8
    correct: true
  - texte: Angle divisé par 8, contrainte divisée par 8
    pourquoi: "L'angle dépend de J, qui varie en d⁴. Seule la contrainte varie en d³."
  - texte: Angle divisé par 4, contrainte divisée par 2
    pourquoi: "Ce serait vrai si J variait comme l'aire. Il varie comme d⁴."
  - texte: Angle divisé par 16, contrainte divisée par 16
    pourquoi: "La contrainte vaut T R / J : le rayon au numérateur retire une puissance de d."
---

## Enonce

Un arbre plein transmet un couple constant. On double son diamètre. Longueur et matériau ne changent pas.

## Question

Comment varient l'angle de torsion et la contrainte maximale ?

## Formule

$$\theta = \frac{T L}{G J}, \quad J = \frac{\pi d^4}{32}$$

$$\tau_\mathrm{max} = \frac{16\,T}{\pi d^3}$$

## Explication

$J$ varie comme $d^4$ : il est multiplié par 16. L'angle est divisé par 16.

La contrainte varie comme $1/d^3$ : elle est divisée par 8.

La masse, elle, n'est multipliée que par 4.

## En pratique

Un arbre trop souple en torsion abaisse les fréquences propres de torsion de la ligne d'arbres. Augmenter un peu le diamètre est très efficace.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.
