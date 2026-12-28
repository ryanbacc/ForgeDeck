---
schema_version: 0
id: mat-four-006
type: qcm
domaine: maths
sous_domaine: fourier
notions: [4]
niveau: 2
statut: brouillon
symboles: {W: fenetre, delta: raie, 'N': nombre, k: entier}
cours: cours-fourier
tags: [fuite spectrale, fenêtre rectangulaire, Hann, erreur de crête]
widget_verso: fuite-spectrale
widget_params: {d: 0.5, k: 10}
choix:
  - texte: Une seule raie, à la case 10 ou 11
    pourquoi: "Il faudrait un nombre entier de périodes dans le bloc. Ici il y en a 10,5."
  - texte: "Deux cases presque égales, environ 4 dB sous l'amplitude vraie, et une fuite qui décroît lentement"
    correct: true
  - texte: Une raie exacte à la case 10,5, par interpolation automatique
    pourquoi: "La TFD ne calcule le spectre qu'aux cases entières $k$. Rien n'est interpolé."
  - texte: Une raie à la case 21
    pourquoi: "Il n'y a ni repliement ni harmonique ici. Le sinus reste vers la case 10,5."
---

## Enonce

On calcule la TFD de $N = 64$ échantillons d'un sinus pur, sans fenêtre (fenêtre rectangulaire). Le bloc contient exactement 10,5 périodes du sinus.

## Question

Que montre le module du spectre ?

## Formule

$$|W(\delta)| = \left|\frac{\sin \pi\delta}{N\sin(\pi\delta/N)}\right|$$

## Explication

Le sinus tombe entre deux cases, avec un écart $\delta = 0{,}5$. Les cases 10 et 11 reçoivent presque la même part : $|W(0{,}5)| \approx 2/\pi = 0{,}637$, soit −3,9 dB. C'est l'erreur de crête maximale de la fenêtre rectangulaire. La fuite de la fréquence négative ajoute un petit écart : on lit −4,0 et −3,8 dB.

Le spectre de la fenêtre rectangulaire décroît en $1/k$. L'énergie fuit donc sur de nombreuses cases. Une fenêtre de Hann réduit l'erreur de crête à 1,4 dB et fait retomber la fuite bien plus vite. En contrepartie, son lobe principal est deux fois plus large.

## En pratique

Pour mesurer l'amplitude d'une raie, prends une fenêtre à sommet plat (flat-top). Pour séparer deux raies proches de niveaux différents, prends Hann.

## Reference

Harris, *On the Use of Windows for Harmonic Analysis with the DFT*, Proc. IEEE, 1978.

## Verification

```python
import numpy as np
correct = 1
n = np.arange(64)
X = abs(np.fft.rfft(np.cos(2*np.pi*10.5*n/64)))/32
L = 20*np.log10(X[10:12])
assert all(-4.1 < v < -3.7 for v in L)
```
