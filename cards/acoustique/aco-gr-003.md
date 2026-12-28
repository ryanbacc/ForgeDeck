---
schema_version: 0
id: aco-gr-003
type: qcm
domaine: acoustique
sous_domaine: grandeurs
notions: [2]
niveau: 1
statut: brouillon
symboles: {xi: deplacement, p: pression, rho: fluide, c: son, u: vitesse}
cours: cours-grandeurs
tags: [compréhension, seuil d'audition, déplacement particulaire, ordre de grandeur]
graphe: {y: 20e-6*10**(L/20)/(413*2*pi*f)*1e12, x: [f, 20, 20000, fréquence (Hz), log], p: [L, 0, 100, 0, niveau (dB)], axe: [déplacement (pm), log], en: 1000}
choix:
  - texte: "L'épaisseur d'un cheveu"
    pourquoi: "Un cheveu fait environ 70 µm : dix millions de fois trop. Même à 120 dB, le mouvement reste sous 10 µm à 1 kHz."
  - texte: "La taille d'une bactérie"
    pourquoi: "Une bactérie fait environ 1 µm. Ce mouvement correspond à un son d'environ 100 dB à 1 kHz."
  - texte: "La taille d'un virus"
    pourquoi: "Un virus fait environ 0,1 µm. Ce mouvement correspond à un son d'environ 80 dB à 1 kHz."
  - texte: "Une fraction d'atome"
    correct: true
---

## Enonce

Un son à $1\,\mathrm{kHz}$ est juste audible : $0\,\mathrm{dB}$ dans l'air. L'air oscille autour de sa position.

## Question

Quelle est la taille de ce mouvement ?

## Formule

$$\xi = \frac{p}{\rho c\,\omega}$$

## Explication

**Le mot.** Le déplacement particulaire est la distance dont l'air s'écarte de sa position moyenne au passage du son.

**L'image.** Grossis un atome jusqu'à la taille d'un terrain de football, 100 m. L'air bouge alors de moins de 10 m.

**L'ordre de grandeur.** $\xi$ vaut environ $8\,\mathrm{pm}$, soit un dixième d'atome. C'est un mouvement moyen : l'agitation thermique de chaque molécule est bien plus grande.

**Le sens de la formule.** $\omega$ est au dénominateur. À pression égale, un son grave déplace donc plus d'air : dix fois plus à $100\,\mathrm{Hz}$ qu'à $1\,\mathrm{kHz}$.

**La même idée ailleurs.** C'est le lien entre déplacement et vitesse d'un vibromètre : à vitesse égale, un mouvement grave est plus ample.

## Calcul

$u = p/\rho c = 2 \times 10^{-5}/413 = 4{,}8 \times 10^{-8}\,\mathrm{m/s}$. Puis $\xi = u/(2\pi \times 1000) = 7{,}7 \times 10^{-12}\,\mathrm{m}$.

## En pratique

C'est pourquoi un caisson de basses a une grande membrane et une grande course, et un tweeter une petite.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
xi = lambda L, f: 2e-5*10**(L/20)/413/(2*math.pi*f)
assert abs(xi(0, 1000)*1e12 - 7.7) < 0.1
assert abs(xi(0, 100)/xi(0, 1000) - 10) < 1e-9
assert xi(120, 1000) < 10e-6
assert 0.5e-6 < xi(100, 1000) < 1.5e-6
assert 0.05e-6 < xi(80, 1000) < 0.15e-6
assert 5e6 < 70e-6/xi(0, 1000) < 2e7
correct = 3
```
