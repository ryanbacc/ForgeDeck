---
schema_version: 0
id: aco-imp-006
type: qcm
domaine: acoustique
sous_domaine: impedance
notions: [2]
niveau: 1
statut: brouillon
symboles: {rho: fluide, c: son, p: pression, u: vitesse}
cours: cours-ondes-planes
tags: [compréhension, impédance caractéristique, onde plane]
choix:
  - texte: Du milieu seulement
    correct: true
  - texte: De la fréquence de l'onde
    pourquoi: Pour une onde plane progressive, $p/u = \rho c$ à toutes les fréquences. La fréquence intervient pour l'onde sphérique en champ proche, pas ici.
  - texte: De l'amplitude de l'onde
    pourquoi: En acoustique linéaire, $p$ et $u$ sont proportionnels. Leur rapport ne dépend pas de l'amplitude.
  - texte: De la source qui émet l'onde
    pourquoi: La source fixe l'amplitude, pas le rapport $p/u$ d'une onde plane libre.
---

## Enonce

Pour une onde plane progressive, le rapport $p/u$ vaut l'impédance caractéristique $\rho c$ : environ $413\,\mathrm{Pa{\cdot}s/m}$ dans l'air.

## Question

De quoi dépend cette impédance ?

## Formule

$$Z_c = \rho\, c$$

## Explication

$\rho$ et $c$ sont des propriétés du fluide (et de sa température). $Z_c$ est donc une carte d'identité du milieu : $413\,\mathrm{Pa{\cdot}s/m}$ pour l'air, $1{,}5\times 10^6$ pour l'eau. L'impédance **d'une paroi** ou **de rayonnement** dépend, elle, de la fréquence et de la géométrie.

## En pratique

Comparer les $\rho c$ de deux milieux suffit pour savoir si une interface réfléchit beaucoup.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
