---
schema_version: 0
id: mec-ef-012
type: qcm
domaine: mecanique
sous_domaine: elements-finis
notions: [9]
niveau: 1
statut: brouillon
cours: cours-ef-dynamique
tags: [schéma explicite, schéma implicite, choc, pas de temps]
choix:
  - texte: Implicite, car il est stable quel que soit le pas de temps
    pourquoi: Stable ne veut pas dire précis. Pour un choc de 2 ms, il faut de toute façon des pas très petits, et chaque pas implicite demande une résolution coûteuse.
  - texte: Explicite, car l'événement est bref et le pas de temps doit rester petit
    correct: true
  - texte: Une superposition modale linéaire
    pourquoi: L'impact crée du contact et de la plasticité. Le problème n'est pas linéaire.
---

## Enonce

On simule l'impact d'un objet sur une tôle. L'événement dure environ 2 ms, avec contact et plasticité.

## Question

Quel schéma d'intégration en temps choisir ?

## Explication

Le schéma explicite (différences centrées) ne résout pas de système : chaque pas est peu coûteux, surtout avec une masse diagonale. Il est stable seulement si le pas est sous le temps de traversée du plus petit élément par l'onde, de l'ordre de la microseconde en acier. Pour un événement de quelques millisecondes, cela fait quelques milliers de pas : acceptable. Il gère bien le contact et les fortes non-linéarités. Le schéma implicite convient aux réponses lentes ou longues, où l'on veut un grand pas.

## En pratique

Un seul élément très petit impose son pas à tout le modèle explicite. Vérifier la taille minimale des éléments avant de lancer le calcul.

## Reference

T. Belytschko, W. K. Liu, B. Moran, *Nonlinear Finite Elements for Continua and Structures*, Wiley.
