---
schema_version: 0
id: aco-mes-003
type: qcm
domaine: acoustique
sous_domaine: mesure
notions: [2]
niveau: 2
statut: brouillon
cours: cours-mesure
tags: [sonomètre, bruit impulsionnel, niveau crête]
schema: [signal, choc, coup de marteau]
choix:
  - texte: Le niveau Fast maximal, L_AFmax
    pourquoi: "La constante de 125 ms lisse un choc de quelques ms. Elle sous-estime le crête de 10 à 20 dB."
  - texte: Le niveau Slow maximal, L_ASmax
    pourquoi: "Avec 1 s, le lissage est encore plus fort que Fast."
  - texte: Le niveau équivalent L_Aeq sur la journée
    pourquoi: "Il sert à l'exposition quotidienne. Il ne dit rien du pic d'un choc isolé."
  - texte: Le niveau crête pondéré C, L_Cpeak
    correct: true
---

## Enonce

Dans un atelier, un marteau frappe une tôle. Chaque coup dure quelques millisecondes. On veut comparer ce bruit à la valeur limite de pression crête.

## Question

Quelle grandeur faut-il lire sur le sonomètre ?

## Explication

Les pondérations temporelles Fast (125 ms) et Slow (1 s) sont des moyennes exponentielles. Elles lissent un choc bref.

$L_{Cpeak}$ donne la pression instantanée maximale, en pondération C. C'est la grandeur que vise la réglementation : valeurs d'action à 135 et 137 dB(C), valeur limite à 140 dB(C).

## En pratique

Pour un bruit impulsionnel, noter à la fois $L_{Aeq}$ pour l'exposition et $L_{Cpeak}$ pour le risque de traumatisme.

## Reference

CEI 61672-1, *Sonomètres* ; Code du travail, article R4431-2.
