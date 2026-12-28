---
schema_version: 0
id: mat-edo-004
type: qcm
domaine: maths
sous_domaine: edo
notions: [4]
niveau: 2
statut: brouillon
symboles: {lambda: propre, x: inconnue, A: matrice, zeta: amortissement}
cours: cours-edo-analyse
tags: [système différentiel, valeurs propres, stabilité]
graphe: {y: exp(-c*t/2)*cos(sqrt(4-c**2/4)*t), x: [t, 0, 12, temps (s)], p: [c, -0.3, 3.9, 1, amortissement (terme en ẋ)], axe: [x(t), -2, 2]}
choix:
  - texte: Stable, avec des oscillations amorties
    correct: true
  - texte: Instable, car une valeur propre est complexe
    pourquoi: "C'est le signe de la partie réelle qui décide. Ici elle vaut −0,5."
  - texte: Stable, sans oscillation
    pourquoi: "Les valeurs propres ont une partie imaginaire non nulle : il y a oscillation."
  - texte: Marginalement stable, oscillation entretenue
    pourquoi: "Ce serait le cas avec une partie réelle nulle."
---

## Enonce

On étudie $\dot{\mathbf{x}} = A\mathbf{x}$ avec $A = \begin{pmatrix} 0 & 1 \\ -4 & -1 \end{pmatrix}$.

## Question

Quel est le comportement des solutions ?

## Formule

$$\lambda^2 + \lambda + 4 = 0$$

## Explication

$\lambda = -0{,}5 \pm 1{,}94j$. Parties réelles négatives : stable. Parties imaginaires non nulles : oscillations.

C'est l'oscillateur $\ddot x + \dot x + 4x = 0$ : $\omega_0 = 2$, $\zeta = 0{,}25$.

## En pratique

`scipy.integrate.solve_ivp` attend cette forme d'ordre 1. On pose $\mathbf{x} = (x, \dot x)$.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
import numpy as np
correct = 0
lam = np.linalg.eigvals([[0, 1], [-4, -1]])
assert all(lam.real < 0) and all(lam.imag != 0)
```
