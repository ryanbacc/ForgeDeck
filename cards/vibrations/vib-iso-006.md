---
schema_version: 0
id: vib-iso-006
type: qcm
domaine: vibrations
sous_domaine: isolation
notions: [4]
niveau: 3
statut: brouillon
symboles: {E: efficacite}
cours: cours-isolation
tags: [fondation souple, mobilité, efficacité d'isolation]
schema: [masse-ressort, ↕pompe, plots, pont léger]
graphe: {y: 20*log10((1+i+f)/(1+f)), x: [f, 0.01, 100, souplesse pont / machine, log], p: [i, 1, 1000, 100, souplesse plots / machine, log], axe: isolation (dB), en: 1}
choix:
  - texte: Elle surestime l'isolation obtenue
    correct: true
  - texte: Elle la sous-estime, car la fondation souple isole aussi
    pourquoi: "Aux résonances de la fondation, sa mobilité devient grande : la force transmise y est mal réduite."
  - texte: Elle est exacte, car seul le plot compte
    pourquoi: "L'isolation dépend du rapport entre la mobilité du plot et celles de la machine et de la fondation."
  - texte: Elle n'a d'erreur qu'en basse fréquence
    pourquoi: "L'écart est surtout fort aux résonances de la fondation, souvent en moyenne fréquence."
---

## Enonce

Une pompe repose sur des plots. On calcule l'isolation par la transmissibilité classique, qui suppose une fondation infiniment raide. En réalité, la fondation est un pont léger en tôle, avec de nombreux modes.

## Question

Que dire du calcul ?

## Formule

$$E = \frac{Y_m + Y_i + Y_f}{Y_m + Y_f}$$

## Explication

L'efficacité compare la vitesse de la fondation sans et avec plot. $Y_m$, $Y_i$, $Y_f$ sont les mobilités de la machine, du plot et de la fondation.

Le plot n'isole que si sa mobilité $Y_i$ domine $Y_m + Y_f$. Aux résonances de la fondation, $Y_f$ devient grand : l'efficacité chute.

## En pratique

Mesure la mobilité aux points d'attache de la fondation. Choisis des plots au moins 10 fois plus mobiles, dans toute la bande.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.
