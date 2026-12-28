---
schema_version: 0
id: aco-perc-002
type: numerique
domaine: acoustique
sous_domaine: perception
notions: [2]
niveau: 1
statut: brouillon
symboles: {S: sonie, P: phones}
cours: cours-perception
tags: [sonie, sones, phones]
graphe: {y: 2**((P-40)/10), x: [P, 40, 100, niveau d'isosonie (phones)], axe: sonie (sones), en: 60}
reponse: 4
unite: ''
tolerance: 2%
---

## Enonce

Un bruit passe d'un niveau d'isosonie de $60$ phones à $80$ phones.

## Question

Par quel facteur sa sonie perçue, en sones, est-elle multipliée ?

## Formule

$$S = 2^{(P-40)/10}$$

## Explication

60 phones donnent 4 sones. 80 phones donnent 16 sones. Le facteur vaut 4.

Chaque +10 phones double la sonie. +20 phones la multiplie par 4.

Remarque : la puissance acoustique, elle, est multipliée par 100.

## En pratique

Réduire un bruit de 10 dB le fait paraître deux fois moins fort. Réduire de 3 dB divise l'énergie par 2, mais se remarque à peine.

## Reference

Zwicker, Fastl, *Psychoacoustics: Facts and Models*.

## Verification

```python
reponse = 2**((80-40)/10)/2**((60-40)/10)
```
