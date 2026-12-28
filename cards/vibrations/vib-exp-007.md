---
schema_version: 0
id: vib-exp-007
type: qcm
domaine: vibrations
sous_domaine: experimental
notions: [3]
niveau: 2
statut: brouillon
symboles: {'Y': mobilite, c: amortissement, m: masse, k: raideur, V: "vitesse mesurée (m/s)", F: force, f_0: propre, Z: impedance, zeta: amortissement}
cours: cours-experimental
tags: [diagramme de Nyquist, mobilité, cercle modal, identification]
widget_verso: nyquist
choix:
  - texte: Une ellipse centrée sur l'origine
    pourquoi: "La courbe passe par l'origine, à basse et à haute fréquence. Elle n'est pas centrée dessus."
  - texte: "Un cercle qui passe par l'origine ; f₀ au point le plus à droite, sur l'axe réel"
    correct: true
  - texte: Une droite verticale, f₀ là où elle coupe l'axe réel
    pourquoi: "C'est l'allure de $1/Y$ (l'impédance) : $Z = c + j(m\\omega - k/\\omega)$."
  - texte: Un cercle ; f₀ au point le plus haut
    pourquoi: "Pour la mobilité, $Y(f_0) = 1/c$ est réel. Le point le plus haut correspond à une fréquence sous $f_0$."
---

## Enonce

On mesure la mobilité $Y = V/F$ d'une structure autour d'un mode isolé. L'amortissement est visqueux. On trace $\mathrm{Im}\,Y$ en fonction de $\mathrm{Re}\,Y$ quand la fréquence varie (diagramme de Nyquist).

## Question

Quelle forme a la courbe, et où se trouve $f_0$ ?

## Formule

$$Y = \frac{1}{c + j\left(m\omega - k/\omega\right)}$$

## Explication

L'impédance $Z = 1/Y$ décrit une droite verticale d'abscisse $c$. L'inversion transforme une droite qui ne passe pas par 0 en un cercle qui passe par 0.

Ce cercle a pour diamètre $1/c$, sur l'axe réel. À $f_0$, $Z = c$ est réel : $Y = 1/c$ est le point le plus à droite.

Près de $f_0$, le point parcourt très vite le cercle. La plus grande partie du cercle tient dans la bande passante du mode.

## En pratique

L'ajustement de cercle (circle fit) identifie $f_0$ par la vitesse de parcours maximale et $\zeta$ par les points à ±90° du diamètre. Il demande une bonne résolution fréquentielle près du pic.

## Reference

Ewins, *Modal Testing: Theory, Practice and Application*, 2e éd.

## Verification

```python
import numpy as np
correct = 1
m, k, c = 1.0, 1e4, 20.0
w = np.linspace(50, 200, 2001)
Y = 1/(c + 1j*(m*w - k/w))
assert np.allclose(abs(Y - 1/(2*c)), 1/(2*c))
assert abs(w[np.argmax(Y.real)] - 100) < 0.1
```
