---
schema_version: 0
id: vac-ray-001
type: qcm
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
notions: [2]
niveau: 1
statut: brouillon
symboles: {sigma: rayonnement, f_c: coincidence, f: frequence}
cours: cours-rayonnement
tags: [facteur de rayonnement, fréquence critique]
graphe: {y: 1/sqrt(1-1/r), x: [r, 1, 5, fréquence / fréq. critique], axe: [facteur σ, 0, 6], en: 1.1}
choix:
  - texte: Au voisinage de la fréquence critique
    correct: true
  - texte: Très au-dessus de la fréquence critique
    pourquoi: "Là, σ tend vers 1 sans le dépasser durablement."
  - texte: Très en dessous de la fréquence critique
    pourquoi: "Le court-circuit acoustique rend σ très inférieur à 1."
  - texte: Jamais
    pourquoi: "σ n'est pas borné à 1 : il présente un pic à la coïncidence."
---

## Enonce

Une plaque finie, bafflée, est excitée en champ réverbérant de vibration. On trace son facteur de rayonnement $\sigma$ en fonction de la fréquence.

## Question

Où $\sigma$ dépasse-t-il nettement 1 ?

## Formule

$$\sigma \approx \frac{1}{\sqrt{1 - f_c/f}} \quad (f > f_c)$$

## Explication

Au-dessus de $f_c$, $\sigma \approx (1 - f_c/f)^{-1/2}$ : il tend vers 1 par valeurs supérieures. Près de $f_c$, cette formule diverge ; la taille finie de la plaque limite le pic.

Sous $f_c$, le court-circuit acoustique rend $\sigma$ petit.

## En pratique

Pour réduire le bruit rayonné, on cherche à repousser $f_c$ au-dessus de la bande gênante : plaque plus mince ou moins raide.

## Reference

Fahy, Gardonio, *Sound and Structural Vibration*, 2e éd.
