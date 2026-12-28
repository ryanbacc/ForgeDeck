---
schema_version: 0
id: mat-sl-005
type: ordre-grandeur
domaine: maths
sous_domaine: systemes-lineaires
notions: [4]
niveau: 2
statut: brouillon
masque: true
cours: cours-systemes-lineaires
tags: [intercorrélation, retard, localisation de fuite]
reponse: 35
unite: '\mathrm{m}'
facteur: 1.5
---

## Enonce

Une conduite d'eau porte deux accéléromètres, A et B, distants de $L = 100\,\mathrm{m}$. Une fuite se trouve entre eux. Le bruit de fuite se propage dans la conduite à environ $c = 1200\,\mathrm{m/s}$. L'intercorrélation des deux signaux a son pic à $\tau = 25\,\mathrm{ms}$ : A reçoit le bruit en premier.

## Question

À quelle distance de A se trouve la fuite ?

## Formule

$$\tau = \frac{(L - x) - x}{c}$$

$$x = \frac{L - c\tau}{2}$$

## Explication

Le bruit parcourt $x$ jusqu'à A et $L - x$ jusqu'à B. Le pic d'intercorrélation donne la différence des temps d'arrivée.

Ici $c\tau = 30\,\mathrm{m}$. Donc $x = (100 - 30)/2 = 35\,\mathrm{m}$.

L'erreur vient surtout de $c$. Une erreur de 10 % sur $c$ déplace la fuite de $1{,}5\,\mathrm{m}$.

## En pratique

On calcule souvent l'intercorrélation par FFT : $R_{AB} = \mathcal{F}^{-1}[X_A^* X_B]$. Un blanchiment du spectre affine le pic.

## Reference

Bendat, Piersol, *Engineering Applications of Correlation and Spectral Analysis*, 2e éd.

## Verification

```python
L, c, tau = 100.0, 1200.0, 0.025
reponse = (L - c * tau) / 2
```
