---
schema_version: 0
id: mec-ef-002
type: numerique
domaine: mecanique
sous_domaine: elements-finis
notions: [2]
niveau: 1
statut: brouillon
symboles: {'n': gauss}
cours: cours-elements-finis
tags: [intégration de Gauss, quadrature]
reponse: 3
unite: ''
tolerance: 1%
---

## Enonce

Pour un élément 1D, on doit intégrer exactement un polynôme de degré 5.

## Question

Combien de points de Gauss faut-il au minimum ?

## Formule

$$\deg_\mathrm{max} = 2n - 1$$

## Explication

$n$ points de Gauss intègrent exactement les polynômes jusqu'au degré $2n - 1$. Pour le degré 5 : $2n - 1 \ge 5$, donc $n = 3$.

La méthode choisit à la fois les positions et les poids des points : d'où ce gain par rapport aux trapèzes.

## En pratique

Une intégration réduite (moins de points) assouplit l'élément et combat le verrouillage. Mais elle peut créer des modes parasites à énergie nulle (hourglass).

## Reference

Zienkiewicz, Taylor, *The Finite Element Method*, vol. 1.

## Verification

```python
import math
reponse = math.ceil((5 + 1)/2)
```
