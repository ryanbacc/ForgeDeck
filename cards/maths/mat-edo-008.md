---
schema_version: 0
id: mat-edo-008
type: code
mode: bug
langage: python
domaine: maths
sous_domaine: edo
notions: [4]
niveau: 2
statut: brouillon
symboles: {x: inconnue, v: derivee, zeta: amortissement, a: acceleration, t: temps}
cours: cours-edo-analyse
tags: [solve_ivp, système du premier ordre, vecteur d'état]
ligne_bug: 6
---

## Enonce

On intègre $\ddot{x} + 2\zeta\omega_0\dot{x} + \omega_0^2 x = 0$ avec `solve_ivp`. On écrit l'équation comme un système du premier ordre en $(x, v)$. La solution obtenue n'oscille pas comme prévu.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
from scipy.integrate import solve_ivp

def f(t, y, w0=2.0, z=0.1):
    x, v = y
    a = -2*z*w0*v - w0**2*x
    return [a, v]

sol = solve_ivp(f, (0, 10), [1, 0])
```

## Formule

$$\dot{x} = v$$

$$\dot{v} = -2\zeta\omega_0 v - \omega_0^2 x$$

## Explication

La fonction doit renvoyer les dérivées dans l'ordre de l'état. L'état vaut `[x, v]`, donc la dérivée vaut `[v, a]`.

La ligne 6 renvoie `[a, v]`. Le solveur intègre alors $\dot{x} = a$ et $\dot{v} = v$. La seconde équation fait croître $v$ comme $e^{t}$ : la solution diverge.

Correction : `return [v, a]`.

## En pratique

Nomme l'état en tête de fonction et renvoie les dérivées dans le même ordre. Un test simple sur $\zeta = 0$ doit redonner $\cos(\omega_0 t)$.

## Reference

Documentation SciPy, `scipy.integrate.solve_ivp`.
