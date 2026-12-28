---
schema_version: 0
id: hel-sim-004
type: numerique
domaine: helices
sous_domaine: similitude
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-similitude
tags: [ITTC 1957, facteur de forme, extrapolation]
reponse: 0.002388
unite: ''
tolerance: 1%
---

## Enonce

Au bassin, le modèle a un Reynolds $Re_m = 5 \times 10^{6}$. Le navire a $Re_s = 2 \times 10^{9}$. Le facteur de forme vaut $1 + k = 1{,}2$. On utilise la ligne ITTC 1957.

## Question

De combien faut-il réduire le coefficient de résistance totale pour passer au navire, hors rugosité et air ?

## Formule

$$C_F = \frac{0{,}075}{(\log_{10} Re - 2)^2}$$

$$\Delta C = (1 + k)(C_{F,m} - C_{F,s})$$

## Explication

$C_{F,m} = 0{,}075/4{,}70^2 = 3{,}40 \times 10^{-3}$. $C_{F,s} = 0{,}075/7{,}30^2 = 1{,}41 \times 10^{-3}$. On obtient $\Delta C = 1{,}2 \times 1{,}99 \times 10^{-3} \approx 2{,}39 \times 10^{-3}$. La résistance de vagues, supposée en similitude de Froude, ne change pas de coefficient.

## En pratique

On ajoute ensuite la correction de rugosité et la résistance de l'air. Pour l'hélice, l'ITTC 1978 corrige aussi $K_T$ et $K_Q$.

## Reference

ITTC, *Recommended Procedures: 1978 ITTC Performance Prediction Method*.

## Verification

```python
import math
cf = lambda r: 0.075/(math.log10(r) - 2)**2
reponse = 1.2*(cf(5e6) - cf(2e9))
```
