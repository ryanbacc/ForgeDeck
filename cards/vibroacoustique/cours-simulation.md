---
schema_version: 0
id: cours-simulation
type: cours
titre: Simulation numérique en acoustique et vibrations
domaine: vibroacoustique
sous_domaine: numerique
niveau: 1
statut: brouillon
symboles: {zeta: amortissement, h: maille, c: son, T: duree}
---

## Maillage

1. Règle : au moins 6 éléments linéaires (ou 3 quadratiques) par longueur d'onde.
2. En vibration, prends la longueur d'onde de **flexion**. Elle est souvent bien plus courte que l'onde acoustique.
3. Sur un grand domaine, l'erreur de dispersion s'accumule : il faut plus d'éléments.

## Domaines infinis

1. Éléments de frontière (BEM) : seul le bord est maillé. Problème extérieur : non-unicité aux fréquences propres de la cavité intérieure (méthodes CHIEF, Burton-Miller).
2. PML : couche absorbante qui entoure le domaine fini. Mal dimensionnée, elle réfléchit.
3. Éléments infinis : décroissance imposée hors du domaine.

## Couplage fluide-structure

1. Formulation déplacement-pression : matrices non symétriques.
2. Dans l'eau, le couplage est fort : on ne peut pas calculer la structure seule.

## Vérification et validation

1. Vérifier : résoudre juste les équations (convergence, cas analytique).
2. Valider : résoudre les bonnes équations (comparaison à l'essai).
3. Bilan d'énergie : puissance injectée = puissance dissipée + rayonnée.

## Pas de calcul

1. Harmonique : le pas en fréquence doit être bien plus fin que la bande à −3 dB, $2\zeta f_n$.
2. Temporel explicite : $\Delta t \le h/c$ (CFL). Résolution spectrale : $1/T$.
