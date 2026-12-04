---
schema_version: 0
id: vac-fl-001
type: numerique
domaine: vibroacoustique
sous_domaine: fluide-lourd
notions: [1, 2]
niveau: 2
statut: brouillon
tags: [masse ajoutée, immersion, fréquence propre]
reponse: 57.5
unite: '\mathrm{Hz}'
tolerance: 3%
---

## Enonce

Un panneau d'acier de $10\,\mathrm{mm}$ ($m'' = 78{,}5\,\mathrm{kg/m^2}$) a un mode à $100\,\mathrm{Hz}$ dans l'air. Sa longueur d'onde de flexion vaut $1\,\mathrm{m}$. On le mouille d'un seul côté par de l'eau ($\rho = 1000\,\mathrm{kg/m^3}$). Le mode est subsonique : $k \gg k_0$.

## Question

Quelle est la fréquence du mode dans l'eau ?

## Formule

$$m_a \approx \frac{\rho_w}{k}$$

$$f_w = \frac{f_\mathrm{air}}{\sqrt{1 + m_a/m''}}$$

## Explication

$k = 2\pi/1 = 6{,}28\,\mathrm{m^{-1}}$. Masse ajoutée : $m_a = 1000/6{,}28 = 159\,\mathrm{kg/m^2}$, deux fois la masse du panneau.

$f_w = 100/\sqrt{1 + 159/78{,}5} = 100/\sqrt{3{,}03} = 57\,\mathrm{Hz}$.

La masse ajoutée vaut celle d'une couche d'eau d'épaisseur $\lambda/(2\pi)$.

## En pratique

En immersion, les fréquences propres baissent de 30 à 50 % pour des tôles de coque. Un recalage fait dans l'air ne vaut pas pour l'eau.

## Reference

Junger, Feit, *Sound, Structures, and Their Interaction*, 2e éd.

## Verification

```python
import numpy as np
ma = 1000/(2*np.pi)
reponse = 100/np.sqrt(1 + ma/78.5)
```
