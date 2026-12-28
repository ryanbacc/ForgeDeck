---
schema_version: 0
id: vac-coq-001
type: qcm
domaine: vibroacoustique
sous_domaine: coques
notions: [1]
niveau: 1
statut: brouillon
symboles: {f_r: anneau, a: rayon, E: young, rho: solide, nu: poisson}
cours: cours-coques
tags: [compréhension, fréquence d'anneau, cylindre, sens physique]
graphe: {y: c/(2*pi*a), x: [a, 0.05, 5, rayon (m), log], p: [c, 1500, 5500, 5400, célérité dans la paroi (m/s)], axe: [fréquence d'anneau (Hz), log], en: 1}
choix:
  - texte: "La flexion de la paroi va aussi vite que le son dans l'air"
    pourquoi: "Ça, c'est la coïncidence, à la fréquence critique. Elle dépend de l'épaisseur, pas du rayon."
  - texte: "L'air enfermé dans le cylindre entre en résonance"
    pourquoi: "La fréquence d'anneau existe aussi sans air. Elle vient de la paroi seule."
  - texte: "La section s'ovalise, sur le mode n = 2"
    pourquoi: "L'ovalisation est une flexion, bien plus souple. Sur un cylindre mince, elle apparaît beaucoup plus bas en fréquence."
  - texte: "L'onde de compression fait un tour en une période"
    correct: true
---

## Enonce

Un cylindre mince en acier a une fréquence particulière, dite **fréquence d'anneau**.

## Question

Que se passe-t-il à cette fréquence ?

## Formule

$$f_r = \frac{c_L}{2\pi a}$$

## Explication

**Le mot.** La fréquence d'anneau est celle où tout le cercle se dilate et se contracte ensemble.

**L'image.** Une cage thoracique qui respire : tout le cercle se dilate, puis se contracte.

**Le sens de la formule.** $2\pi a$ est le tour du cylindre et $c_L$ la vitesse de l'onde de compression dans la paroi. $f_r$ compte donc les tours par seconde. Un rayon double donne une fréquence moitié. L'épaisseur n'intervient pas.

**La frontière.** Sous $f_r$, la courbure raidit la paroi. Bien au-dessus, la coque se comporte comme une plaque plane.

**La même idée ailleurs.** Une résonance naît toujours quand l'onde revient en phase après un tour : tuyau, corde ou anneau.

## Calcul

Acier, rayon de 3 m : $c_L = \sqrt{E/(\rho(1-\nu^2))} = 5422\,\mathrm{m/s}$. Donc $f_r = 5422/(2\pi \times 3) = 288\,\mathrm{Hz}$.

## En pratique

Repère pour l'acier : environ 860 Hz divisés par le rayon en mètres. Un rayon de 3 m donne un peu moins de 300 Hz.

## Reference

Leissa, *Vibration of Shells*, NASA SP-288.

## Verification

```python
import math
cL = math.sqrt(210e9/(7850*(1 - 0.3**2)))
assert abs(cL/(2*math.pi) - 860) < 5
assert 280 < cL/(2*math.pi*3) < 300
correct = 3
```
