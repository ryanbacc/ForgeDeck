---
schema_version: 0
id: vac-sea-002
type: numerique
domaine: vibroacoustique
sous_domaine: sea
notions: [2]
niveau: 1
statut: brouillon
cours: cours-sea
tags: [réciprocité, facteur de couplage, densité modale]
reponse: 0.0025
unite: ''
tolerance: 2%
---

## Enonce

Deux sous-systèmes sont couplés. Le sous-système 1 a une densité modale $n_1 = 0{,}5\,\mathrm{modes/Hz}$, le 2 a $n_2 = 2\,\mathrm{modes/Hz}$. Le facteur de couplage de 1 vers 2 vaut $\eta_{12} = 0{,}01$.

## Question

Que vaut $\eta_{21}$ ?

## Formule

$$n_1\,\eta_{12} = n_2\,\eta_{21}$$

## Explication

$\eta_{21} = n_1\,\eta_{12}/n_2 = 0{,}5 \times 0{,}01/2 = 0{,}0025$.

Le sous-système qui a le plus de modes a le plus petit facteur de couplage vers l'autre. La puissance échangée, elle, ne dépend que de l'écart d'énergie modale.

## En pratique

On ne calcule qu'un des deux facteurs. La réciprocité donne l'autre et assure la cohérence du modèle.

## Reference

Lyon, DeJong, *Theory and Application of Statistical Energy Analysis*, 2e éd.

## Verification

```python
reponse = 0.5*0.01/2
```
