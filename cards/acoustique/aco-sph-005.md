---
schema_version: 0
id: aco-sph-005
type: qcm
domaine: acoustique
sous_domaine: ondes-spheriques
notions: [2]
niveau: 1
statut: brouillon
symboles: {k: onde, r: distance, lambda: onde, c: son, f: frequence}
cle: true
cours: cours-ondes-spheriques
tags: [compréhension, champ proche, champ lointain, kr, analogie]
graphe: {y: sqrt(1+1/(2*pi*x)**2), x: [x, 0.01, 2, distance / longueur d'onde, log], axe: [vitesse × ρc / pression, log], en: 0.16}
schema: [source, petite source, toi, bien moins que λ/6]
choix:
  - texte: "Il se comprime et emporte l'énergie au loin"
    pourquoi: "C'est le champ lointain. Tout près, la plus grande part de l'énergie va et vient sans partir."
  - texte: "Il reste presque immobile"
    pourquoi: "Au contraire : à pression égale, il bouge bien plus que dans une onde plane."
  - texte: "Il va et vient en bloc, presque sans se comprimer"
    correct: true
  - texte: "Il se comporte comme dans une onde plane"
    pourquoi: "C'est vrai loin de la source, quand la pression et la vitesse sont en phase."
---

## Enonce

Une petite source pulse dans l'air. Tu t'en approches, beaucoup plus près qu'un sixième de longueur d'onde.

## Question

Cherche d'abord ta propre image. Puis choisis : que fait surtout l'air à cet endroit ?

## Formule

$$kr = 1 \;\Leftrightarrow\; r = \frac{\lambda}{2\pi} \approx \frac{\lambda}{6}$$

## Explication

**Le mot.** Le champ proche est la zone autour d'une source où l'air bouge beaucoup sans emporter d'énergie.

**L'image.** Un ballon qui gonfle et dégonfle lentement sous l'eau. L'eau proche s'écarte, puis revient. Elle agit comme une masse accrochée au ballon.

**Le sens de la formule.** $kr$ compare la distance à la longueur d'onde. Pour $kr \ll 1$, l'inertie domine : pression et vitesse sont presque en quadrature, donc presque aucune énergie ne part. Pour $kr \gg 1$, elles sont en phase et l'onde emporte l'énergie.

**La nuance.** Une petite part active existe toujours en champ proche. C'est elle qui forme le son lointain.

**La même idée ailleurs.** Une antenne radio a la même frontière, à $\lambda/2\pi$. L'eau entraînée par une coque est aussi un champ proche.

## Calcul

$r = c/(2\pi f) = 343/(2\pi \times 100) = 0{,}55\,\mathrm{m}$. À cette distance, pression et vitesse sont déphasées de $45{}^\circ$.

## En pratique

Repère : à $100\,\mathrm{Hz}$ dans l'air, la frontière est à environ 55 cm. Plus près, le niveau de vitesse ne donne pas la puissance rayonnée.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math, cmath
z = lambda x: 1j*x/(1 + 1j*x)
assert abs(343/(2*math.pi*100) - 0.55) < 0.01
assert math.degrees(cmath.phase(z(0.1))) > 80 and abs(z(0.1)) < 0.11
assert math.degrees(cmath.phase(z(10))) < 6
correct = 2
```
