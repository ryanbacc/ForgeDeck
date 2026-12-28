---
schema_version: 0
id: cours-coques
type: cours
titre: Coques cylindriques
domaine: vibroacoustique
sous_domaine: coques
niveau: 2
statut: brouillon
symboles: {f_r: anneau, a: rayon, E: young, rho: solide, nu: poisson, 'n': circonferentiel, m: coque}
---

## Fréquence d'anneau

$$f_r = \frac{c_L}{2\pi a}$$

1. $a$ : rayon. $c_L = \sqrt{E/(\rho(1-\nu^2))}$ : célérité longitudinale de plaque.
2. À $f_r$, la longueur d'onde longitudinale égale la circonférence. L'anneau « respire » sur son mode $n = 0$.
3. Sous $f_r$ : la courbure couple flexion et membrane. La coque est plus raide qu'une plaque.
4. Au-dessus : elle se comporte comme une plaque plane.

## Modes

1. Mode $(m, n)$ : $m$ demi-ondes axiales, $n$ ondes circonférentielles.
2. Faible $n$ : déformation surtout membranaire, raide. Fort $n$ : flexion pure, raide aussi.
3. Le mode le plus bas a donc un $n$ intermédiaire (souvent 3 à 8). Les fréquences ne croissent pas avec $n$ dans l'ordre.

## Rayonnement et isolation

1. Sous $f_r$, la raideur de courbure élève le rayonnement par rapport à une plaque plane.
2. L'indice d'affaiblissement d'un cylindre présente un creux à $f_r$ et un autre à la fréquence critique.

## Coques raidies

1. Couples circulaires et lisses longitudinales découpent la tôle en panneaux.
2. Quand la longueur d'onde de flexion devient plus petite que l'espacement des raidisseurs, les panneaux vibrent comme des plaques indépendantes.
3. Un raidissage périodique crée des bandes passantes et des bandes atténuées.

## Coque immergée

1. L'eau ajoute une masse par mode, d'environ $\rho_e\,a/n$ par unité de surface pour $n \ge 1$.
2. Les modes à faible $n$ baissent le plus.
3. Le couplage fluide amortit aussi par rayonnement, surtout près de $f_r$.
