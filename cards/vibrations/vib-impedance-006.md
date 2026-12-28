---
schema_version: 0
id: vib-impedance-006
type: qcm
domaine: vibrations
sous_domaine: impedance
notions: [2]
niveau: 1
statut: brouillon
symboles: {Z: impedance, c: amortissement, m: masse, k: raideur, f_0: propre}
cours: cours-impedance-mecanique
tags: [compréhension, régime de masse, régime de raideur]
schema: [masse-ressort, ↕masse, 'k, c', bâti]
graphe: {y: sqrt(4*z**2+(r-1/r)**2), x: [r, 0.03, 30, fréquence / fréquence propre, log], p: [z, 0.02, 1, 0.05, amortissement ζ, log], axe: [impédance / √(km), 0.03, 100, log], en: 25}
choix:
  - texte: La masse
    correct: true
  - texte: La raideur
    pourquoi: La raideur domine **en dessous** de la fréquence propre.
  - texte: L'amortissement
    pourquoi: L'amortissement domine seulement autour de la fréquence propre.
---

## Enonce

Un oscillateur masse-ressort a une fréquence propre de $20\,\mathrm{Hz}$. On l'excite à $500\,\mathrm{Hz}$.

## Question

Quel élément contrôle surtout la réponse ?

## Formule

$$Z(\omega) = c + \mathrm{j}\left(\omega m - \frac{k}{\omega}\right)$$

## Explication

Le terme de masse $\omega m$ croît avec la fréquence. Le terme de raideur $k/\omega$ décroît. Bien au-dessus de $f_0$, la masse l'emporte : le système répond comme une masse seule, et le déplacement chute en $1/\omega^2$. Trois régimes : raideur sous $f_0$, amortissement autour, masse au-dessus.

## En pratique

En haute fréquence, alourdir une paroi ou un capot réduit sa vibration (loi de masse). Le raidir ne sert presque à rien.

## Reference

Géradin, Rixen, *Mechanical Vibrations*, 3e éd.
