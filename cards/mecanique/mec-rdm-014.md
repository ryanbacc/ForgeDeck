---
schema_version: 0
id: mec-rdm-014
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [5]
niveau: 2
statut: brouillon
masque: true
cours: cours-rdm
tags: [von Mises, cisaillement pur, limite élastique]
choix:
  - texte: 300 MPa
    pourquoi: C'est la limite en traction. En cisaillement pur, von Mises donne une limite plus basse.
  - texte: 150 MPa
    pourquoi: C'est le critère de Tresca (Re/2), plus prudent que von Mises.
  - texte: 173 MPa
    detail: Re/√3
    correct: true
  - texte: 212 MPa
    pourquoi: C'est Re/√2. Le facteur de von Mises en cisaillement est √3.
---

## Enonce

Un arbre en acier travaille en torsion pure. Sa limite élastique en traction vaut $R_e = 300\,\mathrm{MPa}$.

## Question

Selon von Mises, à quelle contrainte de cisaillement commence-t-il à plastifier ?

## Formule

$$\sigma_\mathrm{VM} = \sqrt{\sigma^2 + 3\tau^2}$$

$$\tau_e = \frac{R_e}{\sqrt3}$$

## Explication

En cisaillement pur, $\sigma = 0$. Le critère donne $\sqrt3\,\tau = R_e$, soit $\tau_e = 300/\sqrt3 \approx 173\,\mathrm{MPa}$. Le critère de Tresca donne $R_e/2 = 150\,\mathrm{MPa}$. Les essais sur les métaux ductiles tombent entre les deux, plus près de von Mises.

## En pratique

Pour un arbre qui transmet un couple, on dimensionne avec environ $0{,}58\,R_e$, divisé par le coefficient de sécurité.

## Reference

J. Lemaitre, J.-L. Chaboche, *Mécanique des matériaux solides*, Dunod.

## Verification

```python
import math
tau = 300/math.sqrt(3)
assert abs(tau - 173.2) < 0.1
correct = 2
```
