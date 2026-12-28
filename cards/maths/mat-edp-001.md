---
schema_version: 0
id: mat-edp-001
type: qcm
domaine: maths
sous_domaine: edp
notions: [1]
niveau: 1
statut: brouillon
symboles: {x: position, c: son, t: temps, p: pression, f: profil, k: onde}
cours: cours-algebre-edp
tags: [d'Alembert, onde progressive, sens de propagation]
graphe: {y: exp(-(x-2-t)**2), x: [x, 0, 12, position x], p: [t, 0, 8, 0, temps t (c = 1)], axe: profil f}
choix:
  - texte: Vers les x croissants, sans changer de forme
    correct: true
  - texte: Vers les x décroissants, sans changer de forme
    pourquoi: "C'est le cas de g(x + ct)."
  - texte: Vers les x croissants, en s'étalant
    pourquoi: "L'équation de d'Alembert est non dispersive : le profil se conserve."
  - texte: Il reste sur place et oscille
    pourquoi: "C'est une onde stationnaire, somme de deux ondes opposées."
---

## Enonce

Une solution de l'équation des ondes 1D s'écrit $p(x, t) = f(x - ct)$, avec $c > 0$ et $f$ une fonction quelconque.

## Question

Comment évolue le profil $f$ au cours du temps ?

## Formule

$$x - ct = (x + c\,\Delta t)$$

$$\quad - c\,(t + \Delta t)$$

## Explication

La valeur qu'on voyait en $x$ à l'instant $t$ se retrouve en $x + c\Delta t$ à l'instant $t + \Delta t$. Le profil glisse vers les $x$ croissants à la vitesse $c$, sans déformation.

## En pratique

Retiens le signe : $x - ct$ va vers les $x$ positifs. Avec $e^{j(\omega t - kx)}$, c'est la même onde en régime harmonique.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.
