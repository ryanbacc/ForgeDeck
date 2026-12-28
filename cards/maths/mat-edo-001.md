---
schema_version: 0
id: mat-edo-001
type: qcm
domaine: maths
sous_domaine: edo
notions: [2]
niveau: 1
statut: brouillon
symboles: {r: racine, Delta: discriminant, x: inconnue, A: constante, B: constante, t: temps, zeta: amortissement}
tags: [équation caractéristique, régime critique]
choix:
  - texte: Critique
    correct: true
  - texte: Pseudo-périodique
    pourquoi: "Il faudrait un discriminant négatif. Ici il est nul."
  - texte: Apériodique
    pourquoi: "Il faudrait deux racines réelles distinctes. Ici la racine est double."
  - texte: Divergent
    pourquoi: "La racine double vaut −2 : la solution tend vers 0."
widget_verso: regimes
widget_params: {z: 1}
---

## Enonce

On étudie l'équation $\ddot x + 4\dot x + 4x = 0$.

## Question

Quel est le régime de la solution ?

## Formule

$$r^2 + 4r + 4 = 0$$

$$\Delta = 16 - 16 = 0$$

## Explication

Le discriminant est nul : racine double $r = -2$. La solution s'écrit $x = (A + Bt)\,e^{-2t}$.

En notation d'oscillateur : $\omega_0 = 2$ et $2\zeta\omega_0 = 4$, donc $\zeta = 1$.

## En pratique

Le régime critique revient le plus vite à l'équilibre sans dépassement. On le vise pour les aiguilles d'appareils et les amortisseurs de portes.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.
