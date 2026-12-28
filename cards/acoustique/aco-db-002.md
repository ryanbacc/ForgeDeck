---
schema_version: 0
id: aco-db-002
type: qcm
domaine: acoustique
sous_domaine: decibels
notions: [2]
niveau: 1
statut: brouillon
symboles: {p: pression, p_1: source, p_2: source, L: niveau}
cours: cours-decibels
tags: [cohérence, interférences, addition de niveaux]
choix:
  - texte: 80 dB
    pourquoi: "Les deux contributions ne s'ignorent pas : elles s'ajoutent."
  - texte: 83 dB
    pourquoi: C'est le résultat pour des sources incohérentes (énergies additionnées).
  - texte: 86 dB
    correct: true
  - texte: 160 dB
    pourquoi: On n'additionne jamais des décibels directement.
widget_verso: deux-sources
widget_params: {d: 2}
---

## Enonce

Deux haut-parleurs reçoivent le même signal sinusoïdal. Au point d'écoute, chacun seul donne $80\,\mathrm{dB}$, et leurs ondes y arrivent **en phase**.

## Question

Quel niveau mesure-t-on avec les deux haut-parleurs ?

## Formule

$$p = p_1 + p_2 = 2p_1$$

$$L = L_1 + 20\log_{10} 2$$

## Explication

Les sources sont cohérentes : les **pressions** s'additionnent. La pression double, donc le niveau gagne $20\log_{10}2 = 6\,\mathrm{dB}$.

En opposition de phase, la pression s'annule. En moyenne sur l'espace (phases aléatoires), on retrouve +3 dB.

## En pratique

C'est le principe du contrôle actif du bruit, et la cause des creux et des bosses dans une pièce où deux enceintes jouent la même note.

## Reference

Kinsler, Frey, Coppens, Sanders, *Fundamentals of Acoustics*, 4e éd., chap. 5.

## Verification

```python
import numpy as np
coherent = 80 + 20*np.log10(2)
incoherent = 80 + 10*np.log10(2)
assert round(coherent) == 86 and round(incoherent) == 83
correct = 2
```
