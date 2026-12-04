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
parametres:
  U1: [12, 10, 8, 15, 20, 6]
  U2: [15, 14, 12, 20, 26, 10]
---

## Enonce

Le bruit d'écoulement d'un appendice rigide est dominé par les efforts instationnaires sur sa surface. La vitesse passe de $[[U1]]$ à $[[U2]]$ nœuds. La géométrie de l'écoulement ne change pas (même nombre de Strouhal).

## Question

De combien le niveau de puissance rayonnée augmente-t-il ?

## Formule

$$W \propto \rho_0 \frac{U^6 L^2}{c_0^3}$$

$$\Delta L_W = 60\log_{10}\frac{U_2}{U_1}$$

## Explication

Des efforts fluctuants sur une surface rigide forment une source dipolaire (Curle). La puissance varie en $U^6$. On obtient $\Delta L_W = 60\log_{10}([[U2]]/[[U1]]) \approx [[dL]]\,\mathrm{dB}$. Un quadripôle donnerait $[[dq]]\,\mathrm{dB}$, un monopôle $[[dm]]\,\mathrm{dB}$. Les fréquences augmentent aussi dans le rapport $[[U2]]/[[U1]]$, à Strouhal constant.

## En pratique

On identifie le mécanisme dominant en traçant le niveau en fonction de $\log U$ : la pente vaut 40, 60 ou 80 dB par décade. Une pente plus forte que prévu indique souvent un début de cavitation.

## Reference

Blake, *Mechanics of Flow-Induced Sound and Vibration*.

## Verification

```python
import numpy as np
r = U2/U1
reponse = 60*np.log10(r)
affiche = {"dL": round(reponse, 1), "dq": round(80*np.log10(r), 1), "dm": round(40*np.log10(r), 1)}
```
