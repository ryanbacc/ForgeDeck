---
schema_version: 0
id: cours-elements-finis
type: cours
titre: Méthode des éléments finis
domaine: mecanique
sous_domaine: elements-finis
niveau: 1
statut: brouillon
symboles: {'n': gauss, K: matrice, M: matrice, E: young, A: section, L: longueur, rho: solide, c: son, h: maille}
---

## Formulation

1. Forme forte : équation locale. Forme faible : on multiplie par une fonction test et on intègre par parties.
2. Les déplacements imposés (Dirichlet) sont imposés à l'espace des solutions. Les efforts imposés (Neumann) apparaissent naturellement dans le second membre.
3. En mécanique, c'est le principe des travaux virtuels.

## Éléments

1. Fonctions de forme : interpolation du champ entre les nœuds.
2. Linéaires : champ de contrainte constant par élément. Quadratiques : bien meilleurs en flexion.
3. Intégration de Gauss : $n$ points intègrent exactement un polynôme de degré $2n - 1$.

## Exemple : points de Gauss

1. Élément de barre quadratique : la matrice de raideur contient des produits de dérivées de degré 1, soit un polynôme de degré 2.
2. 2 points de Gauss suffisent ($2n - 1 = 3 \geq 2$).
3. Intégration réduite (1 point de moins que l'exacte) : parfois utilisée contre le verrouillage, mais elle peut créer des modes parasites à énergie nulle (« hourglass »).

## Assemblage

1. On somme les matrices élémentaires dans $K$ et $M$ globales.
2. Une structure libre a 6 modes de corps rigide : $K$ est singulière.
3. Masse cohérente : surestime les fréquences. Masse concentrée : les sous-estime en général.

## Exemple : un seul élément de barre

1. Barre encastrée-libre, un élément linéaire. $K = EA/L$, une seule inconnue au bout libre.
2. Masse cohérente : $M = \rho A L/3$. $\omega = \sqrt3\,c/L \approx 1{,}732\,c/L$.
3. Masse concentrée : $M = \rho A L/2$. $\omega = \sqrt2\,c/L \approx 1{,}414\,c/L$.
4. Exact : $\omega = (\pi/2)\,c/L \approx 1{,}571\,c/L$. La masse cohérente donne +10 %, la masse concentrée −10 %.
5. Structure libre-libre : les 6 premières « fréquences » sortent proches de 0 Hz (par exemple $10^{-3}$ Hz). C'est normal : ce sont les modes de corps rigide.

## Qualité

1. Vérifier la convergence : raffiner et comparer.
2. Verrouillage : éléments linéaires trop raides en flexion mince ou en quasi-incompressible.
3. Éviter les éléments très déformés ou très allongés. Raffiner près des gradients.

## Exemple : étude de convergence

1. On calcule une fréquence propre avec trois maillages, de taille $h$, $h/2$, $h/4$.
2. Exemple de résultats : 412 Hz, 401 Hz, 398 Hz. Écarts : 11 Hz puis 3 Hz.
3. L'écart diminue d'environ 4 fois quand $h$ est divisé par 2 : convergence d'ordre 2. On peut estimer la valeur limite (extrapolation de Richardson) : environ 397 Hz.
4. Règle courante en dynamique : au moins 6 éléments linéaires (ou 3 quadratiques) par longueur d'onde à la plus haute fréquence utile.
