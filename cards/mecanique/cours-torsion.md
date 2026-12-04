---
schema_version: 0
id: cours-torsion
type: cours
titre: Torsion et cisaillement
domaine: mecanique
sous_domaine: torsion-cisaillement
niveau: 1
statut: brouillon
---

## Arbre circulaire

$$\tau_\mathrm{max} = \frac{T\,R}{J}, \quad \theta = \frac{T L}{G J}$$

1. Moment quadratique polaire, arbre plein : $J = \pi d^4/32$.
2. D'où $\tau_\mathrm{max} = 16\,T/(\pi d^3)$.
3. Module de cisaillement : $G = E/(2(1+\nu))$. Acier : $G \approx 80\,\mathrm{GPa}$.
4. Doubler $d$ divise $\tau$ par 8 et $\theta$ par 16.

## Sections ouvertes et fermées

1. Tube mince fermé : $J \approx 2\pi R^3 t$.
2. Même tube fendu (section ouverte) : $J \approx \tfrac13 (2\pi R)\,t^3$.
3. Rapport : $3(R/t)^2$. Une section ouverte est des centaines à des milliers de fois plus souple en torsion.
4. Profilés en I, U, cornières : sections ouvertes, mauvaises en torsion.

## Cisaillement en flexion

$$\tau = \frac{V\,S(y)}{I\,b}$$

1. $V$ : effort tranchant. $S(y)$ : moment statique de la partie au-dessus de $y$.
2. La contrainte est nulle aux fibres extrêmes et maximale sur l'axe neutre.
3. Rectangle : $\tau_\mathrm{max} = 1{,}5\,V/A$. Cercle plein : $4/3$. Tube mince : $2$.
