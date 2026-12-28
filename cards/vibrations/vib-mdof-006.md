---
schema_version: 0
id: vib-mdof-006
type: qcm
domaine: vibrations
sous_domaine: mdof
notions: [3]
niveau: 2
statut: brouillon
symboles: {beta: rayleigh, C: amortissement, K: matrice, zeta: amortissement, alpha: rayleigh, M: matrice, f: frequence}
cours: cours-mdof
tags: [amortissement proportionnel à la raideur, Rayleigh, modes élevés]
graphe: {y: z*f/10, x: [f, 0, 500, fréquence (Hz)], p: [z, 0.5, 5, 2, ζ calé à 10 Hz (%)], axe: amortissement (%), en: 200}
choix:
  - texte: "2 %"
    pourquoi: "Un ζ constant demande un amortissement modal, pas C = βK. Avec C = βK, ζ croît avec la fréquence."
  - texte: "0,1 %"
    pourquoi: "C'est la loi en 1/ω de l'amortissement proportionnel à la masse (C = αM), pas à la raideur."
  - texte: "40 %"
    detail: ζ croît comme ω
    correct: true
  - texte: "8,9 %"
    pourquoi: "Ce serait une croissance en racine de ω. Avec C = βK, ζ = βω/2 croît comme ω."
---

## Enonce

Un modèle éléments finis utilise un amortissement proportionnel à la raideur seule : $\mathbf{C} = \beta\mathbf{K}$. On règle $\beta$ pour obtenir $\zeta = 2\,\%$ sur le premier mode, à $10\,\mathrm{Hz}$.

## Question

Quel amortissement réduit ce modèle donne-t-il à un mode à $200\,\mathrm{Hz}$ ?

## Formule

$$\zeta_i = \frac{\beta\,\omega_i}{2}$$

## Explication

Avec $\mathbf{C} = \beta\mathbf{K}$, chaque mode reçoit $\zeta_i = \beta\omega_i/2$. L'amortissement croît donc comme la fréquence.

À $200\,\mathrm{Hz}$, soit 20 fois $10\,\mathrm{Hz}$, on trouve $\zeta = 20 \times 2\,\% = 40\,\%$.

Les modes élevés sont alors presque effacés de la réponse. Le calcul sous-estime leurs pics.

## En pratique

Pour un calcul large bande, on préfère un amortissement modal constant, ou un amortissement de Rayleigh complet ($\alpha\mathbf{M} + \beta\mathbf{K}$) réglé sur les deux bornes de la bande utile. On vérifie toujours la courbe $\zeta(f)$ obtenue.

## Reference

R. W. Clough, J. Penzien, *Dynamics of Structures*, McGraw-Hill.

## Verification

```python
z1, f1, f2 = 0.02, 10, 200
z2 = z1*f2/f1
choix = [0.02, 0.001, 0.40, 0.089]
correct = 2
assert abs(choix[correct] - z2) < 1e-9
```
