---
schema_version: 0
id: vib-iso-007
type: qcm
domaine: vibrations
sous_domaine: isolation
notions: [1]
niveau: 1
statut: brouillon
symboles: {f_0: propre}
cours: cours-isolation
tags: [compréhension, suspension, fréquence propre, isolation]
schema: [masse-ressort, ↕pompe 50 Hz, plots, sol]
graphe: {y: 100*sqrt((1+(100*z/f)**2)/((1-(50/f)**2)**2+(100*z/f)**2)), x: [f, 2, 100, fréquence propre sur plots (Hz), log], p: [z, 0.01, 0.3, 0.05, amortissement ζ], axe: [force transmise (%), 0, 300], en: 10}
choix:
  - texte: Nettement plus basse que la fréquence d'excitation
    correct: true
  - texte: Nettement plus haute que la fréquence d'excitation
    pourquoi: Une suspension très raide transmet la force presque entière. Elle ne filtre rien.
  - texte: Égale à la fréquence d'excitation
    pourquoi: C'est la résonance. La force transmise est amplifiée, c'est le pire réglage.
---

## Enonce

On pose une pompe qui tourne à $50\,\mathrm{Hz}$ sur des plots élastiques. On veut réduire la force transmise au sol.

## Question

Comment choisir la fréquence propre de la pompe sur ses plots ?

## Formule

$$f_\mathrm{exc} > \sqrt{2}\, f_0$$

## Explication

Une suspension agit comme un filtre passe-bas. Elle ne réduit la force transmise qu'au-dessus de $\sqrt{2}\,f_0$. Plus $f_0$ est basse devant l'excitation, meilleure est l'isolation. Il faut donc des plots souples. Viser par exemple $f_0 \approx 10\,\mathrm{Hz}$ pour $50\,\mathrm{Hz}$.

## En pratique

Au démarrage, la pompe traverse $f_0$ : prévoir un peu d'amortissement ou un passage rapide.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 5e éd.
