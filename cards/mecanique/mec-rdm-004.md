---
schema_version: 0
id: mec-rdm-004
type: numerique
domaine: mecanique
sous_domaine: rdm
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [flèche, console, rigidité]
reponse: 14.9
unite: '\mathrm{mm}'
tolerance: 2%
---

## Enonce

Une console en acier de $1\,\mathrm{m}$ ($E = 210\,\mathrm{GPa}$) a une section $20 \times 40\,\mathrm{mm}$, fléchie selon la hauteur : $I = 1{,}07\cdot10^{-7}\,\mathrm{m^4}$. Elle porte $1\,\mathrm{kN}$ à son bout.

## Question

Quelle est la flèche en bout ?

## Formule

$$\delta = \frac{F L^3}{3 E I}$$

## Explication

$\delta = 1000 \times 1/(3 \times 210\cdot10^9 \times 1{,}07\cdot10^{-7}) = 0{,}0149\,\mathrm{m} = 14{,}9\,\mathrm{mm}$.

La raideur statique en bout vaut $3EI/L^3 = 67\,\mathrm{kN/m}$.

## En pratique

Cette raideur et la masse en bout donnent une estimation rapide de la première fréquence propre : $f \approx \frac{1}{2\pi}\sqrt{k/m}$.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
I = 0.02*0.04**3/12
reponse = 1000/(3*210e9*I)*1000
```
