---
schema_version: 0
id: aco-src-003
type: qcm
domaine: acoustique
sous_domaine: sources
notions: [3]
niveau: 1
statut: brouillon
symboles: {W: puissance, p: pression, rho: fluide, c: son, r: distance, I: intensite}
cours: cours-sources
tags: [compréhension, rendement acoustique, haut-parleur, ordre de grandeur]
choix:
  - texte: 'Environ 4 %'
    pourquoi: 'Il faudrait 98 dB à 1 m pour 1 W. Seuls des systèmes à pavillon s''en approchent ou le dépassent.'
  - texte: 'Environ 40 %'
    pourquoi: 'Il faudrait 108 dB pour 1 W.'
  - texte: 'Environ 0,4 %'
    correct: true
  - texte: 'Environ 90 %'
    pourquoi: 'C''est plutôt la part perdue en chaleur, et elle dépasse même 99 %.'
---

## Enonce

Un haut-parleur courant donne 88 dB à 1 m pour 1 W électrique.

## Question

Quelle part de l'électricité devient du son ?

## Formule

$$W = \frac{p^2}{\rho c}\,2\pi r^2$$

## Explication

**Le mot.** La sensibilité est le niveau produit à 1 m pour 1 W électrique.

**L'image.** Une petite rame dans l'air. L'air est trop léger : la membrane patine et bouge surtout sa propre masse.

**Ce qui joue.** Sensibilité +3 dB : rendement ×2. +10 dB : rendement ×10. À sensibilité fixée, puissance électrique ×2 : son +3 dB, même rendement.

**La même idée ailleurs.** C'est un défaut d'adaptation d'impédance. Un pavillon l'améliore, comme un transformateur entre deux circuits.

## Calcul

**Données.** Un haut-parleur monté dans un grand baffle a une sensibilité de $88\,\mathrm{dB}$ SPL à $1\,\mathrm{m}$ pour $1\,\mathrm{W}$ électrique. On suppose un rayonnement uniforme dans le demi-espace. $\rho c = 413\,\mathrm{Pa{\cdot}s/m}$.

$p = 20\cdot10^{-6} \times 10^{88/20} = 0{,}502\,\mathrm{Pa}$.

$I = p^2/(\rho c) = 6{,}1\cdot10^{-4}\,\mathrm{W/m^2}$. Surface du demi-espace à $1\,\mathrm{m}$ : $2\pi\,\mathrm{m^2}$.

$W = 3{,}84\,\mathrm{mW}$. Le rendement vaut donc 0,38 %.

## En pratique

Plus de 99 % de la puissance électrique finit en chaleur dans la bobine. Chaque +3 dB de sensibilité double le rendement.

## Reference

Beranek, Mellow, *Acoustics: Sound Fields and Transducers*.

## Verification

```python
import math
p = 20e-6*10**(88/20)
W = p**2/(1.204*343)*2*math.pi
reponse = W*100
assert abs(reponse - 0.384) <= 0.02*abs(reponse)
correct = 2
```
