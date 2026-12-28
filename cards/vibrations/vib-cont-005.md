---
schema_version: 0
id: vib-cont-005
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [4]
niveau: 2
statut: brouillon
symboles: {'n': densite, S: aire, rho: solide, h: epaisseur, D: flexion, k: onde}
cours: cours-continus
tags: [densité modale, plaque, flexion]
graphe: {y: sqrt(3)*f/(5422*h/1000), x: [f, 0, 2000, fréquence (Hz)], p: [h, 1, 20, 5, épaisseur (mm)], axe: modes sous f, en: 1000}
choix:
  - texte: Elle ne dépend pas de la fréquence
    correct: true
  - texte: Elle croît comme f
    pourquoi: "C'est le cas d'une cavité acoustique à deux dimensions."
  - texte: Elle croît comme f²
    pourquoi: "C'est le cas d'une cavité acoustique à trois dimensions."
  - texte: Elle décroît comme 1/√f
    pourquoi: "C'est le cas d'une poutre en flexion."
---

## Enonce

On considère une plaque mince en flexion, de grande surface. On utilise l'expression asymptotique de la densité modale (nombre de modes par hertz).

## Question

Comment varie la densité modale avec la fréquence ?

## Formule

$$n = \frac{S}{2}\sqrt{\frac{\rho h}{D}}$$

## Explication

En flexion, $k^2 \propto \omega$. Le nombre de modes sous $\omega$ est proportionnel à l'aire $\pi k^2$ dans le plan des nombres d'onde, donc à $\omega$. Sa dérivée est constante.

Pour l'acier de $10\,\mathrm{mm}$, on compte environ $0{,}03$ mode par hertz et par mètre carré.

## En pratique

La SEA s'appuie sur cette densité. Une plaque fine a plus de modes par bande qu'une plaque épaisse : $n \propto 1/h$.

## Reference

Cremer, Heckl, Petersson, *Structure-Borne Sound*, 3e éd.
