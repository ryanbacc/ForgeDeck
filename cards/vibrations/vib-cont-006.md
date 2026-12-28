---
schema_version: 0
id: vib-cont-006
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [5]
niveau: 2
statut: brouillon
symboles: {E: young, nu: poisson, rho: solide}
cours: cours-continus
tags: [ondes de compression, ondes de cisaillement, ondes de Rayleigh, ondes de Lamb]
choix:
  - texte: c_L > c_R > c_T
    pourquoi: L'onde de Rayleigh est plus lente que l'onde de cisaillement, d'environ 7 % pour l'acier.
  - texte: c_T > c_L > c_R
    pourquoi: L'onde de compression est toujours la plus rapide. Son module λ + 2μ dépasse le module de cisaillement μ.
  - texte: c_L > c_T > c_R
    detail: 6020 > 3220 > 2980 m/s
    correct: true
  - texte: c_L > c_T = c_R
    pourquoi: L'égalité est fausse. Le rapport c_R/c_T dépend du coefficient de Poisson et vaut environ 0,93 ici.
---

## Enonce

Un bloc d'acier est grand devant la longueur d'onde. On a $E = 210\,\mathrm{GPa}$, $\nu = 0{,}3$ et $\rho = 7800\,\mathrm{kg/m^3}$. On compare trois ondes : compression ($c_L$), cisaillement ($c_T$) et Rayleigh en surface ($c_R$).

## Question

Quel classement des célérités est juste ?

## Formule

$$c_L = \sqrt{\frac{E(1-\nu)}{\rho(1+\nu)(1-2\nu)}}$$

$$c_T = \sqrt{\frac{E}{2\rho(1+\nu)}}$$

$$c_R \approx c_T\,\frac{0{,}862 + 1{,}14\nu}{1+\nu}$$

## Explication

On trouve $c_L \approx 6020\,\mathrm{m/s}$, $c_T \approx 3220\,\mathrm{m/s}$ et $c_R \approx 2980\,\mathrm{m/s}$.

L'onde de compression en milieu infini dépasse l'onde longitudinale dans une barre, $\sqrt{E/\rho} = 5190\,\mathrm{m/s}$. Dans la barre, la contraction latérale est libre.

Dans une plaque, les ondes guidées sont les ondes de Lamb. En basse fréquence, le mode S0 va à $\sqrt{E/(\rho(1-\nu^2))} = 5440\,\mathrm{m/s}$. Le mode A0 devient l'onde de flexion, dispersive.

À haute fréquence, A0 et S0 tendent vers $c_R$ : l'épaisseur devient grande devant la longueur d'onde.

## En pratique

Le contrôle non destructif par ultrasons sépare les échos par leur temps d'arrivée : compression d'abord, cisaillement ensuite. Les ondes de Lamb servent à inspecter de grandes tôles.

## Reference

Graff, *Wave Motion in Elastic Solids*.

## Verification

```python
import math
E, nu, rho = 210e9, 0.3, 7800
cL = math.sqrt(E*(1-nu)/(rho*(1+nu)*(1-2*nu)))
cT = math.sqrt(E/(2*rho*(1+nu)))
cR = cT * (0.862 + 1.14*nu) / (1+nu)
assert cL > cT > cR
correct = 2
```
