---
schema_version: 0
id: aco-guide-001
type: numerique
domaine: acoustique
sous_domaine: guides
notions: [1]
niveau: 1
statut: brouillon
cours: cours-guides
tags: [fréquence de coupure, conduit circulaire, Bessel]
reponse: 670.1
unite: '\mathrm{Hz}'
tolerance: 1%
parametres:
  D: [0.3, 0.2, 0.5, 0.1, 0.4, 0.15]
---

## Enonce

Une gaine de ventilation circulaire a un diamètre de $[[D]]\,\mathrm{m}$. Ses parois sont rigides. L'air est à $20\,{}^\circ\mathrm{C}$ ($c = 343\,\mathrm{m/s}$). Le premier zéro de $J_1'$ vaut $j'_{11} = 1{,}841$.

## Question

Au-dessus de quelle fréquence le premier mode non plan se propage-t-il ?

## Formule

$$f_c = \frac{j'_{11}\,c}{2\pi a}$$

## Explication

Le rayon vaut $a = [[a]]\,\mathrm{m}$. On obtient $f_c = 1{,}841 \times 343/(2\pi \times [[a]]) \approx [[fc]]\,\mathrm{Hz}$. C'est le mode $(1,1)$ : une variation en $\cos\theta$ sur la circonférence. Sous cette fréquence, seule l'onde plane se propage. Le mode axisymétrique $(0,1)$ coupe plus haut, avec $j'_{01} = 3{,}832$.

## En pratique

Une mesure en onde plane (tube d'impédance, deux microphones) doit rester sous $f_c$. Au-dessus, un microphone placé sur un nœud du mode $(1,1)$ donne un niveau faux.

## Reference

Munjal, *Acoustics of Ducts and Mufflers*, 2e éd.

## Verification

```python
import numpy as np
from scipy.special import jnp_zeros
a = D/2
reponse = jnp_zeros(1, 1)[0]*343/(2*np.pi*a)
affiche = {"a": a, "fc": round(reponse)}
```
