---
schema_version: 0
id: hyd-sonar-001
type: numerique
domaine: hydroacoustique
sous_domaine: sonar
notions: [1, 4]
niveau: 1
statut: brouillon
masque: true
cours: cours-sonar
tags: [sonar passif, figure de mérite, portée]
reponse: 10
unite: '\mathrm{km}'
tolerance: 2%
---

## Enonce

Un sonar passif écoute une cible de niveau $SL = 140\,\mathrm{dB}$ re 1 µPa à 1 m. Dans la bande traitée : $NL = 70\,\mathrm{dB}$, $DI = 15\,\mathrm{dB}$, $DT = 5\,\mathrm{dB}$. On suppose une divergence sphérique, sans absorption.

## Question

Quelle est la portée de détection ?

## Formule

$$FOM = SL - NL + DI - DT$$

$$TL(r) = FOM$$

## Explication

$FOM = 140 - 70 + 15 - 5 = 80\,\mathrm{dB}$. En sphérique, $20\log_{10} r = 80$, donc $r = 10^4\,\mathrm{m} = 10\,\mathrm{km}$.

Chaque dB gagné sur la FOM augmente la portée de 12 % en sphérique, et de 26 % en cylindrique.

## En pratique

Gagner 6 dB de directivité double la portée en sphérique. En cylindrique, la portée est multipliée par 4.

## Reference

Urick, *Principles of Underwater Sound*, 3e éd.

## Verification

```python
reponse = 10**((140 - 70 + 15 - 5)/20)/1000
```
