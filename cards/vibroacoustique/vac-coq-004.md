---
schema_version: 0
id: vac-coq-004
type: numerique
domaine: vibroacoustique
sous_domaine: coques
notions: [3]
niveau: 3
statut: brouillon
cours: cours-coques
tags: [coque raidie, longueur d'onde de flexion, modes de panneau]
reponse: 218.5
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Une coque en acier de $8\,\mathrm{mm}$ est raidie par des couples espacés de $0{,}6\,\mathrm{m}$. $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$. On néglige la courbure pour les panneaux.

## Question

À quelle fréquence la longueur d'onde de flexion de la tôle égale-t-elle l'espacement des couples ?

## Formule

$$\omega = k_b^2\sqrt{\frac{D}{\rho h}}$$

$$D = \frac{E h^3}{12(1-\nu^2)}$$

## Explication

$D = 9846\,\mathrm{N{\cdot}m}$ et $\rho h = 62{,}8\,\mathrm{kg/m^2}$. Donc $\sqrt{D/\rho h} = 12{,}5\,\mathrm{m^2/s}$.

$k_b = 2\pi/0{,}6 = 10{,}47\,\mathrm{rad/m}$.

$f = k_b^2 \times 12{,}5/(2\pi) = 219\,\mathrm{Hz}$.

Au-dessus, les panneaux entre couples vibrent presque indépendamment. Les couples deviennent des lignes quasi fixes.

## En pratique

Sous cette fréquence, il faut modéliser la coque raidie globalement. Au-dessus, un modèle de panneaux (ou la SEA) convient.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.

## Verification

```python
import math
h = 0.008
D = 210e9*h**3/(12*(1 - 0.3**2))
k = 2*math.pi/0.6
reponse = k**2*math.sqrt(D/(7850*h))/(2*math.pi)
```
