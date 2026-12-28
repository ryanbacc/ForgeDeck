---
schema_version: 0
id: mec-rdm-019
type: ordre-grandeur
domaine: mecanique
sous_domaine: rdm
notions: [2]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [flexion, console, module de flexion, section carrée]
reponse: 187.5
unite: '\mathrm{MPa}'
facteur: 2
---

## Enonce

Une barre carrée en acier de $20\,\mathrm{mm}$ de côté est encastrée. Elle dépasse de $0{,}5\,\mathrm{m}$. On accroche $500\,\mathrm{N}$ à son bout.

## Question

Quel est l'ordre de grandeur de la contrainte maximale de flexion, en MPa ?

## Formule

$$W = \frac{a^3}{6}$$

$$\sigma_\mathrm{max} = \frac{M}{W}$$

## Explication

Moment à l'encastrement : $M = 500 \times 0{,}5 = 250\,\mathrm{N{\cdot}m}$. Module de flexion : $W = 0{,}02^3/6 \approx 1{,}33\cdot10^{-6}\,\mathrm{m^3}$. Contrainte : $\sigma \approx 188\,\mathrm{MPa}$. C'est proche de la limite élastique d'un acier de construction courant (235 MPa). Le coefficient de sécurité ne serait que de 1,25.

## En pratique

Une force modeste au bout d'un long bras donne vite de grandes contraintes. Vérifier d'abord la section d'encastrement.

## Reference

S. Timoshenko, *Résistance des matériaux*, Dunod.

## Verification

```python
a, L, F = 0.02, 0.5, 500.0
reponse = F*L/(a**3/6)/1e6
```
