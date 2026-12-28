---
schema_version: 0
id: vib-exp-004
type: qcm
domaine: vibrations
sous_domaine: experimental
notions: [2]
niveau: 2
statut: brouillon
symboles: {zeta: amortissement, t: temps}
cours: cours-experimental
tags: [fenêtre exponentielle, amortissement apparent, marteau]
schema: [signal, tronque, réponse non éteinte]
graphe: {y: exp(-(2+w)*t)*cos(20*pi*t), x: [t, 0, 1.5, temps (s)], p: [w, 0, 8, 2, fenêtre 1/τ (1/s)], axe: [réponse, -1, 1]}
choix:
  - texte: Il est surestimé, car la fenêtre ajoute un amortissement apparent
    correct: true
  - texte: Il est sous-estimé, car la fenêtre coupe la fin de la réponse
    pourquoi: "Couper la fin raccourcit la décroissance : on voit plus d'amortissement, pas moins."
  - texte: Il est exact, car la fenêtre ne change que le bruit
    pourquoi: "La fenêtre multiplie la réponse par une exponentielle décroissante : elle change la décroissance."
  - texte: Seules les fréquences propres sont faussées
    pourquoi: "L'effet sur les fréquences est faible. C'est l'amortissement qui est touché."
---

## Enonce

On mesure une structure peu amortie au marteau. La réponse ne s'éteint pas dans la fenêtre d'acquisition. On applique une fenêtre exponentielle sur la réponse, puis on identifie les modes.

## Question

Que dire de l'amortissement identifié ?

## Formule

$$e^{-\zeta\omega t}\, e^{-t/\tau_w} = e^{-(\zeta\omega + 1/\tau_w)t}$$

## Explication

La fenêtre multiplie la réponse libre par une exponentielle décroissante. Les deux taux de décroissance s'additionnent.

L'amortissement apparent vaut $\zeta + 1/(\omega\tau_w)$. Il faut retirer ce terme pour chaque mode.

## En pratique

Choisis la fenêtre la plus douce possible : réponse réduite à environ 1 % en fin de bloc. Note sa constante pour corriger.

## Reference

Ewins, *Modal Testing*, 2e éd.
