---
schema_version: 0
id: mat-fs-005
type: qcm
domaine: maths
sous_domaine: fonctions-speciales
notions: [2]
niveau: 2
statut: brouillon
symboles: {x: argument-kr, p: pression, k: onde, r: distance, t: temps}
cours: cours-fonctions-speciales
tags: [Hankel, source linéique, champ proche, singularité logarithmique]
graphe: {y: abs(2/pi*ln(x/2)), x: [x, 0.0001, 0.3, kr, log], axe: '|Y₀(kr)|', en: 0.01}
choix:
  - texte: En $1/\sqrt{r}$
    pourquoi: 'Comportement en champ lointain ($kr \gg 1$), pas près de l''axe.'
  - texte: En $1/r$
    pourquoi: "C'est la singularité d'une source ponctuelle en 3D, pas d'une source linéique."
  - texte: "En $\\ln(kr)$ : singularité logarithmique"
    correct: true
  - texte: Constante, sans singularité
    pourquoi: "Ce serait $J_0$, qui est régulière. La partie $Y_0$ de $H_0^{(2)}$ diverge en 0."
---

## Enonce

Une source linéique infinie pulse dans un fluide. Le champ de pression vaut $p \propto H_0^{(2)}(kr)$, convention $e^{j\omega t}$. On regarde le champ très près de l'axe, avec $kr \ll 1$.

## Question

Comment varie l'amplitude de la pression avec $r$ dans cette zone ?

## Formule

$$H_0^{(2)} = J_0 - jY_0$$

$$Y_0(x) \approx \frac{2}{\pi}\ln\frac{x}{2}$$

## Explication

Pour $x \ll 1$, $J_0(x) \approx 1$ reste borné. $Y_0(x)$ diverge comme $\ln x$. Le terme dominant est donc $-jY_0$, qui varie comme $\ln(kr)$.

La singularité logarithmique est plus faible que la singularité en $1/r$ de la source ponctuelle. Loin de l'axe, l'asymptote de Hankel donne la décroissance en $1/\sqrt{kr}$.

## En pratique

Un code de calcul 2D (BEM, éléments finis) doit traiter cette singularité logarithmique dans l'intégration près de la source. Une règle de Gauss standard converge mal.

## Reference

Abramowitz, Stegun, *Handbook of Mathematical Functions*.
