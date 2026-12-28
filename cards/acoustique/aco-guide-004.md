---
schema_version: 0
id: aco-guide-004
type: qcm
domaine: acoustique
sous_domaine: guides
notions: [4]
niveau: 1
statut: brouillon
symboles: {X: chambre, m: sections, k: onde, L: longueur, f: frequence, c: son, 'n': entier}
cours: cours-guides
tags: [compréhension, silencieux, chambre d'expansion, rapport de sections]
graphe: {y: 10*log10(1+0.25*(m-1/m)**2*sin(2*pi*f*0.5/343)**2), x: [f, 0, 700, fréquence (Hz)], p: [m, 2, 20, 9, rapport des sections], axe: perte (dB), en: 171.5}
schema: [conduit, entrée, chambre vide, sortie]
choix:
  - texte: 'Le rapport des sections'
    correct: true
  - texte: 'La longueur de la chambre'
    pourquoi: 'Elle fixe les fréquences où il est efficace, pas la hauteur du maximum.'
  - texte: 'L''épaisseur des parois'
    pourquoi: 'Les parois sont supposées rigides. Le bruit reste dans le conduit.'
  - texte: 'La dissipation dans la chambre'
    pourquoi: 'La chambre vide ne dissipe presque rien. Elle renvoie le son vers la source.'
---

## Enonce

Un silencieux simple est une chambre large entre deux tuyaux étroits. Il est vide, sans absorbant.

## Question

Qu'est-ce qui fixe sa perte **maximale** ?

## Formule

$$TL = 10\log_{10}(1 + X)$$

$$X = \tfrac14\big(m - \tfrac1m\big)^2\sin^2 kL$$

## Explication

**Le mot.** La perte en transmission compare l'énergie qui arrive à celle qui passe.

**L'image.** Un écho de couloir. À chaque changement brusque de largeur, une partie de l'onde fait demi-tour.

**Ce qui joue.** Rapport des sections ×2 : environ +6 dB, s'il est déjà grand. Longueur ×2 : même maximum, mais à une fréquence deux fois plus basse. Quand une demi-onde tient juste dans la chambre, elle devient transparente.

**La limite.** La formule suppose une onde plane, donc une fréquence sous la coupure de la chambre.

**La même idée ailleurs.** C'est un problème d'impédance, comme à l'interface air-eau : changer de section brutalement, c'est changer d'impédance.

## Calcul

**Données.** Un silencieux simple est une chambre d'expansion de $0{,}5\,\mathrm{m}$ de long. Son diamètre est 3 fois celui du tuyau d'entrée et de sortie. On reste en onde plane. On néglige l'écoulement et les pertes.

Le rapport des sections vaut $m = 3^2 = 9$. Le maximum a lieu quand $\sin^2 kL = 1$. On obtient $TL = 10\log_{10}(1 + 0{,}25 \times 8{,}89^2) = 10\log_{10}(20{,}75) \approx 13{,}2\,\mathrm{dB}$. Le premier maximum est à $f = c/4L \approx 172\,\mathrm{Hz}$. La perte est nulle quand $kL = n\pi$, par exemple à $343\,\mathrm{Hz}$.

## En pratique

Pour gagner plus, on augmente $m$ ou on met plusieurs chambres. Les creux à $kL = n\pi$ se comblent avec des tubes prolongés dans la chambre. Au-dessus de la coupure de la chambre, la formule n'est plus valide.

## Reference

Munjal, *Acoustics of Ducts and Mufflers*, 2e éd.

## Verification

```python
Lc = 0.5
rd = 3
import numpy as np
g3 = lambda x: float(f"{x:.3g}")
m = rd**2
X = 0.25*(m - 1/m)**2
reponse = 10*np.log10(1 + X)
affiche = {"m": m, "d": g3(m - 1/m), "X1": float(f"{1 + X:.4g}"), "TL": round(reponse, 1),
           "f1": round(343/(4*Lc)), "f2": round(343/(2*Lc))}
assert abs(reponse - 13.17) <= 0.02*abs(reponse)
TL = lambda m: 10*math.log10(1 + 0.25*(m - 1/m)**2) if 'math' in globals() else None
import math
assert abs(TL(18) - TL(9) - 6) < 0.2
correct = 0
```
