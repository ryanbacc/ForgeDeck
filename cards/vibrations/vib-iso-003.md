---
schema_version: 0
id: vib-iso-003
type: numerique
domaine: vibrations
sous_domaine: isolation
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-isolation
tags: [absorbeur dynamique, Den Hartog, amortissement optimal]
reponse: 12.73
unite: '\%'
tolerance: 2%
---

## Enonce

On ajoute un absorbeur dynamique à une structure. Sa masse vaut 5 % de la masse modale traitée ($\mu = 0{,}05$). On le règle selon Den Hartog.

## Question

Quel amortissement réduit faut-il donner à l'absorbeur, en pourcentage ?

## Formule

$$\zeta_\mathrm{opt} = \sqrt{\frac{3\mu}{8(1 + \mu)^3}}$$

## Explication

$\zeta_\mathrm{opt} = \sqrt{0{,}15/(8 \times 1{,}158)} = \sqrt{0{,}0162} = 0{,}127$, soit $12{,}7\,\%$.

L'accord optimal vaut $f_a = f_0/(1 + \mu) = 0{,}952\,f_0$.

Ce réglage rend égaux les deux pics de la réponse. Il minimise le maximum de l'amplification.

## En pratique

Un absorbeur léger demande un réglage fin. Avec $\mu = 0{,}05$, une erreur de 5 % sur l'accord dégrade nettement le résultat.

## Reference

Den Hartog, *Mechanical Vibrations*, 4e éd.

## Verification

```python
import numpy as np
mu = 0.05
reponse = 100*np.sqrt(3*mu/(8*(1 + mu)**3))
```
