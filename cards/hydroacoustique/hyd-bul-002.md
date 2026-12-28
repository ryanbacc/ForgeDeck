---
schema_version: 0
id: hyd-bul-002
type: qcm
domaine: hydroacoustique
sous_domaine: bulles
notions: [1, 2]
niveau: 3
statut: brouillon
symboles: {a: rayon, gamma: gaz, p_0: statique, rho: fluide, f: frequence}
cours: cours-bulles
tags: [Minnaert, équation de Wood, domaine de validité, sonar]
graphe: {y: sqrt(3*1.4*101325*(1+z/10)/1000)/(2*pi*a/1000)/1000, x: [a, 0.05, 10, rayon de bulle (mm), log], p: [z, 0, 200, 0, profondeur (m)], axe: [résonance (kHz), log], en: 1}
choix:
  - texte: Oui, car l'équation de Wood ne dépend pas de la fréquence
    pourquoi: Wood suppose que chaque bulle suit la pression en quasi-statique. Cette hypothèse tombe près et au-dessus de la résonance.
  - texte: Non, car 10 kHz dépasse la fréquence de Minnaert des bulles
    detail: f_M ≈ 3,3 kHz pour a = 1 mm
    correct: true
  - texte: Oui, car le mélange est dilué
    pourquoi: La dilution ne change pas la limite en fréquence. Un millième d'air suffit déjà à diviser la célérité par 4 en basse fréquence.
  - texte: Non, il faut prendre la célérité de l'air seul
    pourquoi: L'eau impose l'inertie du mélange. La célérité de l'air seul n'a aucun sens ici.
---

## Enonce

Un sonar émet à $10\,\mathrm{kHz}$ à travers un rideau de bulles d'air près de la surface. Les bulles ont un rayon $a = 1\,\mathrm{mm}$. La fraction d'air vaut $10^{-3}$. L'équation de Wood donne une célérité de $362\,\mathrm{m/s}$.

## Question

Cette valeur est-elle valable pour le signal du sonar ?

## Formule

$$f_M = \frac{1}{2\pi a}\sqrt{\frac{3\gamma p_0}{\rho}}$$

## Explication

Avec $\gamma = 1{,}4$, $p_0 = 101\,325\,\mathrm{Pa}$ et $\rho = 1000\,\mathrm{kg/m^3}$, on trouve $f_M \approx 3{,}3\,\mathrm{kHz}$.

Wood suppose $f \ll f_M$ : le gaz se comprime en phase avec la pression. Ici $f \approx 3\,f_M$.

Au-dessus de la résonance, les bulles répondent en opposition de phase et leur inertie domine. La célérité du mélange repasse un peu au-dessus de celle de l'eau.

Près de $f_M$, l'atténuation est maximale. Un rideau réglé sur la bonne taille de bulles atténue donc bien plus qu'il ne ralentit.

## En pratique

Toujours comparer la fréquence aux résonances des bulles présentes. Un nuage réel contient une distribution de tailles : chaque classe agit autour de sa propre fréquence.

## Reference

Leighton, *The Acoustic Bubble*.

## Verification

```python
import math
fM = math.sqrt(3 * 1.4 * 101325 / 1000) / (2 * math.pi * 1e-3)
assert 3000 < fM < 3600
assert 10000 > 2.5 * fM
correct = 1
```
