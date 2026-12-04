---
schema_version: 0
id: prog-ia-003
type: qcm
domaine: programmation
sous_domaine: ia
notions: [3]
niveau: 1
statut: brouillon
cours: cours-ia
tags: [rédiger une demande, contexte, format]
choix:
  - texte: "Écris une fonction Python qui renvoie la DSP d'un signal (Welch, Hann, 50 %), avec les unités, une docstring et un test sur un sinus connu."
    correct: true
  - texte: "Fais-moi une fonction de spectre."
    pourquoi: "Trop vague : méthode, normalisation, unités et format restent au choix du modèle."
  - texte: "Tu es le meilleur expert mondial. Donne la meilleure fonction de spectre."
    pourquoi: "Les flatteries n'ajoutent aucune contrainte utile. Il manque le contexte et le format."
  - texte: "Écris une fonction de DSP. Fais vite, pas de commentaires."
    pourquoi: "Interdire les explications retire la docstring et le test, qui servent à vérifier."
---

## Enonce

Tu veux qu'un assistant IA t'écrive une fonction de calcul de densité spectrale pour tes mesures de vibration.

## Question

Quelle demande a le plus de chances de donner un résultat utilisable ?

## Formule

$$\text{contexte} + \text{but}$$

$$+\ \text{contraintes} + \text{format}$$

## Explication

La bonne demande fixe la méthode (Welch, fenêtre, recouvrement), les unités, le format (docstring) et un moyen de contrôle (test sur un cas connu).

Chaque choix laissé ouvert, le modèle le fait à ta place, souvent sans le dire.

## En pratique

Demande aussi : « liste les hypothèses que tu as faites ». Cela fait apparaître les choix cachés.

## Reference

Anthropic, *Prompt engineering overview* (documentation).
