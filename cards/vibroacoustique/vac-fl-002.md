---
schema_version: 0
id: vac-fl-002
type: qcm
domaine: vibroacoustique
sous_domaine: fluide-lourd
notions: [3]
niveau: 1
statut: brouillon
symboles: {f_c: coincidence, c: son, D: flexion}
cours: cours-rayonnement
tags: [compréhension, fréquence critique, eau, ordre de grandeur]
schema: [plaque, eau, eau]
graphe: {y: c**2*sqrt(3)/(pi*5422*h/1000), x: [c, 300, 1600, célérité du fluide (m/s)], p: [h, 2, 30, 10, épaisseur (mm)], axe: [fréquence critique (Hz), log], en: 343}
choix:
  - texte: 'Environ 4 fois plus haut'
    pourquoi: '4 est le rapport des célérités. La fréquence critique varie comme son carré.'
  - texte: 'Environ 20 fois plus haut'
    correct: true
  - texte: 'Au même endroit'
    pourquoi: 'La tôle est la même, mais le son qu''elle doit rattraper va plus vite.'
  - texte: 'Environ 20 fois plus bas'
    pourquoi: 'L''onde de flexion doit aller plus vite pour rattraper le son. Il lui faut donc une fréquence plus haute.'
---

## Enonce

Une tôle a sa fréquence critique vers 1,2 kHz dans l'air. On la plonge dans l'eau, où le son va environ 4 fois plus vite.

## Question

Où se retrouve sa fréquence critique ?

## Formule

$$f_c = \frac{c^2}{2\pi}\sqrt{\frac{m''}{D}}$$

## Explication

**Le mot.** Sous la fréquence critique, la tôle rayonne mal : ses creux et ses bosses se compensent.

**L'image.** La même course, mais contre un son 4 fois plus rapide. L'onde de flexion n'accélère que comme la racine de la fréquence : il lui faut $4{,}3^2$ fois plus de fréquence.

**Ce qui joue.** Célérité du fluide ×2 : $f_c$ ×4. Épaisseur ×2 : $f_c$ ÷2. Une coque de navire reste donc sous $f_c$ presque partout en basse fréquence.

**La limite.** On néglige ici la masse d'eau ajoutée, qui ralentit encore la flexion.

**La même idée ailleurs.** Même carré que pour une distance de freinage : rouler 2 fois plus vite demande 4 fois plus de route.

## Calcul

**Données.** Une plaque d'acier de $10\,\mathrm{mm}$ a une fréquence critique d'environ $1{,}2\,\mathrm{kHz}$ dans l'air. On la place dans l'eau ($c = 1480\,\mathrm{m/s}$). On néglige l'effet de la masse ajoutée sur la vitesse des ondes de flexion.

$f_c$ varie comme $c^2$. Rapport : $(1480/343)^2 = 18{,}6$. Donc $f_c \approx 1{,}2 \times 18{,}6 \approx 22\,\mathrm{kHz}$.

Dans la bande sonar basse fréquence, une coque est donc presque toujours sous sa fréquence critique.

## En pratique

Dans l'eau, le rayonnement d'une coque vient surtout des discontinuités : raidisseurs, bords, points d'attache des machines.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.

## Verification

```python
import numpy as np
D = 210e9*0.01**3/(12*0.91)
reponse = 1480**2/(2*np.pi)*np.sqrt(78.5/D)
assert abs(reponse - 22300.0) <= 0.02*abs(reponse)
correct = 1
```
