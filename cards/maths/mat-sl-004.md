---
schema_version: 0
id: mat-sl-004
type: qcm
domaine: maths
sous_domaine: systemes-lineaires
notions: [4]
niveau: 3
statut: brouillon
symboles: {tau: retard, B: bande, S_0: dsp, f: frequence}
cours: cours-systemes-lineaires
tags: [Wiener-Khintchine, autocorrélation, bruit à bande limitée]
schema: [chaine, bruit blanc, passe-bas B, x(t)]
graphe: {y: sin(2*pi*B*t)/(2*pi*B*t), x: [t, -2, 2, décalage τ (ms)], p: [B, 0.3, 4, 1, bande B (kHz)], axe: autocorrélation}
choix:
  - texte: "Un sinus cardinal, premier zéro à 1 ms"
    pourquoi: "On oublie que la DSP bilatérale s'étend de −B à +B : largeur 2B, premier zéro en 1/(2B)."
  - texte: "Un Dirac en τ = 0"
    pourquoi: "Seul un bruit blanc de bande infinie a une autocorrélation de Dirac."
  - texte: "Une exponentielle décroissante, constante 1 ms"
    pourquoi: "C'est le cas d'un filtre du premier ordre (DSP lorentzienne), pas d'un passe-bas idéal."
  - texte: "Un sinus cardinal, premier zéro à 0,5 ms"
    correct: true
---

## Enonce

Un bruit blanc passe dans un filtre passe-bas idéal de bande $B = 1\,\mathrm{kHz}$. Sa DSP est donc constante entre $0$ et $B$, nulle au-delà.

## Question

Quelle est la forme de son autocorrélation $R_{xx}(\tau)$ ?

## Formule

$$R_{xx}(\tau) = \int_{-B}^{B} S_0\,e^{j2\pi f\tau}\,\mathrm{d}f$$

$$R_{xx}(\tau) = 2BS_0\,\frac{\sin(2\pi B\tau)}{2\pi B\tau}$$

## Explication

Wiener-Khintchine : l'autocorrélation est la transformée de Fourier inverse de la DSP. Une DSP rectangulaire donne un sinus cardinal.

La DSP bilatérale va de $-B$ à $+B$. Le premier zéro vérifie $2\pi B\tau = \pi$, soit $\tau = 1/(2B) = 0{,}5\,\mathrm{ms}$.

Deux échantillons distants de $1/(2B)$ sont décorrélés. C'est le pas de Shannon pour cette bande.

## En pratique

Plus la bande est large, plus le pic d'autocorrélation est étroit. C'est pourquoi on mesure un retard avec un signal large bande.

## Reference

Bendat, Piersol, *Random Data: Analysis and Measurement Procedures*, 4e éd.

## Verification

```python
import numpy as np
correct = 3
B = 1000.0
tau = np.linspace(1e-6, 1e-3, 100001)
r = np.sinc(2 * B * tau)
tau0 = tau[np.argmax(r <= 0)]
assert abs(tau0 - 0.5e-3) < 1e-6
```
