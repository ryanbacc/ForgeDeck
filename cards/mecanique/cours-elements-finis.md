---
schema_version: 0
id: cours-elements-finis
type: cours
titre: Méthode des éléments finis
domaine: mecanique
sous_domaine: elements-finis
niveau: 1
statut: brouillon
---

## Formulation

1. Forme forte : équation locale. Forme faible : on multiplie par une fonction test et on intègre par parties.
2. Les déplacements imposés (Dirichlet) sont imposés à l'espace des solutions. Les efforts imposés (Neumann) apparaissent naturellement dans le second membre.
3. En mécanique, c'est le principe des travaux virtuels.

## Éléments

1. Fonctions de forme : interpolation du champ entre les nœuds.
2. Linéaires : champ de contrainte constant par élément. Quadratiques : bien meilleurs en flexion.
3. Intégration de Gauss : $n$ points intègrent exactement un polynôme de degré $2n - 1$.

## Assemblage

1. On somme les matrices élémentaires dans $K$ et $M$ globales.
2. Une structure libre a 6 modes de corps rigide : $K$ est singulière.
3. Masse cohérente : surestime les fréquences. Masse concentrée : les sous-estime en général.

## Qualité

1. Vérifier la convergence : raffiner et comparer.
2. Verrouillage : éléments linéaires trop raides en flexion mince ou en quasi-incompressible.
3. Éviter les éléments très déformés ou très allongés. Raffiner près des gradients.
