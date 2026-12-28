---
schema_version: 0
id: mec-rdm-012
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [4]
niveau: 1
statut: brouillon
masque: true
cours: cours-rdm
tags: [flèche, console, poutre bi-appuyée, conditions aux limites]
choix:
  - texte: 2 fois plus
    pourquoi: Les appuis changent aussi la longueur qui travaille et le moment maximal. L'effet est bien plus fort.
  - texte: 4 fois plus
    pourquoi: C'est le rapport des moments maximaux (FL contre FL/4). La flèche dépend en plus de la courbure sur toute la longueur.
  - texte: 16 fois plus
    detail: 48/3
    correct: true
  - texte: 48 fois plus
    pourquoi: 48 est le coefficient de la poutre bi-appuyée. Celui de la console vaut 3, pas 1.
---

## Enonce

Même poutre, même longueur $L$, même force $F$. Cas 1 : console, force en bout. Cas 2 : deux appuis simples, force au milieu.

## Question

Combien de fois la flèche de la console dépasse-t-elle celle de la poutre bi-appuyée ?

## Formule

$$\delta_\text{console} = \frac{F L^3}{3EI}$$

$$\delta_\text{appuis} = \frac{F L^3}{48EI}$$

## Explication

Le rapport vaut $48/3 = 16$. On peut le retrouver sans formule : une poutre bi-appuyée chargée au milieu, c'est deux consoles de longueur $L/2$ encastrées au milieu, chacune chargée par $F/2$. Flèche de chaque console : $(F/2)(L/2)^3/(3EI) = FL^3/(48EI)$. La longueur entre au cube : diviser la portée par 2 divise la flèche par 8.

## En pratique

Pour rigidifier une étagère, ajouter un appui au milieu est bien plus efficace qu'épaissir la planche.

## Reference

W. C. Young, R. G. Budynas, *Roark's Formulas for Stress and Strain*, McGraw-Hill.

## Verification

```python
assert abs(48/3 - 16) < 1e-12
correct = 2
```
