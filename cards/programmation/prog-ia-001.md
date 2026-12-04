---
schema_version: 0
id: prog-ia-001
type: qcm
domaine: programmation
sous_domaine: ia
notions: [1]
niveau: 1
statut: brouillon
cours: cours-ia
tags: [confidentialité, données sensibles, outil externe]
choix:
  - texte: Vérifier les règles de l'organisation, et ne rien envoyer sans outil autorisé
    correct: true
  - texte: L'envoyer, car l'outil promet de ne pas garder les données
    pourquoi: "La décision ne t'appartient pas seul : elle relève des règles de ton organisation."
  - texte: Retirer le nom du client, puis tout envoyer
    pourquoi: "Les chiffres, les plans et les contextes techniques peuvent rester sensibles sans nom."
  - texte: L'envoyer par morceaux pour limiter le risque
    pourquoi: "Découper ne change rien : chaque morceau sort de l'organisation."
---

## Enonce

Tu dois résumer un rapport d'essai interne, non public, qui contient des résultats techniques d'un client. Un assistant IA grand public en ligne le ferait en une minute.

## Question

Quelle est la bonne conduite ?

## Formule

$$\text{envoyé} = \text{sorti de l'organisation}$$

## Explication

Tout texte envoyé à un service externe quitte ton périmètre. Selon le contrat et la sensibilité, c'est interdit, même si l'outil est sérieux.

La règle d'usage est fixée par l'organisation : outils autorisés, niveaux de données admis. À défaut d'outil validé, on fait sans IA.

## En pratique

Pour t'entraîner ou tester un usage, crée un cas fictif avec des données inventées. Tu gardes le gain de méthode sans risque.

## Reference

ANSSI, *Recommandations de sécurité pour un système d'IA générative*.
