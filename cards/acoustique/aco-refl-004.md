---
schema_version: 0
id: aco-refl-004
type: numerique
domaine: acoustique
sous_domaine: reflexion
notions: [5]
niveau: 2
statut: brouillon
cours: cours-ondes-planes
tags: [taux d'onde stationnaire, tube de Kundt, absorption]
reponse: 0.75
unite: ''
tolerance: 2%
widget_verso: onde-stationnaire
widget_params: {R: '[[Rw]]'}
parametres:
  TOS: [3, 2, 5, 1.5, 4, 9]
---

## Enonce

Dans un tube à ondes stationnaires (tube de Kundt), un échantillon ferme le bout du tube. Une sonde mobile mesure la pression. Le rapport entre pression maximale et pression minimale vaut [[TOS]].

## Question

Quel est le coefficient d'absorption de l'échantillon, en incidence normale ?

## Formule

$$\mathrm{TOS} = \frac{1 + |R|}{1 - |R|}$$

$$\alpha = 1 - |R|^2$$

## Explication

$|R| = (\mathrm{TOS} - 1)/(\mathrm{TOS} + 1) = [[R]]$. Donc $\alpha = 1 - [[R2]] = [[alpha]]$.

Le TOS ne donne que le module de $R$. La position du premier minimum donne sa phase, donc l'impédance de l'échantillon.

## En pratique

Cette méthode (ISO 10534-1) est lente : un point par fréquence. La méthode à deux microphones (ISO 10534-2) la remplace souvent.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd.

## Verification

```python
R = (TOS - 1)/(TOS + 1)
reponse = 1 - R**2
affiche = {"R": f"{R:.3g}", "R2": f"{R**2:.3g}", "alpha": f"{reponse:.3g}", "Rw": R}
```
