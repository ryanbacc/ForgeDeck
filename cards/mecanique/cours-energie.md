---
schema_version: 0
id: cours-energie
type: cours
titre: Méthodes énergétiques et hyperstatisme
domaine: mecanique
sous_domaine: energie
niveau: 2
statut: brouillon
---

## Énergie de déformation

1. Traction : $U = \int N^2/(2EA)\,dx$.
2. Flexion : $U = \int M^2/(2EI)\,dx$.
3. Torsion : $U = \int T^2/(2GJ)\,dx$.
4. Effort tranchant : $U = \int \alpha V^2/(2GA)\,dx$. Rectangle : $\alpha = 1{,}2$.

## Théorème de Castigliano

$$\delta_i = \frac{\partial U}{\partial F_i}$$

1. Le déplacement au point d'application d'une force, dans sa direction, est la dérivée de $U$ par rapport à cette force.
2. Pour un déplacement sans force : ajouter une force fictive, dériver, puis l'annuler.

## Hyperstatisme

1. Degré d'hyperstatisme (problème plan) : nombre d'inconnues de liaison moins 3.
2. On remplace les liaisons en trop par des inconnues. On écrit une équation de compatibilité par inconnue : déplacement nul à l'appui.
3. Avec Castigliano : $\partial U/\partial R = 0$ pour chaque réaction hyperstatique $R$.

## Méthode de Rayleigh

$$\omega^2 \approx \frac{\int EI\,(w'')^2\,dx}{\int m\,w^2\,dx}$$

1. On choisit une forme $w(x)$ qui respecte les conditions aux limites géométriques. La déformée statique est un bon choix.
2. Le quotient donne toujours une valeur **supérieure ou égale** à la première pulsation propre exacte.
3. Une forme raisonnable donne une erreur de quelques pour cent.
