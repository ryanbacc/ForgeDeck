---
schema_version: 0
id: vib-impedance-001
type: numerique
domaine: vibrations
sous_domaine: impedance
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-impedance-mecanique
widget: masse-ressort
widget_verso: impedance
widget_params: {m: 2.0, k: 8.0e5, c: 40, f: 150}
reponse: 1036.9
unite: '\mathrm{N{\cdot}s/m}'
tolerance: 2%
---

## Enonce

Un système masse-ressort-amortisseur a $m = 2\,\mathrm{kg}$, $k = 8\cdot10^5\,\mathrm{N/m}$, $c = 40\,\mathrm{N{\cdot}s/m}$.

## Question

Calculer le module de l'impédance mécanique $|Z|$ à $f = 150\,\mathrm{Hz}$.

## Formule

$$Z(\omega) = c + j\left(\omega m - \frac{k}{\omega}\right)$$

$$f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}} \approx 100{,}7\,\mathrm{Hz}$$

## Explication

$\omega = 942{,}5\,\mathrm{rad/s}$. Partie masse : $\omega m = 1885$. Partie raideur : $k/\omega = 848{,}8$. La masse domine : on est au-dessus de $f_0$. $|Z| = \sqrt{40^2 + 1036{,}1^2} \approx 1036{,}9\,\mathrm{N{\cdot}s/m}$.

## En pratique

Au-dessus de la résonance, l'amortissement ne pèse presque plus sur $|Z|$.

## Reference

Thomson, Dahleh, *Theory of Vibration with Applications*, 5e éd., chap. 3.

## Verification

```python
import numpy as np
m, k, c, f = 2.0, 8.0e5, 40, 150
w = 2*np.pi*f
reponse = abs(c + 1j*(w*m - k/w))
```
