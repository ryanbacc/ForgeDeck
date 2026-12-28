---
schema_version: 0
id: mat-av-001
type: qcm
domaine: maths
sous_domaine: analyse-vectorielle
notions: [1]
niveau: 2
statut: brouillon
symboles: {r: distance, p: pression, t: temps, f: profil, c: son, "p'": derivee}
cours: cours-analyse-vectorielle
tags: [laplacien sphérique, onde sphérique, d'Alembert]
choix:
  - texte: "Parce que le laplacien radial s'écrit (1/r) ∂²(rp)/∂r²"
    detail: "rp vérifie l'équation des ondes 1D"
    correct: true
  - texte: "Parce qu'en sphérique le laplacien radial vaut ∂²p/∂r²"
    pourquoi: "On oublie le terme (2/r) ∂p/∂r. Sans lui, la solution serait une onde plane."
  - texte: "Parce que c'est une approximation valable en champ lointain"
    pourquoi: "La solution est exacte pour tout r > 0. Le champ proche apparaît dans la vitesse, pas dans la forme de p."
  - texte: "Parce que le champ de vitesse est irrotationnel"
    pourquoi: "C'est vrai, mais cela ne fixe pas la loi en 1/r. Une onde plane est aussi irrotationnelle."
---

## Enonce

Une onde acoustique a une symétrie sphérique : $p$ ne dépend que de $r$ et $t$. On écrit souvent la solution sortante $p = f(t - r/c)/r$.

## Question

Pourquoi cette forme est-elle une solution exacte de l'équation des ondes ?

## Formule

$$\Delta p = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial p}{\partial r}\right)$$

$$\Delta p = \frac{1}{r}\frac{\partial^2 (rp)}{\partial r^2}$$

## Explication

En développant, $\Delta p = p'' + (2/r)p'$. Ce n'est autre que $(rp)''/r$.

L'équation des ondes devient donc $\partial^2(rp)/\partial r^2 = (1/c^2)\,\partial^2(rp)/\partial t^2$. Le produit $rp$ vérifie l'équation de d'Alembert à une dimension.

Sa solution sortante est $rp = f(t - r/c)$. D'où $p = f(t - r/c)/r$, exacte pour tout $r > 0$.

En cylindrique, aucun changement de variable de ce type n'existe. Les solutions font intervenir les fonctions de Hankel.

## En pratique

La décroissance en $1/r$ donne la perte de 6 dB par doublement de distance d'une source ponctuelle.

## Reference

Pierce, *Acoustics: An Introduction to Its Physical Principles and Applications*, 3e éd.

## Verification

```python
import numpy as np
correct = 0
r = np.linspace(0.5, 2.0, 2001)
h = r[1] - r[0]
p = np.exp(-r) * np.sin(3 * r)
d = lambda y: np.gradient(y, h)
lap = d(r**2 * d(p)) / r**2
alt = d(d(r * p)) / r
err = np.abs(lap - alt)[10:-10].max()
assert err < 1e-3
```
