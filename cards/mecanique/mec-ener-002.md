---
schema_version: 0
id: mec-ener-002
type: numerique
domaine: mecanique
sous_domaine: energie
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-energie
tags: [hyperstatique, compatibilité, poutre encastrée-appuyée]
reponse: 3
unite: '\mathrm{kN}'
tolerance: 2%
---

## Enonce

Une poutre de longueur $L = 4\,\mathrm{m}$ est encastrée à gauche et posée sur un appui simple à droite. Elle porte une charge uniforme $q = 2\,\mathrm{kN/m}$. $EI$ est constant.

## Question

Quelle est la réaction de l'appui simple ?

## Formule

$$\frac{q L^4}{8EI} = \frac{R L^3}{3EI}$$

## Explication

Le système est hyperstatique de degré 1. On retire l'appui et on prend sa réaction $R$ comme inconnue.

Compatibilité : la flèche en bout est nulle. La flèche de la charge répartie, $qL^4/(8EI)$, égale la remontée due à $R$, $RL^3/(3EI)$.

$R = 3qL/8 = 3 \times 2 \times 4/8 = 3\,\mathrm{kN}$. L'encastrement reprend les $5\,\mathrm{kN}$ restants.

## En pratique

Une poutre isostatique sur deux appuis aurait $4\,\mathrm{kN}$ à chaque appui. L'encastrement déplace la charge vers lui et crée un moment d'encastrement $qL^2/8$.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
reponse = 3*2*4/8
```
