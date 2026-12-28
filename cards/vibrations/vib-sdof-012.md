---
schema_version: 0
id: vib-sdof-012
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [1]
niveau: 1
statut: brouillon
symboles: {zeta: amortissement, c: amortissement, k: raideur, m: masse}
cours: cours-sdof
tags: [compréhension, amortissement critique, réponse libre]
widget_verso: regimes
widget_params: {z: 1}
choix:
  - texte: Le système revient à l'équilibre sans osciller, le plus vite possible
    correct: true
  - texte: Le système oscille sans jamais s'arrêter
    pourquoi: "C'est le cas $\\zeta = 0$ : aucun amortissement."
  - texte: Le système ne revient jamais à l'équilibre
    pourquoi: Un système amorti et stable revient toujours à l'équilibre. Seule la façon de revenir change.
  - texte: Le système oscille une seule fois puis s'arrête
    pourquoi: "Avec $\\zeta \\geq 1$, il n'y a aucune oscillation, même pas une."
---

## Enonce

Un oscillateur a un amortissement réduit $\zeta = 1$. On l'écarte de sa position d'équilibre puis on le lâche.

## Question

Que se passe-t-il ?

## Formule

$$\zeta = \frac{c}{2\sqrt{k m}}$$

## Explication

$\zeta = 1$ est l'amortissement critique. En dessous ($\zeta < 1$), le système oscille et l'amplitude décroît. Au-dessus ($\zeta > 1$), il revient sans osciller mais lentement. À $\zeta = 1$, le retour est le plus rapide sans dépassement.

## En pratique

Les ferme-portes et les aiguilles d'appareils de mesure sont réglés près de l'amortissement critique. Les structures réelles ont plutôt $\zeta$ de 0,1 % à 5 %.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
