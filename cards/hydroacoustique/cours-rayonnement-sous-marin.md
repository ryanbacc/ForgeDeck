---
schema_version: 0
id: cours-rayonnement-sous-marin
type: cours
titre: Sources et rayonnement sous-marin
domaine: hydroacoustique
sous_domaine: rayonnement
niveau: 1
statut: brouillon
symboles: {k: onde, d: entraxe, R_0: rayleigh, a: rayon, lambda: onde, p: pression, h: immersion, varphi: site, theta: axe, r: distance}
---

## Sources élémentaires

1. Monopôle : variation de volume. Rayonnement omnidirectionnel.
2. Dipôle : deux monopôles en opposition, ou une force fluctuante. Directivité en $\cos\theta$.
3. Quadripôle : deux dipôles opposés, ou contraintes turbulentes. Encore moins efficace.

Source compacte de taille $d$ ($kd \ll 1$), à intensité de monopôle égale :

$$\frac{W_\mathrm{dip}}{W_\mathrm{mono}} \approx \frac{(kd)^2}{3}$$

Le quadripôle perd encore un facteur de l'ordre de $(kd)^2$.

## Champ proche d'un piston

Piston de rayon $a$. Distance de Rayleigh :

$$R_0 = \frac{\pi a^2}{\lambda}$$

1. Avant $R_0$ : maxima et minima sur l'axe, pas de décroissance en $1/r$.
2. Après $R_0$ : champ lointain, décroissance en $1/r$, directivité stable.

## Surface libre (miroir de Lloyd)

1. La surface impose $p = 0$ : source image de signe opposé.
2. Source à la profondeur $h$, rasance $\varphi$, champ lointain :

$$|p| \propto 2\left|\sin(kh\sin\varphi)\right|$$

3. Si $kh \ll 1$, la source se comporte comme un dipôle vertical : champ faible près de l'horizontale.
