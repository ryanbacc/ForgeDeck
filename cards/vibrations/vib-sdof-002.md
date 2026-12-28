---
schema_version: 0
id: vib-sdof-002
type: numerique
domaine: vibrations
sous_domaine: sdof
notions: [1]
niveau: 2
statut: brouillon
masque: true
cours: cours-sdof
tags: [décrément logarithmique, réponse libre, identification]
reponse: 4.408
unite: '\%'
tolerance: 3%
---

## Enonce

Sur l'enregistrement de la réponse libre d'une structure, deux crêtes séparées de **5 périodes** valent $10\,\mathrm{mm}$ puis $2{,}5\,\mathrm{mm}$.

## Question

Calculer l'amortissement réduit $\zeta$, en pourcents.

## Formule

$$\delta = \frac{1}{n}\ln\frac{x_i}{x_{i+n}}$$

$$\zeta = \frac{\delta}{\sqrt{4\pi^2 + \delta^2}} \approx \frac{\delta}{2\pi}$$

## Explication

$\delta = \ln(4)/5 = 0{,}277$. Formule exacte : $\zeta = 0{,}277/6{,}289 = 4{,}41\,\%$. L'approximation $\delta/2\pi$ donne $4{,}41\,\%$ aussi : l'écart est de $0{,}1\,\%$ relatif.

Mesurer sur plusieurs périodes réduit l'effet du bruit sur le rapport d'amplitudes.

## En pratique

Si les crêtes ne décroissent pas selon une exponentielle, l'amortissement n'est pas visqueux (frottement sec : décroissance linéaire) ou plusieurs modes battent.

## Reference

Thomson, Dahleh, *Theory of Vibration with Applications*, 5e éd., chap. 2.

## Verification

```python
import numpy as np
d = np.log(10/2.5)/5
reponse = 100*d/np.sqrt(4*np.pi**2 + d**2)
```
