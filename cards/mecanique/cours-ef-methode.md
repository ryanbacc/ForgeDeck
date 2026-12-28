---
schema_version: 0
id: cours-ef-methode
type: cours
titre: Éléments finis pas à pas, sur une barre
domaine: mecanique
sous_domaine: elements-finis
niveau: 1
statut: brouillon
symboles: {L: longueur, E: young, A: section, x: position, q: repartie, v: test, u: deplacement, h: maille, K: matrice, 'N': normal, xi: reference, R: appui}
---

## Le problème

Barre de longueur $L$, raideur $EA$, encastrée en $x = 0$, libre en $x = L$. Charge axiale répartie $q$ (son poids, par exemple).

1. Forme forte : $EA\,u'' + q = 0$.
2. Conditions : $u(0) = 0$ (déplacement imposé), $EA\,u'(L) = 0$ (bout libre).
3. Solution exacte : $u = \frac{q}{EA}\big(Lx - \frac{x^2}{2}\big)$, effort normal $N = q(L - x)$.

## Étape 1 : forme faible

On multiplie par une fonction test $v$ nulle en $x = 0$, puis on intègre par parties :

$$\int_0^L EA\,u'v'\,dx = \int_0^L q\,v\,dx$$

1. C'est le principe des travaux virtuels : travail intérieur = travail extérieur, pour tout déplacement virtuel admissible.
2. La condition du bout libre a disparu : elle est « naturelle ». La condition $u(0) = 0$ reste à imposer : elle est « essentielle ».
3. On ne demande plus que $u'$ soit continue. Une fonction continue par morceaux suffit.

## Étape 2 : discrétisation

On coupe la barre en éléments de longueur $h$. Dans chaque élément, $u$ est linéaire entre ses deux nœuds :

$$u = N_1 u_1 + N_2 u_2$$

1. Fonctions de forme : $N_1 = 1 - \xi$, $N_2 = \xi$, avec $\xi = x/h$ local.
2. Les inconnues sont les déplacements des nœuds.

## Étape 3 : matrices élémentaires

En remplaçant $u$ et $v$ dans la forme faible :

$$K_e = \frac{EA}{h}\begin{bmatrix}1 & -1\\ -1 & 1\end{bmatrix}$$

$$F_e = \frac{q\,h}{2}\begin{bmatrix}1\\ 1\end{bmatrix}$$

1. $K_e$ : un ressort de raideur $EA/h$ entre les deux nœuds.
2. $F_e$ : la charge de l'élément, partagée moitié-moitié entre ses nœuds.

## Étape 4 : assemblage

On additionne les termes qui portent sur le même nœud. Deux éléments, nœuds 1, 2, 3 :

$$K = \frac{EA}{h}\begin{bmatrix}1 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 1\end{bmatrix}$$

1. Le nœud 2 appartient aux deux éléments : son terme diagonal vaut 2.
2. $K$ est singulière : la barre peut encore glisser en bloc (mode de corps rigide).

## Étape 5 : conditions aux limites et résolution

1. On impose $u_1 = 0$ : on supprime la ligne et la colonne 1.
2. Avec $h = L/2$, il reste :

$$\frac{EA}{h}\begin{bmatrix}2 & -1\\ -1 & 1\end{bmatrix}\begin{bmatrix}u_2\\ u_3\end{bmatrix} = \begin{bmatrix}qh\\ qh/2\end{bmatrix}$$

3. Solution : $u_2 = \frac{3qL^2}{8EA}$, $u_3 = \frac{qL^2}{2EA}$.
4. La ligne supprimée donne la réaction à l'encastrement : $R = qL$, comme l'équilibre l'exige.

## Exemple : comparer avec la solution exacte

1. Déplacements aux nœuds : exacts. C'est une propriété des barres 1D avec éléments linéaires.
2. Entre les nœuds : $u$ est linéaire, alors que la solution exacte est parabolique. Petite erreur.
3. Effort normal : constant par élément. Élément 1 : $3qL/4$. Élément 2 : $qL/4$.
4. La solution exacte va de $qL$ à $qL/2$ dans l'élément 1. La valeur EF est juste **au milieu** de l'élément, faux aux nœuds.
5. Leçon générale : les déplacements convergent plus vite que les contraintes. Les contraintes sont meilleures aux points de Gauss qu'aux nœuds.

## Étape 6 : post-traitement

1. Contraintes : dérivées des déplacements, calculées dans chaque élément.
2. Les logiciels lissent les contraintes aux nœuds (moyenne des éléments voisins). Un gros saut entre éléments voisins signale un maillage trop grossier.
3. Vérifier toujours : somme des réactions = charges appliquées.
