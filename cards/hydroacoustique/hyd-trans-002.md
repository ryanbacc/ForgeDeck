---
schema_version: 0
id: hyd-trans-002
type: numerique
domaine: hydroacoustique
sous_domaine: transducteurs
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-transducteurs
tags: [Tonpilz, résonance, bande passante]
reponse: 2516
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Un Tonpilz a une pile de céramiques de raideur $K = 4 \times 10^{8}\,\mathrm{N/m}$. La masse de tête, masse ajoutée d'eau comprise, vaut $0{,}1\,\mathrm{kg}$. La contre-masse est très lourde. Le facteur de qualité mécanique en charge vaut $Q_m = 4$.

## Question

Quelle est la bande passante à −3 dB ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{K}{M}}$$

$$\Delta f = \frac{f_0}{Q_m}$$

## Explication

$f_0 = \sqrt{4 \times 10^{9}}/(2\pi) \approx 10{,}07\,\mathrm{kHz}$. La bande vaut $10\,066/4 \approx 2{,}5\,\mathrm{kHz}$. La contre-masse lourde reste presque immobile : seule la tête bouge. La charge de l'eau (résistance de rayonnement) fixe en grande partie $Q_m$.

## En pratique

Un $Q_m$ bas élargit la bande mais réduit le niveau à la résonance. On choisit selon le besoin : sonar large bande ou émission puissante à fréquence fixe.

## Reference

Sherman, Butler, *Transducers and Arrays for Underwater Sound*, Springer.

## Verification

```python
import math
f0 = math.sqrt(4e8/0.1)/(2*math.pi)
reponse = f0/4
```
