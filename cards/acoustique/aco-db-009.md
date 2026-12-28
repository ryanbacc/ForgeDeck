---
schema_version: 0
id: aco-db-009
type: qcm
domaine: acoustique
sous_domaine: decibels
notions: [1]
niveau: 1
statut: brouillon
symboles: {p: pression}
cours: cours-decibels
tags: [compréhension, niveau de pression, logarithme]
graphe: {y: 20*log10(p), x: [p, 1, 100, pression (× départ), log], axe: gain (dB), en: 1}
choix:
  - texte: Multipliée par 10
    correct: true
  - texte: Multipliée par 100
    pourquoi: C'est le rapport des **intensités** (ou des puissances). La pression est une grandeur de champ, au carré dans l'intensité.
  - texte: Multipliée par 20
    pourquoi: Les décibels ne sont pas proportionnels. +20 dB est un facteur, pas un ajout.
  - texte: Doublée
    pourquoi: "Doubler la pression donne +6 dB."
---

## Enonce

Le niveau de pression d'une source passe de $60\,\mathrm{dB}$ à $80\,\mathrm{dB}$.

## Question

Que devient la pression efficace ?

## Formule

$$L_p = 20\log_{10}\frac{p_\mathrm{eff}}{p_\mathrm{ref}}$$

## Explication

Un niveau de pression utilise $20\log_{10}$, car l'intensité varie comme $p^2$. Donc +20 dB = pression ×10 = intensité ×100. Repères : +6 dB double la pression, +3 dB double la puissance, +10 dB multiplie la puissance par 10.

## En pratique

Toujours se demander si on parle d'une grandeur de champ (pression, vitesse, accélération : 20 log) ou de puissance (intensité, puissance : 10 log).

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
correct = 0
assert abs(10**(20/20) - 10) < 1e-12
```
