---
schema_version: 0
id: hel-sim-002
type: numerique
domaine: helices
sous_domaine: similitude
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-similitude
tags: [Reynolds, Froude, effet d'échelle]
reponse: 89.44
unite: ''
tolerance: 1%
---

## Enonce

Une maquette à l'échelle $\lambda = 20$ est essayée à même nombre de Froude que le navire. L'eau a la même viscosité dans les deux cas.

## Question

Quel est le rapport des nombres de Reynolds, navire sur modèle ?

## Formule

$$\frac{Re_s}{Re_m} = \frac{V_s L_s}{V_m L_m} = \lambda^{3/2}$$

## Explication

Même Froude donne $V_s/V_m = \sqrt\lambda$. Le rapport des longueurs vaut $\lambda$. Le rapport des Reynolds vaut donc $20^{1{,}5} \approx 89$. Respecter les deux à la fois demanderait un fluide 89 fois moins visqueux que l'eau : c'est impossible. On respecte Froude et on corrige le frottement.

## En pratique

Le modèle a une couche limite plus épaisse et en partie laminaire. On place des stimulateurs de turbulence et on applique la méthode ITTC.

## Reference

Carlton, *Marine Propellers and Propulsion*, 4e éd.

## Verification

```python
reponse = 20**1.5
```
