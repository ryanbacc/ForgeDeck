---
schema_version: 0
id: vib-ale-002
type: code
mode: bug
langage: python
domaine: vibrations
sous_domaine: aleatoire
notions: [1]
niveau: 1
statut: brouillon
symboles: {S: dsp, f: frequence, Delta f: pas}
cours: cours-aleatoire
tags: [DSP, intégration, pas en fréquence]
ligne_bug: 4
---

## Enonce

On calcule la valeur efficace d'un bruit blanc de $0{,}01\,\mathrm{g^2/Hz}$ entre 20 et 2000 Hz. Le code affiche 1,99 g au lieu de 4,45 g.

## Question

Quelle ligne contient l'erreur ?

## Code

```python
import numpy as np
f = np.arange(20, 2001, 5.0)
S = np.full_like(f, 0.01)  # g²/Hz
rms = np.sqrt(np.sum(S))
print(round(rms, 2))
```

## Formule

$$a_\mathrm{eff}^2 = \int S(f)\,\mathrm{d}f \approx \sum S_k\, \Delta f$$

## Explication

La ligne 4 somme les valeurs de DSP sans le pas $\Delta f = 5\,\mathrm{Hz}$. Il manque un facteur 5 sous la racine : $1{,}99 \times \sqrt5 = 4{,}45$.

Correction : `np.sqrt(np.trapezoid(S, f))`.

## En pratique

Une DSP est une densité : elle s'intègre. Le résultat d'une somme sans $\Delta f$ change avec la résolution, ce qui trahit l'erreur.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.
