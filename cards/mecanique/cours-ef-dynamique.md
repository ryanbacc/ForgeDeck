---
schema_version: 0
id: cours-ef-dynamique
type: cours
titre: Éléments finis en dynamique
domaine: mecanique
sous_domaine: elements-finis
niveau: 2
statut: brouillon
symboles: {M: matrice, x: deplacement, C: amortissement, K: matrice, F: vecteur, t: temps, varphi: mode, alpha: rayleigh, beta: newmark, zeta: amortissement, omega_1: premier, gamma: newmark, c: son, h: maille}
---

## Équation du mouvement

$$M\ddot x + C\dot x + Kx = F(t)$$

1. $M$ : masse (cohérente ou concentrée). $K$ : raideur. $C$ : amortissement.
2. Trois analyses courantes : modale, harmonique, temporelle.

## Analyse modale

$$(K - \omega^2 M)\,\varphi = 0$$

1. On obtient les pulsations propres $\omega_i$ et les modes $\varphi_i$.
2. Normalisation par la masse : $\varphi_i^T M \varphi_i = 1$. Alors $\varphi_i^T K \varphi_i = \omega_i^2$.
3. Les modes sont orthogonaux par rapport à $M$ et à $K$.
4. Masse modale effective : part de la masse qui participe à un mode, pour une excitation par la base. On garde assez de modes pour cumuler environ 90 % de la masse dans chaque direction.

## Superposition modale

1. On écrit $x = \sum q_i\,\varphi_i$. Chaque $q_i$ obéit à un oscillateur à 1 ddl.
2. On garde les modes jusqu'à 1,5 à 2 fois la plus haute fréquence utile.
3. Les modes coupés manquent surtout en statique : la réponse quasi statique est trop faible. Correction : terme statique résiduel (« correction statique »).

## Exemple : combien de modes

1. On veut la réponse d'un support jusqu'à 200 Hz.
2. On calcule les modes jusqu'à 300 à 400 Hz.
3. Si la masse effective cumulée verticale n'atteint que 60 %, un mode important manque (souvent un mode local de masse lourde). On monte la limite ou on ajoute la correction statique.

## Amortissement de Rayleigh

$$C = \alpha M + \beta K$$

$$\zeta(\omega) = \frac{\alpha}{2\omega} + \frac{\beta\,\omega}{2}$$

1. On choisit $\alpha$ et $\beta$ pour obtenir $\zeta$ voulu à deux fréquences.
2. Entre ces deux fréquences, $\zeta$ est plus faible. En dehors, il est plus fort.

## Exemple : régler Rayleigh

1. Objectif : $\zeta = 2\,\%$ à 10 Hz et à 100 Hz.
2. $\alpha = 2\zeta\omega_1\omega_2/(\omega_1+\omega_2) \approx 2{,}28\,\mathrm{s^{-1}}$. $\beta = 2\zeta/(\omega_1+\omega_2) \approx 5{,}8\cdot10^{-5}$ s.
3. Résultat : 2 % à 10 et 100 Hz, mais 1,2 % à 30 Hz et 5,5 % à 300 Hz.
4. Les modes hauts sont donc trop amortis. Pour une réponse riche en hautes fréquences, préférer l'amortissement modal (un $\zeta$ par mode) quand le solveur le permet.

## Calcul temporel

1. Implicite (Newmark, $\gamma = 1/2$, $\beta = 1/4$) : stable quel que soit le pas. On résout un système à chaque pas. Le pas est choisi pour la précision : environ 20 pas par période de la plus haute fréquence utile.
2. Explicite (différences centrées) : pas de système à résoudre si $M$ est diagonale. Stable seulement si $\Delta t < 2/\omega_\mathrm{max}$, soit environ le temps de traversée du plus petit élément par l'onde.
3. Choix : explicite pour les chocs, crashs, explosions (phénomènes brefs, très non linéaires). Implicite pour les réponses lentes ou longues.

## Exemple : pas de temps explicite

1. Acier, $c \approx 5000$ m/s. Plus petit élément : 10 mm.
2. $\Delta t \lesssim h/c = 2$ µs.
3. Simuler 10 ms demande 5000 pas. Un seul élément de 1 mm divise le pas par 10 pour tout le modèle. D'où l'intérêt de vérifier le plus petit élément, ou d'utiliser le « mass scaling » avec prudence.
