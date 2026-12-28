---
schema_version: 0
id: aco-guide-001
type: qcm
domaine: acoustique
sous_domaine: guides
notions: [1]
niveau: 1
statut: brouillon
symboles: {f_c: coupure, c: son, a: rayon, theta: incidence}
cours: cours-guides
tags: [compréhension, fréquence de coupure, conduit, sens physique]
schema: [conduit, gaine, '', onde plane]
graphe: {y: 1.841*343/(pi*d), x: [d, 0.1, 1, diamètre (m)], axe: coupure (Hz), en: 0.3}
choix:
  - texte: 'Quand la gaine est plus longue que la longueur d''onde'
    pourquoi: 'La longueur ne joue pas. C''est la largeur qui limite les modes.'
  - texte: 'Quand la longueur d''onde dépasse la largeur'
    pourquoi: 'C''est l''inverse. Une onde trop longue ne peut pas varier d''un bord à l''autre.'
  - texte: 'Jamais, car les parois sont rigides'
    pourquoi: 'Les parois rigides guident ces modes. Elles ne les interdisent pas.'
  - texte: 'Quand une demi-longueur d''onde tient à peu près dans la largeur'
    correct: true
---

## Enonce

Une gaine de ventilation a des parois rigides. En basse fréquence, seule l'onde plane y passe.

## Question

Quand un autre mode peut-il se propager ?

## Formule

$$f_c = \frac{j'_{11}\,c}{2\pi a}$$

## Explication

**Le mot.** La coupure est la fréquence au-dessous de laquelle un mode s'éteint au lieu de se propager.

**L'image.** De l'eau qui balance d'un bord à l'autre d'une bassine. Pour ce balancement, il faut la place d'une demi-vague.

**Ce qui joue.** Diamètre ×2 : coupure ÷2. Célérité ×2 : coupure ×2. La longueur du conduit ne joue pas.

**La même idée ailleurs.** Un guide d'ondes radio et une fibre optique ont la même règle : c'est la largeur, comparée à la longueur d'onde, qui choisit les modes.

## Calcul

**Données.** Une gaine de ventilation circulaire a un diamètre de $0{,}3\,\mathrm{m}$. Ses parois sont rigides. L'air est à $20\,{}^\circ\mathrm{C}$ ($c = 343\,\mathrm{m/s}$). Le premier zéro de $J_1'$ vaut $j'_{11} = 1{,}841$.

Le rayon vaut $a = 0{,}15\,\mathrm{m}$. On obtient $f_c = 1{,}841 \times 343/(2\pi \times 0{,}15) \approx 670\,\mathrm{Hz}$. C'est le mode $(1,1)$ : une variation en $\cos\theta$ sur la circonférence. Sous cette fréquence, seule l'onde plane se propage. Le mode axisymétrique $(0,1)$ coupe plus haut, avec $j'_{01} = 3{,}832$.

## En pratique

Repère : 30 cm de diamètre dans l'air donnent 670 Hz. Une mesure en onde plane doit rester sous cette fréquence.

## Reference

Munjal, *Acoustics of Ducts and Mufflers*, 2e éd.

## Verification

```python
D = 0.3
import numpy as np
from scipy.special import jnp_zeros
a = D/2
reponse = jnp_zeros(1, 1)[0]*343/(2*np.pi*a)
affiche = {"a": a, "fc": round(reponse)}
assert abs(reponse - 670.1) <= 0.02*abs(reponse)
assert abs((343/reponse/2)/0.3 - 0.85) < 0.01
correct = 3
```
