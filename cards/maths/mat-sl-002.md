---
schema_version: 0
id: mat-sl-002
type: numerique
domaine: maths
sous_domaine: systemes-lineaires
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-systemes-lineaires
tags: [convolution, FFT, convolution circulaire, zéro-padding]
reponse: 52095
unite: '\text{échantillons}'
tolerance: 0.01%
---

## Enonce

On filtre un signal de $N = 48\,000$ échantillons par une réponse impulsionnelle de $M = 4096$ échantillons. On veut faire la convolution par FFT : produit des spectres, puis FFT inverse.

## Question

Quelle longueur minimale de FFT évite le repliement circulaire ?

## Formule

$$L \ge N + M - 1$$

## Explication

La convolution linéaire de deux suites de longueurs $N$ et $M$ a $N + M - 1$ termes. Ici $L = 52\,095$.

Le produit de deux FFT de longueur $L$ donne une convolution circulaire de période $L$. Si $L < N + M - 1$, la queue du résultat revient s'ajouter au début.

On complète donc les deux suites par des zéros jusqu'à $L$. En pratique on prend souvent la puissance de 2 suivante : $65\,536$.

## En pratique

Pour un signal très long, on découpe en blocs (overlap-add) : chaque bloc utilise la même règle de longueur.

## Reference

Oppenheim, Schafer, *Discrete-Time Signal Processing*, 3e éd.

## Verification

```python
N, M = 48000, 4096
reponse = N + M - 1
```
