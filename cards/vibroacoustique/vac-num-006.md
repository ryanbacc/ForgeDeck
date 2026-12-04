---
schema_version: 0
id: vac-num-006
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [6]
niveau: 1
statut: brouillon
cours: cours-simulation
tags: [vérification, validation, convergence]
choix:
  - texte: "Vérification : comparer à une solution analytique et raffiner le maillage"
    correct: true
  - texte: "Vérification : comparer aux mesures d'essai"
    pourquoi: "Comparer à l'essai, c'est valider : on teste les bonnes équations, pas leur résolution."
  - texte: "Vérification : relire le rapport de calcul"
    pourquoi: "La relecture aide, mais ne prouve pas que les équations sont bien résolues."
  - texte: "Vérification : lancer le calcul deux fois"
    pourquoi: "Un calcul déterministe redonne le même résultat, juste ou faux."
---

## Enonce

On distingue vérification et validation d'un modèle numérique.

## Question

Quelle action relève de la **vérification** ?

## Formule

$$\text{vérifier} : \text{équations bien résolues}$$

$$\text{valider} : \text{bonnes équations}$$

## Explication

Vérifier, c'est contrôler que le code et le maillage résolvent juste le modèle mathématique : cas analytique, convergence en maillage, bilan d'énergie.

Valider, c'est contrôler que le modèle représente le réel : comparaison à l'essai.

On vérifie d'abord. Sinon, on ne sait pas si un écart à l'essai vient du modèle ou de sa résolution.

## En pratique

Un modèle recalé sur l'essai sans vérification peut compenser une erreur de maillage par un paramètre physique faux.

## Reference

Oberkampf, Roy, *Verification and Validation in Scientific Computing*.
