---
schema_version: 0
id: cours-torsion
type: cours
titre: Torsion et cisaillement
domaine: mecanique
sous_domaine: torsion-cisaillement
niveau: 1
statut: brouillon
symboles: {T: torsion, R: rayon, J: torsion, theta: torsion, L: longueur, G: cisaillement, tau: cisaillement, V: tranchant, S: statique, 'y': fibre, I: quadratique, b: largeur, d: diametre, E: young, nu: poisson, t: epaisseur, A: section}
---

## Arbre circulaire

$$\tau_\mathrm{max} = \frac{T\,R}{J}, \quad \theta = \frac{T L}{G J}$$

1. Moment quadratique polaire, arbre plein : $J = \pi d^4/32$.
2. D'où $\tau_\mathrm{max} = 16\,T/(\pi d^3)$.
3. Module de cisaillement : $G = E/(2(1+\nu))$. Acier : $G \approx 80\,\mathrm{GPa}$.
4. Doubler $d$ divise $\tau$ par 8 et $\theta$ par 16.

## Exemple : arbre de transmission

1. Arbre plein en acier, $d = 40$ mm, couple $T = 500\,\mathrm{N{\cdot}m}$.
2. $\tau_\mathrm{max} = 16 \times 500/(\pi \times 0{,}04^3) \approx 40$ MPa.
3. $J = \pi d^4/32 \approx 2{,}5\cdot10^{-7}\,\mathrm{m^4}$. Angle : $\theta/L \approx 0{,}025$ rad/m, soit 1,4° par mètre.
4. Avec $d = 50$ mm : $\tau$ tombe à 20 MPa, l'angle à 0,6° par mètre.
5. Un arbre creux de même masse est plus efficace : la matière près du centre travaille peu.

## Sections ouvertes et fermées

1. Tube mince fermé : $J \approx 2\pi R^3 t$.
2. Même tube fendu (section ouverte) : $J \approx \tfrac13 (2\pi R)\,t^3$.
3. Rapport : $3(R/t)^2$. Une section ouverte est des centaines à des milliers de fois plus souple en torsion.
4. Profilés en I, U, cornières : sections ouvertes, mauvaises en torsion.

## Exemple : tube fendu

1. Tube de rayon moyen 25 mm, épaisseur 2 mm.
2. Rapport des rigidités fermé/ouvert : $3 \times (25/2)^2 \approx 470$.
3. Expérience simple : un rouleau de carton se tord difficilement. Fendu sur sa longueur, il se tord à la main.
4. Un caisson fermé (aile d'avion, châssis) est donc bien meilleur en torsion qu'un profilé en U de même masse.

## Cisaillement en flexion

$$\tau = \frac{V\,S(y)}{I\,b}$$

1. $V$ : effort tranchant. $S(y)$ : moment statique de la partie au-dessus de $y$.
2. La contrainte est nulle aux fibres extrêmes et maximale sur l'axe neutre.
3. Rectangle : $\tau_\mathrm{max} = 1{,}5\,V/A$. Cercle plein : $4/3$. Tube mince : $2$.

## Exemple : poutre rectangulaire

1. Section 50 × 100 mm, effort tranchant $V = 10$ kN.
2. Contrainte moyenne : $V/A = 2$ MPa. Maximum sur l'axe neutre : $1{,}5 \times 2 = 3$ MPa.
3. Comparaison : avec un moment de quelques kN·m, la contrainte de flexion vaut des dizaines de MPa. Le cisaillement compte surtout pour les poutres courtes, le bois et les âmes minces.
