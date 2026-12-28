---
schema_version: 0
id: hyd-sonar-004
type: numerique
domaine: hydroacoustique
sous_domaine: sonar
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-sonar
tags: [indice de détection, ROC, probabilité de fausse alarme]
reponse: 11.41
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Le signal et le bruit en sortie de détecteur sont gaussiens, de même variance. On vise une probabilité de détection $P_d = 0{,}5$ et une probabilité de fausse alarme $P_{fa} = 10^{-4}$.

## Question

Quel indice de détection $d$ faut-il, en dB ?

## Formule

$$\sqrt{d} = z_{1-P_{fa}} - z_{1-P_d}$$

## Explication

$z_{1-10^{-4}} \approx 3{,}72$ et $z_{0{,}5} = 0$. On obtient $d \approx 13{,}8$, soit $10\log_{10} d \approx 11{,}4\,\mathrm{dB}$. Ce point se lit sur les courbes ROC. Le seuil de détection $DT$ s'en déduit selon le traitement. Pour un détecteur d'énergie avec $BT \gg 1$, $DT$ baisse de $5\log_{10}$ du gain en $BT$ : intégrer 4 fois plus longtemps fait gagner 3 dB.

## En pratique

Exiger moins de fausses alarmes coûte du rapport signal sur bruit. Le temps d'intégration est limité par le mouvement de la cible.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
import math
from statistics import NormalDist
z = NormalDist().inv_cdf(1 - 1e-4)
reponse = 10*math.log10(z**2)
```
