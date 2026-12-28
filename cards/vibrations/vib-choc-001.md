---
schema_version: 0
id: vib-choc-001
type: qcm
domaine: vibrations
sous_domaine: chocs
notions: [1]
niveau: 1
statut: brouillon
symboles: {I: impulsion, m: masse, f_0: propre}
cours: cours-chocs
tags: [compréhension, choc, impulsion, réponse libre]
schema: [masse-ressort, ↕masse, ressort, bâti]
graphe: {y: I/m, x: [m, 0.5, 10, masse (kg)], p: [I, 1, 10, 5, impulsion (N·s)], axe: [vitesse (m/s), 0, 20], en: 2}
choix:
  - texte: 'La force maximale divisée par la raideur'
    pourquoi: 'C''est la réponse à une force lente. Ici, le ressort n''a pas encore eu le temps de se comprimer.'
  - texte: 'L''impulsion divisée par la masse'
    correct: true
  - texte: 'L''amortissement'
    pourquoi: 'Il agit pendant l''oscillation qui suit. Il n''a pas le temps d''agir pendant le choc.'
  - texte: 'La fréquence propre'
    pourquoi: 'Elle fixe ensuite l''amplitude du déplacement, pas la vitesse de départ.'
---

## Enonce

Un choc très bref frappe une masse sur ressort. Il est bien plus court que la période propre.

## Question

Qu'est-ce qui fixe la vitesse de la masse juste après le choc ?

## Formule

$$x_\mathrm{max} = \frac{I}{m\,\omega_0}$$

## Explication

**Le mot.** L'impulsion est la force multipliée par sa durée.

**L'image.** Un coup de pied dans un ballon. Le détail du coup importe peu : le ballon part avec l'élan reçu.

**Ce qui joue.** Impulsion ×2 : déplacement ×2. Raideur ×4 : déplacement ÷2. Masse ×4 : vitesse ÷4, mais déplacement ÷2 seulement, car la fréquence baisse aussi.

**La même idée ailleurs.** C'est la réponse impulsionnelle du traitement du signal : un choc bref révèle le système, pas la forme du choc.

## Calcul

Avec $I = 1\,\mathrm{N{\cdot}s}$, $m = 2\,\mathrm{kg}$ et $f_0 = 50\,\mathrm{Hz}$ : $v_0 = I/m = 0{,}5\,\mathrm{m/s}$. Puis $x_\mathrm{max} = v_0/\omega_0 = 0{,}5/314 = 1{,}59\,\mathrm{mm}$.

## En pratique

Ce modèle vaut si le choc dure nettement moins qu'un quart de période, ici 5 ms. Au-delà, il faut le profil du choc.

## Reference

Harris, Piersol, *Harris' Shock and Vibration Handbook*, 6e éd.

## Verification

```python
import math
x = lambda I, m, k: I/math.sqrt(k*m)
assert abs(0.5/(2*math.pi*50)*1000 - 1.59) < 0.01
assert abs(x(1, 4, 1)/x(1, 1, 1) - 0.5) < 1e-9 and abs(x(1, 1, 4)/x(1, 1, 1) - 0.5) < 1e-9
correct = 1
```
