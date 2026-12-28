---
schema_version: 0
id: prog-ia-005
type: qcm
domaine: programmation
sous_domaine: ia
notions: [5]
niveau: 2
statut: brouillon
symboles: {mu: moyenne, sigma: ecart}
cours: cours-ia
tags: [fuite de données, normalisation, jeu de test]
choix:
  - texte: La normalisation a utilisé des informations du jeu de test
    correct: true
  - texte: Rien, c'est la procédure standard
    pourquoi: "La moyenne et l'écart-type doivent venir du seul jeu d'entraînement."
  - texte: Le modèle est en surapprentissage
    pourquoi: "Le surapprentissage se voit par un écart entre entraînement et test. Ici, le problème est la fuite."
  - texte: Le jeu de test est trop petit
    pourquoi: "La taille n'est pas en cause. Le défaut vient de l'ordre des opérations."
---

## Enonce

Pour classer des signatures acoustiques, un collègue normalise toutes les données (moyenne nulle, écart-type 1). Puis il sépare en entraînement et test. Le score de test est excellent.

## Question

Quel est le défaut de la méthode ?

## Formule

$$\mu, \sigma \leftarrow \text{entraînement seul}$$

## Explication

La moyenne et l'écart-type calculés sur tout le jeu contiennent de l'information sur le test. Le modèle « voit » un peu le test : le score est optimiste.

Autres fuites courantes : enregistrements voisins dans le temps répartis dans les deux jeux, doublons, même navire en entraînement et en test.

## En pratique

Sépare d'abord, puis ajuste les traitements sur l'entraînement. Avec scikit-learn, mets la normalisation dans un `Pipeline`.

## Reference

Documentation scikit-learn, *Common pitfalls and recommended practices*.
