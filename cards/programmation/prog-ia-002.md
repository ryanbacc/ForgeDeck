---
schema_version: 0
id: prog-ia-002
type: qcm
domaine: programmation
sous_domaine: ia
notions: [2]
niveau: 1
statut: brouillon
cours: cours-ia
tags: [hallucination, références, vérification]
choix:
  - texte: Vérifier chaque référence à la source avant de la citer
    correct: true
  - texte: Les citer telles quelles, car elles sont bien formatées
    pourquoi: "Un format parfait n'est pas une preuve d'existence. Les références inventées sont souvent bien formatées."
  - texte: Demander au même assistant si elles sont exactes
    pourquoi: "Il peut confirmer sa propre erreur. Il faut une source externe."
  - texte: Garder celles dont l'auteur est connu
    pourquoi: "Un auteur réel peut être associé à un article qui n'existe pas."
---

## Enonce

Un assistant IA te propose cinq références d'articles pour étayer une note technique. Elles ont auteurs, revue, année et pages.

## Question

Que faire avant de les utiliser ?

## Formule

$$\text{vraisemblable} \ne \text{vrai}$$

## Explication

Un modèle de langage produit un texte vraisemblable. Il peut inventer des références plausibles : bons auteurs, bonne revue, titre inventé.

Il faut retrouver chaque article (DOI, base bibliographique, éditeur) et vérifier qu'il dit ce qu'on lui fait dire.

## En pratique

Même règle pour les numéros de normes, les valeurs de propriétés matériaux et les citations. Les calculs, eux, se font par du code exécuté.

## Reference

ANSSI, *Recommandations de sécurité pour un système d'IA générative*.
