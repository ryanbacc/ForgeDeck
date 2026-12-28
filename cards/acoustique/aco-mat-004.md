---
schema_version: 0
id: aco-mat-004
type: qcm
domaine: acoustique
sous_domaine: materiaux
notions: [2]
niveau: 2
statut: brouillon
symboles: {f_0: propre, c: son, varepsilon: perforation, d: lame}
cours: cours-traitements
tags: [panneau perforé, Helmholtz, taux de perforation]
schema: [absorbant, panneau percé, '', lame d'air]
graphe: {y: 343/(2*pi)*sqrt(e/100/(d/100*0.01)), x: [e, 0.5, 20, taux de perforation (%)], p: [d, 2, 20, 5, lame d'air (cm)], axe: résonance (Hz), en: 2}
choix:
  - texte: Elle baisse
    pourquoi: "Plus de trous, c'est plus de section de col par cellule, donc une masse acoustique plus faible."
  - texte: Elle monte
    correct: true
  - texte: Elle ne change pas, seule la largeur de bande change
    pourquoi: "La fréquence dépend directement du taux de perforation, par la masse des cols."
  - texte: Elle monte puis devient nulle au-delà de 50 %
    pourquoi: "Au-delà de 20 % environ, le panneau devient acoustiquement transparent : l'effet de résonance disparaît, pas la fréquence."
---

## Enonce

Un panneau perforé est posé devant une lame d'air d'épaisseur fixe. On double son taux de perforation, à épaisseur et diamètre de trous égaux.

## Question

Comment varie sa fréquence de résonance ?

## Formule

$$f_0 \approx \frac{c}{2\pi}\sqrt{\frac{\varepsilon}{d\,\ell'}}$$

## Explication

Chaque trou et sa part de lame d'air forment un résonateur de Helmholtz. $\varepsilon$ est le taux de perforation, $\ell'$ l'épaisseur du panneau avec corrections de bout.

Doubler $\varepsilon$ multiplie $f_0$ par $\sqrt2$. La masse d'air par unité de surface du panneau baisse.

## En pratique

Pour descendre en fréquence : moins de trous, un panneau plus épais ou une lame d'air plus grande.

## Reference

Cox, D'Antonio, *Acoustic Absorbers and Diffusers*, 3e éd.
