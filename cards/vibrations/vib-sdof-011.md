---
schema_version: 0
id: vib-sdof-011
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [1]
niveau: 1
statut: brouillon
symboles: {f_0: propre, k: raideur, m: masse}
cours: cours-sdof
tags: [compréhension, fréquence propre, masse, raideur]
schema: [masse-ressort, capteur, raideur, tôle]
graphe: {y: sqrt(k*1000/m)/(2*pi), x: [m, 0.1, 5, masse du capteur (kg)], p: [k, 10, 500, 100, raideur (kN/m)], axe: [fréquence propre (Hz), 0, 200], en: 1}
choix:
  - texte: Elle baisse
    correct: true
  - texte: Elle monte
    pourquoi: Plus de masse = plus d'inertie. Le système répond plus lentement.
  - texte: Elle ne change pas, seule l'amplitude change
    pourquoi: "$f_0$ dépend directement de $m$ : $f_0 = \\frac{1}{2\\pi}\\sqrt{k/m}$."
---

## Enonce

Un capteur fixé sur une tôle forme un système masse-ressort. On remplace ce capteur par un modèle plus lourd. La raideur ne change pas.

## Question

Que fait la fréquence propre ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$$

## Explication

La raideur rappelle, la masse résiste. Plus de masse avec la même raideur : le système oscille plus lentement. Masse ×4 donne $f_0$ ÷2.

## En pratique

C'est l'effet de masse du capteur : un accéléromètre lourd sur une structure légère abaisse les fréquences mesurées.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
