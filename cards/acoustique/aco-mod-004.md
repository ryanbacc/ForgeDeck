---
schema_version: 0
id: aco-mod-004
type: qcm
domaine: acoustique
sous_domaine: modes
notions: [3]
niveau: 1
statut: brouillon
symboles: {f_0: propre, c: son, S: col, V: volume, a: rayon}
cours: cours-modes
tags: [compréhension, résonateur de Helmholtz, masse-ressort, tendance]
widget_verso: helmholtz
choix:
  - texte: "Elle devient plus grave"
    pourquoi: "L'eau n'alourdit pas la partie qui vibre : la masse est l'air du goulot, et il n'a pas changé."
  - texte: "Elle ne change pas"
    pourquoi: "Le goulot ne change pas, mais le volume d'air de la bouteille diminue. Le ressort n'est plus le même."
  - texte: "Elle devient plus aiguë"
    correct: true
---

## Enonce

Tu souffles sur le goulot d'une bouteille : elle donne une note grave. Tu verses de l'eau dedans, puis tu souffles à nouveau.

## Question

Que fait la note ?

## Formule

$$f_0 = \frac{c}{2\pi}\sqrt{\frac{S}{V L'}}$$

## Explication

**Le mot.** Un résonateur de Helmholtz est une cavité fermée avec un col ouvert.

**L'image.** Une seringue bouchée. Avec peu d'air, le piston est dur à enfoncer. Avec beaucoup d'air, il est souple.

**Le sens de la formule.** L'air du goulot est la masse. L'air de la bouteille est le ressort. L'eau réduit le volume $V$ : le ressort se raidit et la note monte. Moitié moins d'air multiplie la fréquence par $\sqrt2$, soit une demi-octave.

**La limite.** L'image tient si la longueur d'onde est bien plus grande que la bouteille.

**La même idée ailleurs.** Masse-ressort en mécanique, bobine-condensateur en électricité : c'est la même équation.

## Calcul

Volume 1 L, goulot de 5 cm, rayon $a = 1\,\mathrm{cm}$. $S = \pi a^2 = 3{,}14 \times 10^{-4}\,\mathrm{m^2}$. $L' = 5 + 1{,}7 = 6{,}7\,\mathrm{cm}$, avec la correction de bout $1{,}7\,a$. On trouve $f_0 = 118\,\mathrm{Hz}$.

## En pratique

Même logique pour un résonateur de salle ou de conduit : grand volume et goulot long et étroit pour viser les graves.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
import math
f = lambda V: 343/(2*math.pi)*math.sqrt(3.14e-4/(V*0.067))
assert abs(f(0.5e-3)/f(1e-3) - math.sqrt(2)) < 1e-9
assert abs(math.log2(math.sqrt(2)) - 0.5) < 1e-9
correct = 2
```
