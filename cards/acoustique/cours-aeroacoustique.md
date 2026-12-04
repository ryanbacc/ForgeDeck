---
schema_version: 0
id: cours-aeroacoustique
type: cours
titre: Aéroacoustique
domaine: acoustique
sous_domaine: aeroacoustique
niveau: 2
statut: brouillon
---

## Analogie de Lighthill

1. On réécrit les équations de Navier-Stokes sous la forme d'une équation des ondes avec un second membre :

$$\frac{\partial^2\rho'}{\partial t^2} - c_0^2\Delta\rho' = \frac{\partial^2 T_{ij}}{\partial x_i\partial x_j}$$

2. Tenseur de Lighthill : $T_{ij} = \rho u_i u_j + (p' - c_0^2\rho')\delta_{ij} - \tau_{ij}$.
3. L'équation est exacte. L'approximation vient du modèle de $T_{ij}$ : souvent $T_{ij} \approx \rho_0 u_i u_j$ (écoulement à faible Mach, isentropique).
4. Le milieu de propagation est au repos. Les effets de l'écoulement sur la propagation sont dans le terme source.

## Lois de puissance

1. Turbulence libre (quadripôle, Lighthill) : $W \propto \rho_0 U^8 L^2/c_0^5$.
2. Écoulement sur une surface rigide (dipôle, Curle) : $W \propto \rho_0 U^6 L^2/c_0^3$.
3. Débit ou volume variable (monopôle) : $W \propto \rho_0 U^4 L^2/c_0$.
4. Rapport dipôle/quadripôle $\sim 1/M^2$ : à faible Mach, les surfaces dominent.
5. Augmentation de niveau quand la vitesse passe de $U_1$ à $U_2$ : $10\,n\log_{10}(U_2/U_1)$ avec $n = 4$, 6 ou 8.

## Surfaces mobiles

1. L'équation de Ffowcs Williams-Hawkings étend Curle aux surfaces en mouvement (pales, rotors).
2. Bruit d'épaisseur (monopôle) : déplacement du fluide par le volume de la pale.
3. Bruit de charge (dipôle) : efforts de la pale sur le fluide, stationnaires et instationnaires.
4. Terme quadripolaire : turbulence et non-linéarités autour de la pale, important à Mach élevé.
5. À faible Mach de bout de pale, les sources stationnaires en rotation rayonnent très mal. Les efforts instationnaires dominent.
