---
schema_version: 0
id: aco-gr-005
type: qcm
domaine: acoustique
sous_domaine: grandeurs
notions: [4]
niveau: 3
statut: brouillon
symboles: {p: pression, u: vitesse, t: temps, varphi: dephasage}
cours: cours-grandeurs
tags: [notation complexe, intensité active, moyenne temporelle]
choix:
  - texte: '$\tfrac12 \mathrm{Re}(\hat p\, \hat u^*)$'
    correct: true
  - texte: '$\mathrm{Re}(\hat p\, \hat u^*)$'
    pourquoi: Ce serait juste avec des amplitudes efficaces. Avec des amplitudes crête, il manque le facteur 1/2.
  - texte: '$\tfrac12 |\hat p|\,|\hat u|$'
    pourquoi: "C'est l'intensité apparente : elle ignore le déphasage entre p et u."
  - texte: '$\tfrac12 \mathrm{Re}(\hat p\, \hat u)$'
    pourquoi: "Sans conjugué, le produit dépend de la phase d'origine. Ce n'est pas une moyenne."
---

## Enonce

En régime harmonique, $p(t) = \mathrm{Re}(\hat p\, e^{j\omega t})$ et $u(t) = \mathrm{Re}(\hat u\, e^{j\omega t})$. Les amplitudes complexes $\hat p$ et $\hat u$ sont des valeurs **crête**.

## Question

Quelle expression donne l'intensité active $\langle p\,u \rangle$ ?

## Formule

$$\langle p u \rangle = \tfrac12 \mathrm{Re}(\hat p\, \hat u^*)$$

## Explication

Le produit $p(t)u(t)$ contient un terme constant et un terme à $2\omega$. La moyenne garde le terme constant : $\tfrac12 |\hat p||\hat u|\cos\varphi$, soit $\tfrac12 \mathrm{Re}(\hat p\, \hat u^*)$.

La partie imaginaire donne l'intensité réactive. Elle ne transporte pas d'énergie en moyenne.

## En pratique

Vérifie toujours la convention (crête ou efficace) d'un code ou d'un logiciel. Un facteur 2 sur une puissance fait 3 dB d'erreur.

## Reference

Fahy, *Sound Intensity*, 2e éd.
