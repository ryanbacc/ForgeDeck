---
schema_version: 0
id: aco-aero-002
type: numerique
domaine: acoustique
sous_domaine: aeroacoustique
notions: [2]
niveau: 1
statut: brouillon
cours: cours-aeroacoustique
tags: [loi en U puissance 6, dipôle, Curle, appendice]
reponse: 5.815
unite: '\mathrm{dB}'
tolerance: 1%
---

## Enonce

Le bruit d'écoulement d'un appendice rigide est dominé par les efforts instationnaires sur sa surface. La vitesse passe de $12$ à $15$ nœuds. La géométrie de l'écoulement ne change pas (même nombre de Strouhal).

## Question

De combien le niveau de puissance rayonnée augmente-t-il ?

## Formule

$$W \propto \rho_0 \frac{U^6 L^2}{c_0^3}$$

$$\Delta L_W = 60\log_{10}\frac{U_2}{U_1}$$

## Explication

Des efforts fluctuants sur une surface rigide forment une source dipolaire (Curle). La puissance varie en $U^6$. On obtient $\Delta L_W = 60\log_{10}(15/12) \approx 5{,}8\,\mathrm{dB}$. Un quadripôle donnerait $7{,}8\,\mathrm{dB}$, un monopôle $3{,}9\,\mathrm{dB}$. Les fréquences augmentent aussi dans le rapport $15/12$, à Strouhal constant.

## En pratique

On identifie le mécanisme dominant en traçant le niveau en fonction de $\log U$ : la pente vaut 40, 60 ou 80 dB par décade. Une pente plus forte que prévu indique souvent un début de cavitation.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*.

## Verification

```python
import numpy as np
reponse = 60*np.log10(15/12)
```
