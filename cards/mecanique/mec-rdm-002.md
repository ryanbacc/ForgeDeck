---
schema_version: 0
id: mec-rdm-002
type: numerique
domaine: mecanique
sous_domaine: rdm
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [flexion, contrainte de flexion, console]
reponse: 187.5
unite: '\mathrm{MPa}'
tolerance: 2%
---

## Enonce

Une console de $1\,\mathrm{m}$ porte une force de $1\,\mathrm{kN}$ à son bout libre. Sa section est un rectangle plein de $20\,\mathrm{mm}$ de large et $40\,\mathrm{mm}$ de haut, fléchi dans le sens de la hauteur.

## Question

Quelle est la contrainte maximale de flexion à l'encastrement ?

## Formule

$$\sigma = \frac{M\, y_\mathrm{max}}{I}$$

$$I = \frac{b h^3}{12}$$

## Explication

$M = 1000 \times 1 = 1000\,\mathrm{N{\cdot}m}$. $I = 0{,}02 \times 0{,}04^3/12 = 1{,}07\cdot10^{-7}\,\mathrm{m^4}$. $y_\mathrm{max} = 20\,\mathrm{mm}$.

$\sigma = 1000 \times 0{,}02/1{,}07\cdot10^{-7} = 187{,}5\,\mathrm{MPa}$.

La contrainte est en traction en haut, en compression en bas, nulle sur l'axe neutre.

## En pratique

C'est 80 % de la limite d'un acier S235. Avec un coefficient de sécurité de 1,5, cette poutre est trop faible.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
I = 0.02*0.04**3/12
reponse = 1000*0.02/I/1e6
```
