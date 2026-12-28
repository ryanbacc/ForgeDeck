---
schema_version: 0
id: vib-cont-001
type: numerique
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 1
statut: brouillon
masque: true
cours: cours-continus
tags: [poutre bi-appuyée, Euler-Bernoulli, fréquence propre]
reponse: 5.86
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Un plat d'acier de $2\,\mathrm{m}$ repose sur deux appuis simples à ses extrémités. Section : $50 \times 10\,\mathrm{mm}$, il fléchit dans le sens de la faible épaisseur. Acier : $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$.

## Question

Quelle est sa première fréquence propre de flexion ?

## Formule

$$f_1 = \frac{\pi}{2L^2}\sqrt{\frac{EI}{\rho A}}$$

$$I = \frac{b h^3}{12}$$

## Explication

$I = 0{,}05 \times 0{,}01^3/12 = 4{,}17\cdot10^{-9}\,\mathrm{m^4}$. $A = 5\cdot10^{-4}\,\mathrm{m^2}$.

$\sqrt{EI/(\rho A)} = \sqrt{875/3{,}93} = 14{,}9\,\mathrm{m^2/s}$. Donc $f_1 = (\pi/8) \times 14{,}9 = 5{,}86\,\mathrm{Hz}$.

Le rapport $L/h = 200$ est grand : Euler-Bernoulli est valable.

## En pratique

$f_1$ varie comme $h/L^2$. Doubler l'épaisseur double la fréquence. Doubler la portée la divise par 4.

## Reference

Blevins, *Formulas for Natural Frequency and Mode Shape*.

## Verification

```python
import numpy as np
I = 0.05*0.01**3/12
A = 0.05*0.01
reponse = np.pi/(2*4)*np.sqrt(210e9*I/(7850*A))
```
