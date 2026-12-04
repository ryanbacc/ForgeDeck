---
schema_version: 0
id: prog-out-004
type: qcm
domaine: programmation
sous_domaine: outils
notions: [3]
niveau: 1
statut: brouillon
cours: cours-outils
tags: [environnement virtuel, dépendances, reproductibilité]
choix:
  - texte: Installer les paquets avec pip dans le Python du système
    pourquoi: "Les projets se partagent alors les mêmes versions. Une mise à jour pour l'un casse l'autre."
  - texte: Noter « numpy, scipy » dans le README
    pourquoi: "Sans numéro de version, la personne installera les versions du jour, peut-être incompatibles."
  - texte: Un environnement virtuel par projet et un fichier de versions figées
    correct: true
  - texte: Copier le dossier site-packages avec le code
    pourquoi: "Ce dossier dépend de l'OS et de la version de Python. Il n'est pas portable."
---

## Enonce

Un script de post-traitement donne des résultats différents sur deux postes. Le code est identique. Les versions de NumPy et SciPy, elles, diffèrent.

## Question

Quelle pratique évite ce problème ?

## Explication

`python -m venv .venv` crée un environnement isolé pour le projet. `pip freeze > requirements.txt` fige les versions exactes.

Sur l'autre poste : créer l'environnement, puis `pip install -r requirements.txt`. Les deux postes ont les mêmes versions.

## En pratique

Les outils comme `uv` ou `poetry` font la même chose avec un fichier de verrouillage, plus rapidement.

## Reference

Documentation Python, module `venv`.
