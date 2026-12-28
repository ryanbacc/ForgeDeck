---
schema_version: 0
id: vib-ale-003
type: qcm
domaine: vibrations
sous_domaine: aleatoire
notions: [2]
niveau: 1
statut: brouillon
symboles: {f: frequence, H: frf, X: spectre, 'Y': spectre, Q: surtension}
cours: cours-aleatoire
tags: [fonction de transfert, DSP de sortie]
schema: [chaine, DSP S(f), H(f), 'DSP ?']
graphe: {y: 1/((1-r**2)**2+(2*z*r)**2), x: [r, 0.1, 10, fréquence / fréquence propre, log], p: [z, 0.01, 0.5, 0.05, amortissement ζ, log], axe: ['|H|²', 0.0001, 1000, log], en: 1}
choix:
  - texte: '$S_y = |H|^2\, S_x$'
    correct: true
  - texte: '$S_y = |H|\, S_x$'
    pourquoi: "La DSP est une grandeur quadratique : le gain intervient au carré."
  - texte: '$S_y = H\, S_x$'
    pourquoi: "Une DSP est réelle et positive. La phase de H disparaît."
  - texte: '$S_y = |H|^2 + S_x$'
    pourquoi: "En linéaire, la sortie est proportionnelle à l'entrée, pas additive."
---

## Enonce

Un système linéaire de fonction de transfert $H(f)$ reçoit une excitation aléatoire stationnaire de DSP $S_x(f)$.

## Question

Quelle est la DSP de la réponse ?

## Formule

$$S_y(f) = |H(f)|^2\, S_x(f)$$

## Explication

Le spectre de la sortie vaut $H X$. La DSP est la moyenne de $|Y|^2$, donc de $|H|^2 |X|^2$.

Le gain apparaît au carré et la phase disparaît. C'est pourquoi une DSP ne suffit pas à reconstruire un signal temporel unique.

## En pratique

Une résonance de facteur $Q = 10$ multiplie la DSP par 100 à $f_n$, soit +20 dB.

## Reference

Bendat, Piersol, *Random Data*, 4e éd.
