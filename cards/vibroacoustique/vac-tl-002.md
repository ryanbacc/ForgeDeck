---
schema_version: 0
id: vac-tl-002
type: qcm
domaine: vibroacoustique
sous_domaine: transmission
notions: [2]
niveau: 2
statut: brouillon
symboles: {R: affaiblissement, R_0: masse, eta: pertes, f: frequence, f_c: coincidence}
cours: cours-transmission
tags: [coïncidence, amortissement, revêtement amortissant]
schema: [paroi, bruit, paroi et revêtement, calme]
graphe: {y: 10*log10(2*n*r/pi), x: [r, 1.2, 10, fréquence / fréq. critique, log], p: [n, 0.001, 0.3, 0.01, facteur de perte η, log], axe: écart à la loi de masse (dB), en: 2}
choix:
  - texte: Autour et au-dessus de la fréquence critique
    correct: true
  - texte: Sous la fréquence critique
    pourquoi: "Là, la plaque suit la loi de masse. L'amortissement n'y change presque rien."
  - texte: De façon égale à toutes les fréquences
    pourquoi: "L'effet de l'amortissement dépend du régime : nul en loi de masse, fort à la coïncidence."
  - texte: Nulle part, car la masse ne change pas
    pourquoi: "Au-dessus de f_c, la transmission est résonante. L'amortissement la limite."
---

## Enonce

On colle un revêtement viscoélastique très léger sur une paroi simple. Il multiplie le facteur de perte par 10. La masse surfacique ne change presque pas.

## Question

Dans quelle zone l'indice d'affaiblissement s'améliore-t-il ?

## Formule

Pour $f > f_c$ :

$$R \approx R_0 + 10\log_{10}\frac{2\eta f}{\pi f_c}$$

## Explication

Sous $f_c$, la transmission vient de la réponse forcée de masse : $\eta$ n'y joue pas. À et au-dessus de $f_c$, la plaque rayonne par ses ondes libres coïncidentes. Leur amplitude dépend de $\eta$.

Multiplier $\eta$ par 10 gagne environ 10 dB au-dessus de $f_c$ et comble en partie le creux.

## En pratique

Un traitement amortissant n'aide l'isolement que si $f_c$ tombe dans la bande gênante. Sinon, il faut ajouter de la masse ou une paroi double.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.
