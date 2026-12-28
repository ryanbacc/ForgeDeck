---
schema_version: 0
id: mat-cplx-004
type: numerique
domaine: maths
sous_domaine: complexes
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-complexes
tags: [valeur efficace, notation complexe, somme de sinusoïdes]
reponse: 3.536
unite: ''
tolerance: 1%
---

## Enonce

On considère le signal $x(t) = 3\cos\omega t + 4\sin\omega t$.

## Question

Quelle est sa valeur efficace ?

## Formule

$$X = 3 - 4j$$

$$x_\mathrm{eff} = \frac{|X|}{\sqrt2}$$

## Explication

En convention $e^{j\omega t}$, $\sin\omega t = \mathrm{Re}(-j e^{j\omega t})$. Donc $X = 3 - 4j$ et $|X| = 5$.

$\langle x^2 \rangle = |X|^2/2 = 12{,}5$, donc $x_\mathrm{eff} = 3{,}54$.

Erreur courante : additionner les valeurs efficaces, $(3 + 4)/\sqrt2 = 4{,}95$. Les deux termes sont en quadrature.

## En pratique

Deux composantes de même fréquence s'additionnent en complexes. Deux composantes de fréquences différentes s'additionnent en carrés de valeurs efficaces.

## Reference

Kreyszig, *Advanced Engineering Mathematics*, 10e éd.

## Verification

```python
reponse = abs(3 - 4j)/2**0.5
```
