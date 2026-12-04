---
schema_version: 0
id: vib-ale-005
type: numerique
domaine: vibrations
sous_domaine: aleatoire
notions: [3]
niveau: 1
statut: brouillon
cours: cours-aleatoire
tags: [loi normale, 3 sigma, facteur de crête]
reponse: 0.27
unite: '\%'
tolerance: 3%
---

## Enonce

Une réponse vibratoire aléatoire suit une loi gaussienne de moyenne nulle et d'écart-type $\sigma$.

## Question

Quelle fraction du temps sa valeur instantanée dépasse-t-elle $3\sigma$ en valeur absolue ?

## Formule

$$P(|x| > 3\sigma) = 2\,(1 - \Phi(3))$$

## Explication

$\Phi(3) = 0{,}99865$. Donc $P = 2 \times 0{,}00135 = 0{,}27\,\%$.

Sur une réponse à 100 Hz pendant une heure, cela fait environ 1000 dépassements. Le pic maximal sur la durée dépasse donc $3\sigma$ : souvent $4$ à $4{,}5\sigma$.

## En pratique

Dimensionner à $3\sigma$ convient pour une contrainte statique équivalente. Pour la fatigue, il faut tout l'histogramme des cycles.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 3.

## Verification

```python
from scipy.stats import norm
reponse = 2*norm.sf(3)*100
```
