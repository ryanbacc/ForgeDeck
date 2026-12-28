---
schema_version: 0
id: hyd-ant-002
type: numerique
domaine: hydroacoustique
sous_domaine: antennes
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-antennes
tags: [indice de directivité, gain d'antenne, bruit isotrope]
reponse: 15.05
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Une antenne linéaire de $8\,\mathrm{m}$ travaille à $3\,\mathrm{kHz}$ ($c = 1500\,\mathrm{m/s}$). Elle compte 32 capteurs au pas $\lambda/2$. Le bruit est isotrope.

## Question

Quel est l'indice de directivité de l'antenne ?

## Formule

$$DI \approx 10\log_{10}\frac{2L}{\lambda}$$

## Explication

$\lambda = 0{,}5\,\mathrm{m}$, donc $2L/\lambda = 32$ et $DI \approx 15{,}05\,\mathrm{dB}$. Au pas $\lambda/2$, on retrouve $10\log_{10} N$ avec $N = 32$. En bruit isotrope non corrélé entre capteurs, le gain d'antenne vaut aussi $15\,\mathrm{dB}$. Si le bruit est directif (trafic dans une direction), le gain réel diffère du $DI$.

## En pratique

Doubler la longueur d'une antenne linéaire apporte 3 dB de $DI$. Dans l'équation du sonar, ces 3 dB comptent comme 3 dB de bruit en moins.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
import math
reponse = 10*math.log10(2*8/0.5)
```
