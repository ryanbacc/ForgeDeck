---
schema_version: 0
id: vac-sea-003
type: qcm
domaine: vibroacoustique
sous_domaine: sea
notions: [3]
niveau: 1
statut: brouillon
symboles: {'n': densite, S: aire, h: epaisseur, E: young, rho: solide, nu: poisson, 'N': modes, f: frequence}
cours: cours-sea
tags: [compréhension, densité modale, plaque, tendance]
graphe: {y: S*sqrt(3)/(5422*h/1000), x: [h, 1, 30, épaisseur (mm)], p: [S, 0.5, 10, 2, surface (m²)], axe: [modes par hertz, 0, 1], en: 2}
choix:
  - texte: 'Il est divisé par 2'
    correct: true
  - texte: 'Il double'
    pourquoi: 'Une tôle épaisse est plus raide. Ses ondes sont plus longues, donc moins de motifs tiennent dans la surface.'
  - texte: 'Il ne change pas'
    pourquoi: 'C''est la fréquence qui ne joue pas. L''épaisseur, elle, joue.'
  - texte: 'Il est divisé par 4'
    pourquoi: 'Le nombre de modes suit l''inverse de h, pas de h².'
---

## Enonce

Une tôle vibre en flexion. On **double son épaisseur**, à surface égale.

## Question

Que devient le nombre de modes par hertz ?

## Formule

$$n = \frac{S\sqrt3}{c_L\,h}$$

$$c_L = \sqrt{\frac{E}{\rho(1-\nu^2)}}$$

## Explication

**Le mot.** La densité modale est le nombre de modes par hertz.

**L'image.** Plier une feuille de papier ou une planche. La feuille accepte des dizaines de plis serrés, la planche quelques-uns seulement.

**Ce qui joue.** Surface ×2 : modes ×2. Épaisseur ×2 : modes ÷2. Fréquence : aucun effet sur la densité, mais les bandes s'élargissent et contiennent plus de modes.

**La même idée ailleurs.** Plus il y a de modes dans une bande, plus la SEA est fiable. Une tôle mince s'y prête donc mieux qu'une tôle épaisse.

## Calcul

**Données.** Une plaque d'acier de $2\,\mathrm{m^2}$ et de $5\,\mathrm{mm}$ d'épaisseur. $E = 210\,\mathrm{GPa}$, $\rho = 7850\,\mathrm{kg/m^3}$, $\nu = 0{,}3$.

$c_L = 5422\,\mathrm{m/s}$. $n = 2 \times 1{,}732/(5422 \times 0{,}005) = 0{,}128\,\mathrm{modes/Hz}$.

Largeur de la bande : $1000\,(2^{1/6} - 2^{-1/6}) = 231{,}6\,\mathrm{Hz}$.

$N = 0{,}128 \times 231{,}6 = 29{,}6$ modes. La SEA est bien adaptée.

## En pratique

La densité modale d'une plaque ne dépend pas de la fréquence. Mais la largeur des bandes croît : le nombre de modes par tiers d'octave croît comme $f$.

## Reference

Lyon, DeJong, *Theory and Application of Statistical Energy Analysis*, 2e éd.

## Verification

```python
import math
cL = math.sqrt(210e9/(7850*(1 - 0.3**2)))
n = 2*math.sqrt(3)/(cL*0.005)
reponse = n*1000*(2**(1/6) - 2**(-1/6))
assert abs(reponse - 29.59) <= 0.02*abs(reponse)
correct = 0
```
