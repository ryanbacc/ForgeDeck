---
schema_version: 0
id: cours-couche-limite
type: cours
titre: Excitation par couche limite turbulente
domaine: vibroacoustique
sous_domaine: couche-limite
niveau: 2
statut: brouillon
symboles: {Gamma: coherence, L_x: correlation, L_y: correlation, k: onde}
---

## Pression pariétale

1. Sous une couche limite turbulente, la paroi subit une pression fluctuante aléatoire.
2. Les structures turbulentes sont convectées à la vitesse $U_c \approx 0{,}6$ à $0{,}8\,U_\infty$.
3. Le spectre ponctuel $\Phi_{pp}(\omega)$ est donné par des modèles empiriques (Goody, Chase).

## Modèle de Corcos

1. La cohérence décroît de façon exponentielle avec la séparation :

$$\Gamma = e^{-|\xi_x|/L_x}\,e^{-|\xi_y|/L_y}$$

2. Elle porte une phase de convection :

$$\times\,e^{-j\omega\xi_x/U_c}$$

3. Longueurs de corrélation :

$$L_x = \frac{U_c}{\alpha_x\,\omega}$$

$$L_y = \frac{U_c}{\alpha_y\,\omega}$$

4. Valeurs usuelles : $\alpha_x \approx 0{,}1$ à $0{,}12$, $\alpha_y \approx 0{,}7$ à $0{,}8$.

## Domaine en nombre d'onde

1. Le spectre présente un pic convectif en $k_c = \omega/U_c$.
2. Pour $k \ll k_c$, c'est le domaine sous-convectif. Le niveau y est bien plus faible.
3. Une structure filtre le spectre : elle répond surtout aux nombres d'onde proches des siens.
4. Dans l'eau, à vitesse modérée, les nombres d'onde de flexion sont très inférieurs à $k_c$.
5. Corcos surestime le niveau sous-convectif. D'autres modèles (Chase) le corrigent.

## Capteur

1. Un hydrophone de grande taille moyenne la pression sur sa surface.
2. Les petites structures turbulentes se compensent : le bruit d'écoulement mesuré baisse.
