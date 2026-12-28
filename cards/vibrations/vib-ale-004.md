---
schema_version: 0
id: vib-ale-004
type: qcm
domaine: vibrations
sous_domaine: aleatoire
notions: [3]
niveau: 1
statut: brouillon
symboles: {Q: surtension, S: dsp}
cours: cours-aleatoire
tags: [compréhension, Miles, bruit aléatoire, facteur de qualité]
schema: [masse-ressort, équipement, 'k, c', ↕base secouée]
graphe: {y: sqrt(pi/2*f*Q*0.01), x: [Q, 2, 100, facteur Q], p: [f, 20, 500, 100, fréquence propre (Hz)], axe: valeur efficace (g), en: 10}
choix:
  - texte: 'Elle double'
    pourquoi: 'C''est vrai pour un sinus calé sur la résonance. En bruit large bande, le pic plus haut est aussi plus étroit.'
  - texte: 'Elle quadruple'
    pourquoi: 'C''est le sommet de la DSP qui quadruple, pas sa surface.'
  - texte: 'Elle ne change pas'
    pourquoi: 'Le pic rétrécit, mais il monte plus vite qu''il ne rétrécit.'
  - texte: 'Elle est multipliée par 1,4'
    correct: true
---

## Enonce

Un équipement résonant est secoué par un bruit aléatoire large bande. On réduit son amortissement : son facteur $Q$ **double**.

## Question

Que fait la valeur efficace de sa réponse ?

## Formule

$$a_\mathrm{eff} = \sqrt{\frac{\pi}{2} f_n\, Q\, S}$$

## Explication

**Le mot.** $Q$ est l'amplification à la résonance. La DSP dit comment l'énergie d'un signal se répartit en fréquence. Ce calcul s'appelle la formule de Miles.

**L'image.** Un tas de sable quatre fois plus haut et deux fois plus étroit. Il contient deux fois plus de sable. La valeur efficace en est la racine.

**Ce qui joue.** $Q$ ×2 : ×1,4. Niveau de DSP ×2 : ×1,4. Fréquence propre ×2 : ×1,4, car la bande de résonance s'élargit.

**La même idée ailleurs.** Un filtre électronique étroit fait pareil avec du bruit blanc : sa sortie dépend de la surface sous sa courbe, pas de son seul sommet.

## Calcul

**Données.** Un équipement se comporte comme un oscillateur à 1 DDL : $f_n = 100\,\mathrm{Hz}$, $Q = 10$. Sa base reçoit un bruit blanc de $0{,}01\,\mathrm{g^2/Hz}$, large devant la bande de résonance.

$a_\mathrm{eff} = \sqrt{1{,}571 \times 100 \times 10 \times 0{,}01} = \sqrt{15{,}7} = 3{,}96\,\mathrm{g}$.

La bande équivalente du résonateur vaut $\pi f_n/(2Q) = 15{,}7\,\mathrm{Hz}$. Elle est amplifiée par $Q^2$.

## En pratique

Miles suppose une entrée plate autour de $f_n$. Si la DSP a un palier ou une pente près de $f_n$, prends sa valeur à $f_n$.

## Reference

Lalanne, *Mechanical Vibration and Shock Analysis*, vol. 3.

## Verification

```python
import numpy as np
reponse = np.sqrt(np.pi/2*100*10*0.01)
assert abs(reponse - 3.96) <= 0.02*abs(reponse)
correct = 3
```
