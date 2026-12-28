---
schema_version: 0
id: cours-aeroacoustique
type: cours
titre: Aéroacoustique
domaine: acoustique
sous_domaine: aeroacoustique
niveau: 2
statut: brouillon
symboles: {t: temps, x_i: position, rho: fluide, u_i: vitesse, "p'": fluctuation, W: puissance, U: ecoulement, L: ecoulement, M: mach, 'n': exposant}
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

## Exemple : effet de la vitesse

1. Un ventilateur tourne 20 % plus vite. Son bruit vient des pales (dipôle, $n = 6$) : $60\log_{10}(1{,}2) \approx +4{,}8$ dB.
2. Un jet libre double sa vitesse (quadripôle, $n = 8$) : $80\log_{10} 2 \approx +24$ dB.
3. Même doublement pour une source dipolaire : +18 dB seulement.
4. Conséquence : réduire la vitesse est le levier le plus fort. −10 % de vitesse de jet donne environ −3,7 dB.

## Exemple : qui domine à faible Mach

1. Écoulement à $M = 0{,}1$ autour d'un obstacle.
2. Rapport quadripôle/dipôle $\sim M^2 = 0{,}01$, soit environ −20 dB.
3. Le bruit de turbulence libre est donc négligeable. On traite d'abord les surfaces : bord de fuite, grille, obstacle dans le sillage.

## Surfaces mobiles

1. L'équation de Ffowcs Williams-Hawkings étend Curle aux surfaces en mouvement (pales, rotors).
2. Bruit d'épaisseur (monopôle) : déplacement du fluide par le volume de la pale.
3. Bruit de charge (dipôle) : efforts de la pale sur le fluide, stationnaires et instationnaires.
4. Terme quadripolaire : turbulence et non-linéarités autour de la pale, important à Mach élevé.
5. À faible Mach de bout de pale, les sources stationnaires en rotation rayonnent très mal. Les efforts instationnaires dominent.

## Exemple : hélice aérienne et hélice marine

1. Hélice d'avion, bout de pale à $M \approx 0{,}7$ : le bruit d'épaisseur et de charge stationnaire domine. On l'entend aux harmoniques de la fréquence de passage des pales.
2. Hélice marine : vitesse de bout de pale environ 30 m/s, soit $M \approx 0{,}02$ dans l'eau. Les sources stationnaires en rotation rayonnent très mal.
3. Le bruit vient alors des efforts instationnaires : sillage non uniforme, turbulence entrante, cavitation.
