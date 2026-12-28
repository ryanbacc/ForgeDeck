---
schema_version: 0
id: cours-ef-gauss
type: cours
titre: Élément isoparamétrique et points de Gauss
domaine: mecanique
sous_domaine: elements-finis
niveau: 2
statut: brouillon
symboles: {x: position, xi: reference, x_i: noeud, u: deplacement, u_i: noeud, a: borne, b: borne, f: fonction, J: jacobien, 'n': gauss, w: poids, B: deformation, D: elasticite, 'N': formes}
---

## Élément de référence

1. Chaque élément réel est l'image d'un élément de référence : segment $\xi \in [-1, 1]$, carré $[-1,1]^2$, cube $[-1,1]^3$.
2. Isoparamétrique : les mêmes fonctions de forme décrivent la géométrie et le déplacement.

$$x = \sum N_i(\xi)\,x_i$$

$$u = \sum N_i(\xi)\,u_i$$

3. Avantage : un seul jeu de fonctions et une seule règle d'intégration pour tous les éléments, quelle que soit leur forme.

## Jacobien

1. 1D : $J = \mathrm{d}x/\mathrm{d}\xi$. Segment $[a, b]$ : $J = (b-a)/2$.
2. Changement de variable :

$$\int_a^b f\,dx = \int_{-1}^{1} f\,J\,d\xi$$

3. 2D et 3D : $J$ est une matrice. Son déterminant donne le rapport des aires ou des volumes.
4. $\det J \leq 0$ en un point : l'élément est retourné ou trop déformé. Le calcul s'arrête ou devient faux.
5. $\det J$ très variable dans l'élément : forte distorsion, précision dégradée.

## Quadrature de Gauss

On remplace l'intégrale par une somme pondérée :

$$\int_{-1}^{1} f\,d\xi \approx \sum_{i=1}^n w_i\,f(\xi_i)$$

1. $n = 1$ : $\xi = 0$, $w = 2$.
2. $n = 2$ : $\xi = \pm 1/\sqrt3 \approx \pm 0{,}577$, $w = 1$.
3. $n = 3$ : $\xi = 0$ ($w = 8/9$) et $\xi = \pm\sqrt{0{,}6} \approx \pm 0{,}775$ ($w = 5/9$).
4. $n$ points intègrent exactement un polynôme de degré $2n - 1$. C'est le meilleur possible avec $n$ points.
5. 2D et 3D : produit des règles 1D. Quadrangle « 2 × 2 » : 4 points.

## Exemple : intégrer un polynôme

$\int_{-1}^{1}(\xi^3 + \xi^2)\,d\xi = 2/3$.

1. 1 point : $2 \times f(0) = 0$. Faux : degré 3 > 1.
2. 2 points : $f(-0{,}577) + f(0{,}577) = 0{,}667$. Exact : degré 3 ≤ 3.
3. Le terme $\xi^3$ est impair : il s'annule aux points symétriques. Le terme $\xi^2$ donne $2 \times 1/3$.

## Exemple : sur un vrai élément

$\int_2^4 x^2\,dx = 56/3 \approx 18{,}67$.

1. $J = (4-2)/2 = 1$. Points réels : $x = 3 \mp 0{,}577$, soit 2,423 et 3,577.
2. Somme : $2{,}423^2 + 3{,}577^2 \approx 5{,}87 + 12{,}80 = 18{,}67$. Exact.

## Combien de points

1. Raideur d'un élément linéaire : $\int B^T D B$, avec $B$ constant en 1D. 1 point suffit.
2. Quadrangle bilinéaire (Q4) non déformé : intégration complète en 2 × 2.
3. Masse cohérente : $\int N^T N$, degré double de celui de $N$. Elle demande plus de points que la raideur.
4. Élément très déformé : $J$ n'est plus constant, l'intégrande n'est plus un polynôme. Gauss devient approché.

## Intégration réduite

On prend volontairement moins de points que l'intégration complète.

1. Avantage : supprime le verrouillage (cisaillement, incompressibilité) et réduit le coût.
2. Risque : modes parasites à énergie nulle (« hourglass », sablier). Le maillage se déforme en zigzag sans résistance.
3. Exemple : Q4 avec 1 point au centre. Un mode en sablier ne déforme pas le centre de l'élément. Le point de Gauss ne le voit pas.
4. Remède : contrôle d'hourglass (raideur artificielle). Vérifier que l'énergie d'hourglass reste sous quelques pour cent de l'énergie de déformation.

## Où lire les contraintes

1. Les contraintes sont les plus précises aux points de Gauss (superconvergence pour les éléments réguliers).
2. Aux nœuds, elles sont extrapolées puis moyennées. Elles y sont moins justes, surtout au bord du modèle.
3. Exemple : barre 1D en éléments linéaires sous charge répartie. L'effort normal EF est exact au milieu de chaque élément (point de Gauss à 1 point) et faux aux nœuds.
