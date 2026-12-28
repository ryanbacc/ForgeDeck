---
schema_version: 0
id: prog-num-003
type: qcm
domaine: programmation
sous_domaine: numerique
notions: [2]
niveau: 2
statut: brouillon
symboles: {delta: erreur, x: vecteur, A: matrice, varepsilon: machine, b: "second membre du système"}
cours: cours-calcul-numerique
tags: [conditionnement, système linéaire, chiffres significatifs]
graphe: {y: 16 - log10(k), x: [k, 1, 1.0e+16, conditionnement κ, log], axe: chiffres justes, en: 10000000000.0}
choix:
  - texte: Environ 6
    correct: true
  - texte: Environ 16
    pourquoi: "C'est la précision des données. Le conditionnement amplifie leurs erreurs d'un facteur 10¹⁰."
  - texte: Environ 10
    pourquoi: "On perd log₁₀κ = 10 chiffres. Il en reste 16 − 10 = 6."
  - texte: Aucun, le résultat est faux
    pourquoi: "Le résultat reste utile, avec moins de chiffres fiables."
---

## Enonce

On résout $Ax = b$ en double précision avec `np.linalg.solve`. Le conditionnement de $A$ vaut $\kappa(A) = 10^{10}$. Les données $A$ et $b$ sont exactes au dernier bit.

## Question

Combien de chiffres significatifs de $x$ peut-on espérer justes ?

## Formule

$$\frac{\|\delta x\|}{\|x\|} \lesssim \kappa(A)\,\varepsilon$$

## Explication

$\varepsilon \approx 10^{-16}$. L'erreur relative peut atteindre $10^{10} \times 10^{-16} = 10^{-6}$. Il reste environ 6 chiffres justes.

Si les données viennent de mesures à 3 chiffres, le résultat n'a plus aucun chiffre fiable.

## En pratique

Un ajustement polynomial de haut degré donne des matrices très mal conditionnées. Utilise `np.polynomial.Polynomial.fit`, qui recentre et met à l'échelle les abscisses.

## Reference

Higham, *Accuracy and Stability of Numerical Algorithms*, 2e éd.
