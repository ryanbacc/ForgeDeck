---
schema_version: 0
id: mec-rdm-005
type: numerique
domaine: mecanique
sous_domaine: rdm
notions: [5]
niveau: 2
statut: brouillon
masque: true
cours: cours-rdm
tags: [von Mises, contrainte équivalente, coefficient de sécurité]
reponse: 132.3
unite: '\mathrm{MPa}'
tolerance: 2%
---

## Enonce

Un arbre subit, au point le plus chargé, une contrainte normale $\sigma = 100\,\mathrm{MPa}$ (flexion) et une contrainte de cisaillement $\tau = 50\,\mathrm{MPa}$ (torsion).

## Question

Quelle est la contrainte équivalente de von Mises ?

## Formule

$$\sigma_\mathrm{VM} = \sqrt{\sigma^2 + 3\tau^2}$$

## Explication

$\sigma_\mathrm{VM} = \sqrt{100^2 + 3 \times 50^2} = \sqrt{17\,500} = 132\,\mathrm{MPa}$.

Avec $R_e = 235\,\mathrm{MPa}$, le coefficient de sécurité vaut $235/132 = 1{,}78$.

Additionner simplement $\sigma$ et $\tau$ (150 MPa) serait faux : ce ne sont pas des grandeurs de même nature.

## En pratique

Von Mises vaut pour les matériaux ductiles. Pour un matériau fragile (fonte), on utilise plutôt la contrainte principale maximale.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
import numpy as np
reponse = np.sqrt(100**2 + 3*50**2)
```
