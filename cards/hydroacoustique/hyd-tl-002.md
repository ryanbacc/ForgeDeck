---
schema_version: 0
id: hyd-tl-002
type: ordre-grandeur
domaine: hydroacoustique
sous_domaine: pertes
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-propagation
tags: [absorption, Thorp, sulfate de magnésium]
reponse: 26
unite: '\mathrm{dB}'
facteur: 2
---

## Enonce

Un sonar émet à $10\,\mathrm{kHz}$ dans l'eau de mer. La cible est à $20\,\mathrm{km}$.

## Question

Ordre de grandeur de la perte due à la seule absorption, sur ce trajet aller ?

## Formule

$$\alpha \approx \frac{0{,}11 f^2}{1 + f^2} + \frac{44 f^2}{4100 + f^2}$$

## Explication

Formule de Thorp, $f$ en kHz, $\alpha$ en dB/kyd. À 10 kHz, la relaxation du sulfate de magnésium domine : $\alpha \approx 1{,}2\,\mathrm{dB/kyd} \approx 1{,}3\,\mathrm{dB/km}$.

Sur 20 km : environ $26\,\mathrm{dB}$. C'est le tiers de la divergence sphérique (86 dB).

## En pratique

L'absorption croît à peu près en $f^2$. C'est elle qui limite la portée des sonars haute fréquence, pas la divergence.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
f = 10
a = (0.11*f**2/(1 + f**2) + 44*f**2/(4100 + f**2)
     + 2.75e-4*f**2 + 0.003)
reponse = a*1.0936*20
```
