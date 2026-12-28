---
schema_version: 0
id: cours-propagation
type: cours
titre: Propagation et pertes dans l'océan
domaine: hydroacoustique
sous_domaine: propagation
niveau: 1
statut: brouillon
symboles: {theta: rasance, c: son, r: distance, H: profondeur, alpha: attenuation, R: reflexion}
---

## Célérité

1. Formules empiriques : Mackenzie (1981), Medwin (simplifiée).
2. Sensibilités typiques : +1 °C donne environ +3 à +4 m/s. +1 psu donne +1,3 m/s. +100 m donne +1,6 m/s.
3. Près de la surface, la température domine. En profondeur, la pression domine.

## Réfraction

1. Snell-Descartes : $\cos\theta / c$ est constant le long d'un rayon ($\theta$ mesuré depuis l'horizontale).
2. Un rayon se courbe vers les zones de **faible** célérité.
3. Gradient négatif près de la surface : rayons courbés vers le fond, zone d'ombre.
4. Chenal SOFAR : minimum de célérité vers 1000 m aux latitudes moyennes. Il piège les rayons peu inclinés.

## Pertes de propagation

1. Sphérique : $TL = 20\log_{10} r$.
2. Dans un guide de hauteur $H$ : $TL \approx 20\log_{10}H + 10\log_{10}(r/H)$.
3. Absorption : $+\alpha r$. Environ 0,07 dB/km à 1 kHz et 1,3 dB/km à 10 kHz (Thorp).
4. Surface calme : $R = -1$ en pression. Fond : perte qui dépend de l'angle et du sédiment.
