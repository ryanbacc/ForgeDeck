---
schema_version: 0
id: vib-sdof-004
type: qcm
domaine: vibrations
sous_domaine: sdof
notions: [3]
niveau: 3
statut: brouillon
symboles: {eta: pertes, k: raideur, X: deplacement, c: amortissement}
cours: cours-sdof
tags: [amortissement structural, hystérétique, causalité]
graphe: {y: w**n, x: [w, 0.2, 3, pulsation (relatif)], p: [n, 0, 1, 1, '0 : structural, 1 : visqueux', entier], axe: énergie par cycle, en: 2}
choix:
  - texte: Il est valable aussi pour une réponse temporelle quelconque
    pourquoi: Sa transformée inverse n'est pas causale. Il ne convient pas à un calcul temporel direct.
  - texte: Il dissipe par cycle une énergie proportionnelle à la fréquence
    pourquoi: C'est le cas de l'amortisseur visqueux (π c ω X²). Ici l'énergie vaut π η k X², indépendante de ω.
  - texte: Il équivaut exactement à un amortisseur visqueux c = ηk/ω₀
    pourquoi: L'équivalence n'est vraie qu'à ω₀. Ailleurs, le visqueux dissipe plus (au-dessus) ou moins (au-dessous).
  - texte: Il n'a de sens qu'en régime harmonique établi
    correct: true
---

## Enonce

On modélise l'amortissement d'un matériau par une raideur complexe $k(1 + j\eta)$, avec un facteur de perte $\eta$ constant en fréquence.

## Question

Quelle affirmation est juste ?

## Formule

$$E_\text{cycle} = \pi\,\eta\,k\,X^2 \quad\text{(structural)}$$

$$E_\text{cycle} = \pi\,c\,\omega\,X^2 \quad\text{(visqueux)}$$

## Explication

Une raideur $k(1 + j\eta\,\mathrm{sgn}\,\omega)$ à $\eta$ constant viole les relations de Kramers-Kronig : la réponse impulsionnelle associée commence avant l'impulsion. Le modèle reste excellent en fréquentiel, où il décrit bien les métaux et beaucoup de polymères sur une bande limitée.

## En pratique

Pour un calcul temporel, on utilise un modèle causal : amortissement de Rayleigh, modèle de Maxwell généralisé, ou dérivées fractionnaires.

## Reference

Crandall, « The role of damping in vibration theory », *Journal of Sound and Vibration*, 1970.

## Verification

```python
import numpy as np
trapz = getattr(np, "trapezoid", None) or np.trapz
k, eta, X, w0 = 1e5, 0.02, 1e-3, 100.0
t = np.linspace(0, 2*np.pi, 200001)               # t = phase ωt sur un cycle
dx = -X*np.sin(t)                                  # dx/d(ωt) pour x = X cos(ωt)
F = eta*k*X*np.cos(t + np.pi/2)                    # partie j·η·k·x, en quadrature
E = trapz(F*dx, t)                                 # énergie par cycle, indépendante de ω
assert abs(E - np.pi*eta*k*X**2) / E < 1e-6
c = eta*k/w0                                       # visqueux calé à ω0
assert np.pi*c*4*w0*X**2 > E > np.pi*c*0.5*w0*X**2
correct = 3
```
