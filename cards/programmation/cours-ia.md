---
schema_version: 0
id: cours-ia
type: cours
titre: Bonnes pratiques de l'IA
domaine: programmation
sous_domaine: ia
niveau: 1
statut: brouillon
---

## Confidentialité

1. Ce que tu colles dans un outil externe sort de ton organisation.
2. Applique les règles de ton employeur : outils autorisés, niveaux de sensibilité, données personnelles.
3. En cas de doute, n'envoie pas. Anonymise, ou utilise un outil interne validé.

## Fiabilité

1. Un modèle de langage peut inventer des faits, des références, des numéros de norme : hallucinations.
2. Vérifie chaque référence à la source. Fais exécuter les calculs par du code.
3. Un ton assuré n'est pas une preuve.

## Rédiger une demande

1. Donne le contexte, le but, les contraintes et le format attendu.
2. Ajoute un exemple de bonne réponse si possible.
3. Demande les hypothèses et les points incertains.

## Code généré

1. Lis-le comme le code d'un collègue débutant : il compile souvent, il est parfois faux.
2. Teste-le sur un cas dont tu connais la réponse (signal synthétique, cas analytique).

## Apprentissage automatique

1. Trois jeux séparés : entraînement, validation (réglages), test (jugement final, une seule fois).
2. Fuite de données : une information du test entre dans l'entraînement (normalisation sur tout le jeu, doublons, voisinage temporel).
3. Surapprentissage : excellent en entraînement, médiocre en test.
