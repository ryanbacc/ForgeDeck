---
schema_version: 0
id: mat-edp-003
type: qcm
domaine: maths
sous_domaine: edp
notions: [3]
niveau: 1
statut: brouillon
symboles: {t: temps, p: pression, c: son, k: onde}
cours: cours-algebre-edp
tags: [équation de Helmholtz, régime harmonique]
choix:
  - texte: '$\nabla^2 \hat p + k^2 \hat p = 0$'
    correct: true
  - texte: '$\nabla^2 \hat p - k^2 \hat p = 0$'
    pourquoi: "Ce signe donne des solutions exponentielles, pas des ondes. C'est l'équation de diffusion stationnaire."
  - texte: '$\nabla^2 \hat p = 0$'
    pourquoi: "C'est Laplace : la limite statique, k = 0."
  - texte: '$\nabla^2 \hat p + j k \hat p = 0$'
    pourquoi: "Dériver deux fois en temps donne −ω², pas jω."
---

## Enonce

On cherche les solutions harmoniques $p = \mathrm{Re}(\hat p\, e^{j\omega t})$ de l'équation des ondes $\partial_t^2 p = c^2 \nabla^2 p$. On note $k = \omega/c$.

## Question

Quelle équation vérifie l'amplitude complexe $\hat p$ ?

## Formule

$$\partial_t^2 \to (j\omega)^2 = -\omega^2$$

## Explication

On remplace $\partial_t^2$ par $-\omega^2$ : $-\omega^2\hat p = c^2\nabla^2\hat p$. On divise par $c^2$ : $\nabla^2\hat p + k^2\hat p = 0$.

C'est l'équation que résolvent les codes acoustiques en fréquence (éléments finis, éléments de frontière).

## En pratique

Le temps a disparu. On résout un problème par fréquence. Les résonances apparaissent quand $k^2$ approche une valeur propre du Laplacien du domaine.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
