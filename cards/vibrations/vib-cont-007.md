---
schema_version: 0
id: vib-cont-007
type: qcm
domaine: vibrations
sous_domaine: continus
notions: [3]
niveau: 1
statut: brouillon
symboles: {x: position, 'n': entier, L: longueur, f_1: mode}
cours: cours-continus
tags: [poutre bi-appuyée, nœuds, déformée modale]
schema: [poutre, appuye-appuye, aucune, '', L]
widget_verso: poutre-modes
widget_params: {bouts: appuye-appuye, n: 3}
choix:
  - texte: À L/4, L/2 et 3L/4
    pourquoi: "Ce sont les nœuds intérieurs du mode 4. Le mode n a n − 1 nœuds intérieurs."
  - texte: À L/2 seulement
    pourquoi: "C'est le nœud du mode 2 : une demi-onde de chaque côté du milieu."
  - texte: À L/3 et 2L/3
    correct: true
  - texte: Il n'y a pas de nœud intérieur
    pourquoi: Seul le mode 1 n'a pas de nœud entre les appuis.
---

## Enonce

Une poutre d'Euler-Bernoulli de longueur $L$ repose sur deux appuis simples. On regarde son troisième mode de flexion.

## Question

Où sont les nœuds de ce mode, entre les deux appuis ?

## Formule

$$\phi_n(x) = \sin\frac{n\pi x}{L}$$

$$f_n = n^2 f_1$$

## Explication

Pour une poutre bi-appuyée, la déformée du mode $n$ est un sinus qui contient $n$ demi-ondes sur la longueur. Le mode 3 s'annule donc en $x = L/3$ et $x = 2L/3$, en plus des appuis.

La fréquence croît comme $n^2$ : $f_3 = 9 f_1$. C'est la marque de la dispersion des ondes de flexion.

## En pratique

Une force placée sur un nœud n'excite pas ce mode, et un capteur placé sur un nœud ne le voit pas. En essai, on place l'excitation et le capteur loin des nœuds des modes visés.

## Reference

S. S. Rao, *Mechanical Vibrations*, Pearson.
