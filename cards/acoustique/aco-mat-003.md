---
schema_version: 0
id: aco-mat-003
type: numerique
domaine: acoustique
sous_domaine: materiaux
notions: [2]
niveau: 2
statut: brouillon
cours: cours-traitements
tags: [absorbant à membrane, résonance, lame d'air]
reponse: 84.71
unite: '\mathrm{Hz}'
tolerance: 2%
---

## Enonce

Un panneau souple de masse surfacique $m = 5\,\mathrm{kg/m^2}$ est monté devant une lame d'air de $d = 10\,\mathrm{cm}$. On néglige la raideur propre du panneau. Air : $\rho = 1{,}204\,\mathrm{kg/m^3}$, $c = 343\,\mathrm{m/s}$.

## Question

À quelle fréquence ce panneau absorbe-t-il le mieux ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{\rho c^2}{m\,d}}$$

## Explication

La lame d'air agit comme un ressort de raideur surfacique $\rho c^2/d$. Le panneau est la masse.

$\rho c^2/(m d) = 141\,650/0{,}5 = 283\,300\,\mathrm{s^{-2}}$. Racine : $532\,\mathrm{rad/s}$. Donc $f_0 = 84{,}7\,\mathrm{Hz}$.

La formule pratique $60/\sqrt{m d}$ donne $84{,}9\,\mathrm{Hz}$.

## En pratique

Ces panneaux traitent les modes graves d'une petite salle, là où les poreux minces sont inefficaces.

## Reference

Cox, D'Antonio, *Acoustic Absorbers and Diffusers*, 3e éd.

## Verification

```python
import math
reponse = math.sqrt(1.204*343**2/(5*0.1))/(2*math.pi)
```
