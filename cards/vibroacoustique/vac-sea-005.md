---
schema_version: 0
id: vac-sea-005
type: numerique
domaine: vibroacoustique
sous_domaine: sea
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-sea
tags: [bilan de puissance, deux sous-systèmes, rapport d'énergie]
reponse: -4.39
unite: '\mathrm{dB}'
tolerance: 2%
---

## Enonce

Deux sous-systèmes sont couplés. Seul le 1 est excité. Couplages : $\eta_{12} = 0{,}004$ et $\eta_{21} = 0{,}001$. Perte interne du 2 : $\eta_2 = 0{,}01$.

## Question

Quel est le rapport $E_2/E_1$, en dB ?

## Formule

$$\frac{E_2}{E_1} = \frac{\eta_{12}}{\eta_2 + \eta_{21}}$$

## Explication

Bilan du sous-système 2 : il reçoit $\omega\eta_{12}E_1$. Il dissipe $\omega\eta_2E_2$ et renvoie $\omega\eta_{21}E_2$ vers le 1.

$E_2/E_1 = 0{,}004/0{,}011 = 0{,}364$, soit $-4{,}4\,\mathrm{dB}$.

## En pratique

Pour isoler le sous-système 2, deux leviers : réduire le couplage $\eta_{12}$ (découplage élastique) ou augmenter sa perte $\eta_2$ (revêtement amortissant).

## Reference

Lyon, DeJong, *Theory and Application of Statistical Energy Analysis*, 2e éd.

## Verification

```python
import math
reponse = 10*math.log10(0.004/(0.01 + 0.001))
```
