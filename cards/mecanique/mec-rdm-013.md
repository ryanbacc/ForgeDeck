---
schema_version: 0
id: mec-rdm-013
type: numerique
domaine: mecanique
sous_domaine: rdm
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [flèche, poutre bi-appuyée, plat en acier]
reponse: 5.952
unite: '\mathrm{mm}'
tolerance: 2%
---

## Enonce

Un plat en acier de $40 \times 10\,\mathrm{mm}$ est posé à plat (hauteur 10 mm) sur deux appuis distants de $1\,\mathrm{m}$. Une force de $200\,\mathrm{N}$ s'applique au milieu. $E = 210\,\mathrm{GPa}$.

## Question

Quelle est la flèche au milieu ?

## Formule

$$I = \frac{b\,h^3}{12}$$

$$\delta = \frac{F L^3}{48\,E I}$$

## Explication

$I = 40 \times 10^3/12 \approx 3333\,\mathrm{mm^4} = 3{,}33\cdot10^{-9}\,\mathrm{m^4}$. Puis $\delta = 200 \times 1/(48 \times 210\cdot10^9 \times 3{,}33\cdot10^{-9}) \approx 5{,}95\,\mathrm{mm}$. Le même plat sur chant ($h = 40$ mm) aurait une flèche 16 fois plus petite, environ 0,37 mm.

## En pratique

Vérifier toujours les unités de $I$ : une erreur de $\mathrm{mm^4}$ en $\mathrm{m^4}$ donne un facteur $10^{12}$.

## Reference

W. C. Young, R. G. Budynas, *Roark's Formulas for Stress and Strain*, McGraw-Hill.

## Verification

```python
b, h, L, F, E = 0.04, 0.01, 1.0, 200.0, 210e9
I = b*h**3/12
reponse = F*L**3/(48*E*I)*1e3
```
