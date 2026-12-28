---
schema_version: 0
id: mec-rdm-011
type: qcm
domaine: mecanique
sous_domaine: rdm
notions: [3]
niveau: 2
statut: brouillon
symboles: {I: quadratique, b: largeur, h: hauteur}
cours: cours-rdm
tags: [moment quadratique, planche, orientation de la section]
graphe: {y: "r**2", x: [r, 1, 20, rapport largeur / hauteur], axe: raideur (× à plat), en: 10}
schema: [section, plat, à plat, chant, sur chant]
choix:
  - texte: 10 fois plus raide
    pourquoi: C'est le rapport des hauteurs. Mais I varie comme h³, et b diminue en même temps.
  - texte: 100 fois plus raide
    detail: (b/h)² = (20/2)²
    correct: true
  - texte: 1000 fois plus raide
    pourquoi: Le facteur h³ donne 1000, mais la largeur passe de 20 à 2 cm, ce qui divise par 10.
  - texte: Même raideur
    pourquoi: L'aire est la même, mais le moment quadratique ne dépend pas que de l'aire.
---

## Enonce

Une planche de $20 \times 2\,\mathrm{cm}$ sert de poutre. On la pose d'abord à plat (hauteur 2 cm), puis sur chant (hauteur 20 cm).

## Question

Sur chant, combien de fois est-elle plus raide en flexion ?

## Formule

$$I = \frac{b\,h^3}{12}$$

$$\frac{I_\text{chant}}{I_\text{plat}} = \Big(\frac{b}{h}\Big)^2$$

## Explication

À plat : $I = 20 \times 2^3/12 \approx 13{,}3\,\mathrm{cm^4}$. Sur chant : $I = 2 \times 20^3/12 \approx 1333\,\mathrm{cm^4}$. Le rapport vaut $(20/2)^2 = 100$. La flèche est donc divisée par 100. La contrainte maximale est divisée par 10 (le module de flexion varie comme $b h^2$).

## En pratique

C'est pourquoi les solives d'un plancher sont posées sur chant. Il faut alors les empêcher de basculer (déversement), par des entretoises.

## Reference

S. Timoshenko, *Résistance des matériaux*, Dunod.

## Verification

```python
b, h = 20.0, 2.0
ratio = (h*b**3/12) / (b*h**3/12)
assert abs(ratio - 100) < 1e-9
correct = 1
```
