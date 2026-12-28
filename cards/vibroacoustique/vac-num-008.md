---
schema_version: 0
id: vac-num-008
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [8]
niveau: 1
statut: brouillon
symboles: {c: son, E: young, rho: solide}
cours: cours-simulation
tags: [compréhension, CFL, calcul explicite, pas de temps]
graphe: {y: h/1000/5172*1e6, x: [h, 0.1, 20, plus petite maille (mm), log], axe: [pas de temps max (µs), log], en: 10}
choix:
  - texte: 'Il est divisé par 10, pour tout le modèle'
    correct: true
  - texte: 'Il ne change pas, le congé est trop petit pour compter'
    pourquoi: 'La stabilité dépend du pire élément, même s''il est seul.'
  - texte: 'Il est divisé par 10, mais seulement dans le congé'
    pourquoi: 'Un schéma explicite classique avance tout le modèle avec le même pas.'
  - texte: 'Il est divisé par 100'
    pourquoi: 'La dépendance en carré concerne la diffusion. Pour une onde, le pas suit la taille.'
---

## Enonce

Un calcul explicite tourne bien. Tu ajoutes un petit congé, maillé **10 fois plus fin** que le reste.

## Question

Que devient le pas de temps stable ?

## Formule

$$\Delta t \le \frac{h_\mathrm{min}}{c}$$

$$c = \sqrt{E/\rho}$$

## Explication

**Le mot.** Un schéma explicite calcule l'instant suivant sans résoudre de système. Le critère CFL limite son pas : l'onde ne doit pas sauter un élément.

**L'image.** Un convoi avance à la vitesse du plus lent. Ici, le plus petit élément dicte son rythme à tous.

**Ce qui joue.** Plus petit élément ÷2 : pas ÷2. Raideur ×4 : pas ÷2, car l'onde va deux fois plus vite. Masse volumique ×4 : pas ×2, d'où la mise à l'échelle de masse.

**La même idée ailleurs.** C'est une condition de stabilité, comme pour Euler explicite : au-delà du seuil, l'erreur explose au lieu de grandir un peu.

## Calcul

**Données.** Un calcul temporel explicite porte sur une pièce en acier ($E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$). Le plus petit élément mesure $5\,\mathrm{mm}$.

$c = \sqrt{210\cdot10^9/7850} = 5170\,\mathrm{m/s}$. $\Delta t \le 0{,}005/5170 = 0{,}97\,\mathrm{\mu s}$.

L'onde ne doit pas traverser plus d'un élément par pas. Sinon, le schéma diverge.

Un seul petit élément impose ce pas à tout le modèle.

## En pratique

Repère les plus petits éléments avant de lancer : un congé maillé finement peut multiplier le temps de calcul par 10. Les codes utilisent parfois la mise à l'échelle de masse, au prix d'une erreur.

## Reference

Cook, Malkus, Plesha, Witt, *Concepts and Applications of Finite Element Analysis*, 4e éd.

## Verification

```python
import numpy as np
reponse = 0.005/np.sqrt(210e9/7850)*1e6
assert abs(reponse - 0.967) <= 0.02*abs(reponse)
correct = 0
```
