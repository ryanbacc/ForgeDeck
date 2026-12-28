---
schema_version: 0
id: vib-exp-006
type: qcm
domaine: vibrations
sous_domaine: experimental
notions: [4]
niveau: 1
statut: brouillon
symboles: {"f'": masse-ajoutee, f: frequence, m_a: capteur, m: masse}
cours: cours-experimental
tags: [compréhension, masse ajoutée, accéléromètre, ordre de grandeur]
schema: [mesure, marteau, accéléromètre, panneau léger]
graphe: {y: 100*(1/sqrt(1+m/100)-1), x: [m, 0, 50, masse ajoutée (%)], axe: écart de fréquence (%), en: 5}
choix:
  - texte: 'D''environ 5 %'
    pourquoi: 'La fréquence suit la racine de la masse. Un petit pourcentage est donc divisé par 2.'
  - texte: 'D''environ 0,25 %'
    pourquoi: 'L''effet serait négligeable. Il est dix fois plus fort.'
  - texte: 'D''environ 20 %'
    pourquoi: 'Il faudrait un capteur qui pèse plus de la moitié de la masse modale.'
  - texte: 'D''environ 2,5 %'
    correct: true
---

## Enonce

Tu colles un accéléromètre sur un panneau léger. Il pèse **5 %** de la masse modale au point de mesure.

## Question

De combien la fréquence mesurée baisse-t-elle ?

## Formule

$$f' = \frac{f}{\sqrt{1 + m_a/m}}$$

## Explication

**Le mot.** La masse modale est la masse qui semble vibrer quand on regarde un mode depuis un point.

**L'image.** Une pièce de monnaie collée sur une lame vibrante. La raideur ne change pas, mais il y a plus à secouer.

**Ce qui joue.** Masse du capteur ×2 : décalage ×2. Masse modale ×2 : décalage ÷2. Capteur placé sur un nœud du mode : aucun décalage, mais il ne voit pas le mode.

**La même idée ailleurs.** L'eau autour d'une coque fait la même chose, en bien plus fort : elle ajoute de la masse sans ajouter de raideur.

## Calcul

**Données.** Un panneau léger a un mode à $500\,\mathrm{Hz}$. Au point de mesure, sa masse modale vaut $0{,}2\,\mathrm{kg}$. On y colle un accéléromètre de $10\,\mathrm{g}$.

$m_a/m = 0{,}01/0{,}2 = 0{,}05$. $f' = 500/\sqrt{1{,}05} = 488\,\mathrm{Hz}$.

Le décalage de 12 Hz dépasse la précision attendue d'une analyse modale.

## En pratique

Sur une structure légère, utilise un capteur miniature (moins de 1 g) ou un vibromètre laser. Sinon, déplace le capteur et vérifie que la fréquence ne bouge pas.

## Reference

Ewins, *Modal Testing*, 2e éd.

## Verification

```python
import numpy as np
reponse = 500/np.sqrt(1 + 0.01/0.2)
assert abs(reponse - 488.0) <= 0.02*abs(reponse)
d = lambda r: 1 - 1/math.sqrt(1 + r) if 'math' in globals() else 0
import math
assert abs(d(0.05) - 0.025) < 0.002
assert abs(d(0.56) - 0.2) < 0.005
correct = 3
```
