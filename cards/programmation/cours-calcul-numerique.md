---
schema_version: 0
id: cours-calcul-numerique
type: cours
titre: Calcul numérique
domaine: programmation
sous_domaine: numerique
niveau: 1
statut: brouillon
symboles: {varepsilon: machine, A: matrice, h: pas, lambda: propre}
---

## Flottants

1. Double précision : epsilon machine $\varepsilon \approx 2{,}2\cdot10^{-16}$, soit environ 16 chiffres.
2. Soustraire deux nombres proches fait perdre des chiffres : annulation catastrophique.

## Conditionnement

1. $\kappa(A) = \|A\|\,\|A^{-1}\|$ mesure l'amplification des erreurs relatives.
2. Règle pratique : on perd environ $\log_{10}\kappa$ chiffres significatifs.
3. Un mauvais conditionnement vient du problème, pas de l'algorithme. Changer d'algorithme ne le corrige pas ; reformuler le problème, si.

## Dérivation et intégration

1. Différence avant : erreur de troncature en $h$, erreur d'arrondi en $\varepsilon/h$. Pas optimal : $h \approx \sqrt\varepsilon \approx 10^{-8}$.
2. Différence centrée : troncature en $h^2$, pas optimal vers $\varepsilon^{1/3} \approx 10^{-5}$.
3. Trapèzes : erreur en $h^2$. Simpson : en $h^4$.
4. Pour une fonction périodique intégrée sur une période entière, les trapèzes convergent très vite.

## Équations différentielles

1. Schémas explicites : pas limité par la stabilité, $|1 + h\lambda| < 1$ pour Euler.
2. Problèmes raides : schémas implicites (`BDF`, `Radau`).
