---
schema_version: 0
id: mec-tor-003
type: ordre-grandeur
domaine: mecanique
sous_domaine: torsion-cisaillement
notions: [2]
niveau: 2
statut: brouillon
masque: true
cours: cours-torsion
tags: [section ouverte, section fermée, rigidité en torsion]
reponse: 1875
unite: ''
facteur: 2
---

## Enonce

Un tube mince a un rayon moyen $R = 50\,\mathrm{mm}$ et une épaisseur $t = 2\,\mathrm{mm}$. On le fend sur toute sa longueur : la section devient ouverte. Même matériau, même longueur.

## Question

Par quel facteur la rigidité en torsion du tube fermé dépasse-t-elle celle du tube fendu ?

## Formule

$$J_\mathrm{f} \approx 2\pi R^3 t$$

$$J_\mathrm{o} \approx \tfrac13\,(2\pi R)\,t^3$$

## Explication

Le rapport vaut $J_\mathrm{f}/J_\mathrm{o} = 3\,(R/t)^2 = 3 \times 25^2 = 1875$.

Section fermée : le flux de cisaillement fait le tour du tube, avec un grand bras de levier $R$. Section ouverte : le cisaillement ne circule que dans l'épaisseur, avec un bras de levier de l'ordre de $t$.

## En pratique

Fermer un caisson, même par une tôle mince, multiplie la rigidité en torsion par des centaines. C'est le principe des coques de navire et des caissons de poutres.

## Reference

Timoshenko, Gere, *Mechanics of Materials*.

## Verification

```python
reponse = 3*(50/2)**2
```
