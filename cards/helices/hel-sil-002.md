---
schema_version: 0
id: hel-sil-002
type: numerique
domaine: helices
sous_domaine: sillage
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-sillage
tags: [harmoniques de sillage, série de Fourier, défaut de sillage]
reponse: 0.2460
unite: '\mathrm{m/s}'
tolerance: 2%
---

## Enonce

Sur un rayon donné, la vitesse axiale est uniforme sauf derrière un appendice. Là, elle chute de $\Delta V = 2\,\mathrm{m/s}$ sur un secteur de $30{}^\circ$ (défaut rectangulaire).

## Question

Quelle est l'amplitude de l'harmonique d'ordre 5 de la vitesse axiale ?

## Formule

$$|a_m| = \frac{2\Delta V}{m\pi}\left|\sin\frac{m\Delta\theta}{2}\right|$$

## Explication

Le coefficient de Fourier d'un créneau de largeur $\Delta\theta$ suit la formule ci-dessus. Avec $m = 5$ et $\Delta\theta = \pi/6$ : $\sin(5\pi/12) = 0{,}966$. On obtient $|a_5| = 4/(5\pi) \times 0{,}966 \approx 0{,}246\,\mathrm{m/s}$. Plus le défaut est étroit, plus les harmoniques élevées restent fortes.

## En pratique

Pour une hélice à 5 pales, cette harmonique crée directement la fluctuation de poussée à la fréquence de pale. Affiner l'appendice ou l'éloigner réduit le défaut.

## Reference

Breslin, Andersen, *Hydrodynamics of Ship Propellers*, Cambridge.

## Verification

```python
import math
reponse = 2*2/(5*math.pi)*abs(math.sin(5*math.pi/12))
```
