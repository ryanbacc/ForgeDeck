---
schema_version: 0
id: prog-alg-001
type: qcm
domaine: programmation
sous_domaine: algorithmes
notions: [1, 2]
niveau: 1
statut: brouillon
symboles: {'n': taille}
cours: cours-python
tags: [complexité, liste, ensemble]
graphe: {y: N**e, x: [N, 10, 1000000, taille n, log], p: [e, 1, 2, 2, '1 : set, 2 : liste', entier], axe: [opérations, log], en: 1000}
choix:
  - texte: Convertir ref en set
    detail: O(n) au lieu de O(n²)
    correct: true
  - texte: Trier ref, puis garder la liste
    pourquoi: "`in` sur une liste triée reste linéaire. Il faudrait aussi une dichotomie (bisect)."
  - texte: Remplacer la compréhension par une boucle for
    pourquoi: "La complexité reste O(n²). Seule la syntaxe change."
  - texte: Utiliser un tableau NumPy pour ref
    pourquoi: "`in` sur un tableau NumPy reste un parcours linéaire. np.isin serait mieux."
---

## Enonce

On filtre 100 000 identifiants de capteurs : on garde ceux présents dans une liste de référence `ref` de 100 000 éléments. Le code est `[x for x in ids if x in ref]`. Il prend plusieurs minutes.

## Question

Quelle modification change l'ordre de complexité ?

## Formule

$$n \times O(n) = O(n^2)$$

$$n \times O(1) = O(n)$$

## Explication

`x in ref` parcourt toute la liste : $O(n)$. Répété $n$ fois : $10^{10}$ comparaisons.

Un `set` utilise une table de hachage : test en $O(1)$ en moyenne. Le filtre devient $O(n)$ : quelques millisecondes.

## En pratique

Dès qu'un test d'appartenance est dans une boucle, pense `set` ou `dict`.

## Reference

Documentation Python, *Time complexity* (wiki).
