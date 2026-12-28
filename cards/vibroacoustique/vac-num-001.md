---
schema_version: 0
id: vac-num-001
type: qcm
domaine: vibroacoustique
sous_domaine: numerique
notions: [1]
niveau: 1
statut: brouillon
symboles: {h: maille, c: son, 'n': noeuds, lambda: onde}
cours: cours-simulation
tags: [compréhension, maillage, longueur d'onde, coût de calcul]
graphe: {y: r**n, x: [r, 1, 4, fréquence max (× départ)], p: [n, 1, 3, 3, dimensions du maillage, entier], axe: éléments (× départ), en: 2}
choix:
  - texte: 'Il est multiplié par 8'
    correct: true
  - texte: 'Il double'
    pourquoi: 'Il double dans chaque direction. Un volume en a trois.'
  - texte: 'Il est multiplié par 4'
    pourquoi: 'C''est vrai pour une surface, comme une tôle ou un maillage de frontière.'
  - texte: 'Il ne change pas, seule la précision baisse'
    pourquoi: 'Avec 3 éléments par longueur d''onde, le calcul ne vaut plus rien. Il faut raffiner.'
---

## Enonce

Tu mailles un volume d'eau avec 6 éléments par longueur d'onde. Tu **doubles la fréquence maximale**.

## Question

Que devient le nombre d'éléments ?

## Formule

$$h \le \frac{c}{n\, f_\mathrm{max}}$$

## Explication

**Le mot.** La règle des 6 éléments par longueur d'onde est un minimum pour que le maillage dessine bien l'onde.

**L'image.** Des dés dans une boîte. Des dés deux fois plus petits : il en faut 8 fois plus.

**Ce qui joue.** Fréquence ×2 : taille ÷2, nombre ×8. Milieu 4 fois plus rapide : éléments 4 fois plus grands. C'est pourquoi l'air demande un maillage plus fin que l'eau.

**La limite.** Sur un grand domaine, l'erreur de dispersion s'accumule. Il faut alors plus de 6 éléments.

**La même idée ailleurs.** C'est le cousin spatial de l'échantillonnage : Shannon demande plus de 2 points par période, un calcul en demande davantage.

## Calcul

Dans l'eau à 2 kHz : $\lambda = 1480/2000 = 0{,}74\,\mathrm{m}$. Avec 6 éléments par longueur d'onde : $h = 0{,}74/6 = 0{,}123\,\mathrm{m}$, soit 123 mm.

## En pratique

Pour une structure, applique la règle à la longueur d'onde de **flexion**, souvent bien plus courte que la longueur d'onde acoustique.

## Reference

Ihlenburg, *Finite Element Analysis of Acoustic Scattering*.

## Verification

```python
assert round(1480/2000/6*1000) == 123
correct = 0
```
