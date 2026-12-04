---
schema_version: 0
id: vib-choc-003
type: ordre-grandeur
domaine: vibrations
sous_domaine: chocs
notions: [3]
niveau: 2
statut: brouillon
cours: cours-chocs
tags: [demi-sinus, durée de choc, spectre de Fourier]
reponse: 136.4
unite: '\mathrm{Hz}'
facteur: 2
---

## Enonce

Un essai de qualification applique un choc demi-sinus de $11\,\mathrm{ms}$.

## Question

À quelle fréquence tombe le premier zéro de son spectre de Fourier ?

## Formule

$$f_1 = \frac{1{,}5}{T}$$

## Explication

Le spectre d'un demi-sinus de durée $T$ est presque plat en basse fréquence. Il s'annule pour la première fois à $3/(2T)$.

$f_1 = 1{,}5/0{,}011 = 136\,\mathrm{Hz}$.

Au-delà, le choc apporte peu d'énergie. Un mode à $500\,\mathrm{Hz}$ ne sera presque pas excité par ce choc.

## En pratique

Plus le choc est court, plus il excite haut. Un choc pyrotechnique, très bref, excite jusqu'à plusieurs kHz.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 2, *Mechanical Shock*.

## Verification

```python
reponse = 1.5/0.011
```
