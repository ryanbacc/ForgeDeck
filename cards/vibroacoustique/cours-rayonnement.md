---
schema_version: 0
id: cours-rayonnement
type: cours
titre: Rayonnement des structures
domaine: vibroacoustique
sous_domaine: rayonnement-plaques
niveau: 1
statut: brouillon
symboles: {sigma: rayonnement, W: puissance, rho: fluide, c: son, S: aire, v: vitesse, f_c: coincidence}
---

## Facteur de rayonnement

$$\sigma = \frac{W}{\rho c\, S\, \langle \overline{v^2} \rangle}$$

1. Au-dessus de $f_c$ : $\sigma \approx 1$. La plaque rayonne comme un piston.
2. Près de $f_c$ : $\sigma$ dépasse 1, pic de coïncidence.
3. Sous $f_c$ : $\sigma \ll 1$.

## Court-circuit acoustique

1. Sous $f_c$, l'onde de flexion est plus courte que l'onde acoustique.
2. Les zones voisines en opposition de phase s'annulent.
3. Seules les zones non compensées rayonnent : les coins (modes de coin), puis les bords (modes de bord).

## Excitation ponctuelle

1. Une force ponctuelle crée un rayonnement local, même sur une plaque infinie.
2. Sous $f_c$, plaque infinie mince :

$$W = \frac{\rho_0\, F_\mathrm{eff}^2}{2\pi c_0\, m''^2}$$

3. Cette puissance ne dépend pas de la fréquence ni de la raideur de la plaque.
