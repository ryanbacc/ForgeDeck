---
schema_version: 0
id: mec-mat-003
type: qcm
domaine: mecanique
sous_domaine: materiaux
notions: [2]
niveau: 2
statut: brouillon
symboles: {E: young, rho: solide}
cours: cours-materiaux
tags: [module spécifique, aluminium, titane]
choix:
  - texte: L'aluminium
    pourquoi: "Il est 3 fois plus léger que l'acier, mais aussi 3 fois moins rigide."
  - texte: Le titane
    pourquoi: "Son E/ρ vaut environ 25 MJ/kg, comme les deux autres. Son atout est la résistance spécifique."
  - texte: L'acier
    pourquoi: "Il a le plus grand E, mais aussi la plus grande masse volumique."
  - texte: Aucun, ils se valent à 10 % près
    detail: environ 25 MJ/kg
    correct: true
---

## Enonce

On compare le module spécifique $E/\rho$ de trois métaux. Acier : $210\,\mathrm{GPa}$, $7850\,\mathrm{kg/m^3}$. Aluminium : $70\,\mathrm{GPa}$, $2700\,\mathrm{kg/m^3}$. Titane : $110\,\mathrm{GPa}$, $4430\,\mathrm{kg/m^3}$.

## Question

Lequel a le module spécifique nettement le plus élevé ?

## Formule

$$\frac{E}{\rho}\ \text{en}\ \mathrm{MJ/kg}$$

## Explication

Acier : 26,8. Aluminium : 25,9. Titane : 24,8. Les trois valeurs sont à moins de 10 % l'une de l'autre.

À même masse et même forme de section, une barre en traction a la même raideur dans les trois métaux. La célérité des ondes longitudinales, $\sqrt{E/\rho}$, est aussi proche : environ $5000\,\mathrm{m/s}$.

## En pratique

Pour gagner en rigidité à masse égale, il faut changer la forme (section creuse, raidisseurs) ou passer aux composites carbone. Changer de métal ne suffit pas.

## Reference

Ashby, *Materials Selection in Mechanical Design*.
