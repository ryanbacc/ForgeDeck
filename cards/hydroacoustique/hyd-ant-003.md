---
schema_version: 0
id: hyd-ant-003
type: qcm
domaine: hydroacoustique
sous_domaine: antennes
notions: [3]
niveau: 2
statut: brouillon
symboles: {lambda: onde, L: antenne}
cours: cours-antennes
tags: [formation de voies, dépointage, largeur de lobe]
graphe: {y: w/cos(a*pi/180), x: [a, 0, 80, dépointage (°)], p: [w, 1, 10, 3, lobe au travers (°)], axe: [largeur du lobe (°), 0, 30], en: 60}
choix:
  - texte: Elle ne change pas
    pourquoi: "La longueur projetée de l'antenne vue depuis la voie diminue."
  - texte: Elle est divisée par 2
    pourquoi: "Le dépointage n'affine jamais le lobe : il l'élargit."
  - texte: Elle est multipliée par 2
    correct: true
  - texte: Elle est multipliée par 4
    pourquoi: "Le facteur vaut $1/\\cos\\theta_0$, pas son carré."
---

## Enonce

Une antenne linéaire forme une voie au travers avec un lobe de $3{}^\circ$. On dépointe la voie de $60{}^\circ$ par rapport au travers, par retards. Capteurs au pas $\lambda/2$, pondération uniforme.

## Question

Comment évolue la largeur du lobe principal ?

## Formule

$$\theta_{-3\,\mathrm{dB}}(\theta_0) \approx \frac{\theta_{-3\,\mathrm{dB}}(0)}{\cos\theta_0}$$

## Explication

Vue depuis la direction visée, l'antenne a une longueur apparente $L\cos\theta_0$. À $60{}^\circ$, $\cos\theta_0 = 0{,}5$ : le lobe passe d'environ $3$ à $6{}^\circ$. Cette formule ne vaut plus près de l'axe de l'antenne (voie en bout), où le lobe devient très large.

## En pratique

Une antenne de flanc localise mal vers l'avant et l'arrière. On combine souvent plusieurs antennes pour couvrir tout l'horizon.

## Reference

Van Trees, *Optimum Array Processing*, Wiley.
