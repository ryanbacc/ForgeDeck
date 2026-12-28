---
schema_version: 0
id: prog-num-004
type: ordre-grandeur
domaine: programmation
sous_domaine: numerique
notions: [3]
niveau: 2
statut: brouillon
masque: true
cours: cours-calcul-numerique
tags: [différence finie, pas optimal, erreur d'arrondi]
reponse: 1.5e-8
unite: ''
facteur: 5
---

## Enonce

On estime $f'(x)$ par la différence avant $(f(x + h) - f(x))/h$, en double précision. $f$ et ses dérivées sont d'ordre 1.

## Question

Ordre de grandeur du pas $h$ qui minimise l'erreur totale ?

## Formule

$$E(h) \approx \frac{h}{2}|f''| + \frac{2\varepsilon}{h}|f|$$

$$h_\mathrm{opt} \approx \sqrt{\varepsilon}$$

## Explication

L'erreur de troncature croît avec $h$. L'erreur d'arrondi croît quand $h$ diminue. Leur somme est minimale vers $h \approx \sqrt{\varepsilon} \approx 1{,}5\cdot10^{-8}$.

L'erreur vaut alors environ $10^{-8}$ : on n'a que la moitié des chiffres.

## En pratique

Avec $h = 10^{-12}$, l'erreur remonte à $10^{-4}$. Plus petit n'est pas plus précis. Préfère la différence centrée, ou la différentiation automatique.

## Reference

Higham, *Accuracy and Stability of Numerical Algorithms*, 2e éd.

## Verification

```python
import numpy as np
reponse = np.sqrt(np.finfo(float).eps)
```
