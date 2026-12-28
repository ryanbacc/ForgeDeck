---
schema_version: 0
id: vib-iso-004
type: qcm
domaine: vibrations
sous_domaine: isolation
notions: [2]
niveau: 1
statut: brouillon
symboles: {m_a: absorbeur, f_0: propre, mu: rapport}
cours: cours-isolation
tags: [absorbeur dynamique, antirésonance, deux pics]
schema: [masse-ressort, absorbeur, ressort, ↕structure, 'k, c', sol]
choix:
  - texte: Deux pics apparaissent, de part et d'autre de l'ancienne résonance
    correct: true
  - texte: La résonance disparaît sur toute la bande
    pourquoi: "On crée une antirésonance à f₀, mais le système a maintenant deux modes."
  - texte: La résonance est amortie en un seul pic plus bas
    pourquoi: "Sans amortissement dans l'absorbeur, aucun pic n'est amorti."
  - texte: Rien ne change hors de la fréquence d'accord
    pourquoi: "L'ajout d'un DDL déplace et dédouble la résonance."
widget_verso: absorbeur
widget_params: {mu: 0.05, za: 0, z: 0.01}
---

## Enonce

Une structure a une résonance gênante à $f_0$. On fixe dessus un absorbeur **sans amortissement**, accordé exactement sur $f_0$.

## Question

Que devient la réponse de la structure autour de $f_0$ ?

## Formule

$$\omega_a = \sqrt{k_a/m_a} = \omega_0$$

## Explication

À $f_0$ exactement, l'absorbeur oscille en opposition et annule le mouvement de la structure : antirésonance.

Mais l'ensemble a deux DDL. Deux nouvelles résonances apparaissent, de part et d'autre de $f_0$. Plus $\mu$ est petit, plus elles sont proches de $f_0$.

## En pratique

Un absorbeur non amorti ne convient qu'à une excitation à fréquence fixe, par exemple une raie de machine à vitesse constante.

## Reference

Den Hartog, *Mechanical Vibrations*, 4e éd.
