---
schema_version: 0
id: aco-mat-003
type: numerique
domaine: acoustique
sous_domaine: materiaux
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-traitements
tags: [absorbant à membrane, résonance, lame d'air]
reponse: 84.71
unite: '\mathrm{Hz}'
tolerance: 2%
parametres:
  m: [5, 10, 3, 8, 15, 2]
  dcm: [10, 4, 20, 15, 3, 10]
---

## Enonce

Un panneau souple de masse surfacique $m = [[m]]\,\mathrm{kg/m^2}$ est monté devant une lame d'air de $d = [[dcm]]\,\mathrm{cm}$. On néglige la raideur propre du panneau. Air : $\rho = 1{,}204\,\mathrm{kg/m^3}$, $c = 343\,\mathrm{m/s}$.

## Question

À quelle fréquence ce panneau absorbe-t-il le mieux ?

## Formule

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{\rho c^2}{m\,d}}$$

## Explication

La lame d'air agit comme un ressort de raideur surfacique $\rho c^2/d$. Le panneau est la masse.

$\rho c^2/(m d) = 141\,650/[[md]] = [[w2]]\,\mathrm{s^{-2}}$. Racine : $[[w]]\,\mathrm{rad/s}$. Donc $f_0 = [[f0]]\,\mathrm{Hz}$.

La formule pratique $60/\sqrt{m d}$ donne $[[fp]]\,\mathrm{Hz}$.

## En pratique

Ces panneaux traitent les modes graves d'une petite salle, là où les poreux minces sont inefficaces.

## Reference

Cox, D'Antonio, *Acoustic Absorbers and Diffusers*, 3e éd.

## Verification

```python
import math
g3 = lambda x: float(f"{x:.3g}")
md = m*dcm/100
w2 = 1.204*343**2/md
reponse = math.sqrt(w2)/(2*math.pi)
affiche = {"md": g3(md), "w2": round(w2, -2), "w": round(math.sqrt(w2)), "f0": round(reponse, 1),
           "fp": round(60/math.sqrt(md), 1)}
```
