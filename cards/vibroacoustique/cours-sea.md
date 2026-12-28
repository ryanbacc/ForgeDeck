---
schema_version: 0
id: cours-sea
type: cours
titre: Analyse statistique de l'énergie
domaine: vibroacoustique
sous_domaine: sea
niveau: 2
statut: brouillon
symboles: {E: energie, 'N': modes, n_i: densite, 'n': densite, S: aire, h: epaisseur, f: frequence, V: volume, c: son}
---

## Hypothèses

1. On découpe le système en sous-systèmes : plaques, poutres, cavités.
2. Inconnue : l'énergie vibratoire moyenne de chaque sous-système, par bande de fréquence.
3. Il faut beaucoup de modes par bande (au moins 3 à 5), un couplage faible et des excitations non corrélées.
4. Les modes d'une bande ont la même énergie : équipartition. Énergie modale : $E/N$.

## Facteurs de perte

1. Perte interne $\eta_i$ : puissance dissipée $\omega\,\eta_i\,E_i$.
2. Couplage $\eta_{ij}$ : puissance transmise de $i$ vers $j$, $\omega\,\eta_{ij}\,E_i$.
3. Réciprocité : $n_i\,\eta_{ij} = n_j\,\eta_{ji}$, avec $n$ la densité modale.
4. Puissance nette : $P_{ij} = \omega\,\eta_{ij}\,n_i\,(E_i/n_i - E_j/n_j)$. L'énergie va du sous-système à forte énergie modale vers le plus faible.

## Densités modales

1. Plaque : $n = \dfrac{S\sqrt3}{c_L\,h}$, indépendante de la fréquence.
2. Poutre en flexion : $n \propto 1/\sqrt f$.
3. Cavité : $n = \dfrac{4\pi V f^2}{c^3}$, croît comme $f^2$.

## Bilan et limites

1. Pour chaque sous-système : puissance injectée = puissance dissipée + puissance nette transmise.
2. Deux sous-systèmes, excitation sur 1 : $\dfrac{E_2}{E_1} = \dfrac{\eta_{12}}{\eta_2 + \eta_{21}}$.
3. La SEA donne une moyenne sur un ensemble de systèmes semblables. En basse fréquence, avec peu de modes, l'écart à la réalité devient grand : on passe aux éléments finis.
