---
schema_version: 0
id: cours-energie
type: cours
titre: Méthodes énergétiques et hyperstatisme
domaine: mecanique
sous_domaine: energie
niveau: 2
statut: brouillon
symboles: {U: energie, E: young, I: quadratique, x: position, m: lineique, w: fleche, 'N': normal, A: section, M: flechissant, T: torsion, G: cisaillement, J: torsion, alpha: cisaillement, V: tranchant, L: longueur, F: force, delta: fleche, C: constante, R: appui, q: repartie, RL: appui}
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

## Exemple : flèche d'une console

1. Console de longueur $L$, force $F$ en bout. Moment à la distance $x$ du bout : $M = F x$.
2. $U = \int_0^L F^2x^2/(2EI)\,dx = F^2L^3/(6EI)$.
3. $\delta = \partial U/\partial F = F L^3/(3EI)$ : on retrouve la formule classique.
4. Rotation en bout : ajouter un couple fictif $C$, $M = Fx + C$, dériver par rapport à $C$, poser $C = 0$. On obtient $F L^2/(2EI)$.

## Hyperstatisme

1. Degré d'hyperstatisme (problème plan) : nombre d'inconnues de liaison moins 3.
2. On remplace les liaisons en trop par des inconnues. On écrit une équation de compatibilité par inconnue : déplacement nul à l'appui.
3. Avec Castigliano : $\partial U/\partial R = 0$ pour chaque réaction hyperstatique $R$.

## Exemple : poutre encastrée et appuyée

1. Poutre encastrée à gauche, appui simple à droite, charge répartie $q$. Inconnues : 3 à l'encastrement, 1 à l'appui. Degré : $4 - 3 = 1$.
2. On enlève l'appui. On le remplace par une force $R$ vers le haut.
3. Flèche de la console sous $q$ : $qL^4/(8EI)$. Remontée sous $R$ : $RL^3/(3EI)$.
4. Compatibilité (flèche nulle à l'appui) : $R = 3qL/8$. L'encastrement reprend les $5qL/8$ restants.

## Méthode de Rayleigh

$$\omega^2 \approx \frac{\int EI\,(w'')^2\,dx}{\int m\,w^2\,dx}$$

1. On choisit une forme $w(x)$ qui respecte les conditions aux limites géométriques. La déformée statique est un bon choix.
2. Le quotient donne toujours une valeur **supérieure ou égale** à la première pulsation propre exacte.
3. Une forme raisonnable donne une erreur de quelques pour cent.

## Exemple : console à masse répartie

1. Forme choisie : déformée statique sous force en bout, $w = x^2(3L - x)$.
2. Le quotient donne $\omega \approx 3{,}568\sqrt{EI/(mL^4)}$.
3. Valeur exacte : $1{,}875^2 = 3{,}516$. Erreur : +1,5 %, et bien par excès.
4. Avec une parabole simple $w = x^2$, l'erreur monte à +27 % : la forme doit ressembler au vrai mode.
