---
schema_version: 0
id: vib-exp-001
type: qcm
domaine: vibrations
sous_domaine: experimental
notions: [1]
niveau: 2
statut: brouillon
cours: cours-experimental
tags: [estimateur H1, estimateur H2, bruit d'entrée]
choix:
  - texte: H2
    correct: true
  - texte: H1
    pourquoi: "H1 suppose une entrée propre. Avec du bruit sur la force, il sous-estime |H| à la résonance."
  - texte: La moyenne de H1 et H2
    pourquoi: "Cette moyenne n'a pas de justification. Hv est un autre compromis, mais ce n'est pas une moyenne simple."
  - texte: Aucun des deux n'est meilleur
    pourquoi: "Le choix dépend de l'endroit où domine le bruit. Ici, c'est l'entrée."
---

## Enonce

On excite une structure au pot vibrant, en bruit aléatoire. À la résonance, la structure « tire » sur le pot : la force mesurée chute. Le bruit du capteur de force y devient important. La réponse, elle, est forte.

## Question

Quel estimateur de FRF faut-il préférer à la résonance ?

## Formule

$$H_1 = \frac{S_{xy}}{S_{xx}}$$

$$H_2 = \frac{S_{yy}}{S_{yx}}$$

## Explication

Le bruit sur l'entrée gonfle $S_{xx}$, au dénominateur de $H_1$. $H_1$ est donc biaisé vers le bas.

$H_2$ n'utilise pas $S_{xx}$ : il reste juste avec du bruit d'entrée. On choisit $H_2$ aux résonances, $H_1$ aux antirésonances.

## En pratique

Une chute de cohérence aux résonances signale ce problème. Trace $H_1$ et $H_2$ ensemble : leur écart montre où se trouve le bruit.

## Reference

Ewins, *Modal Testing*, 2e éd.
