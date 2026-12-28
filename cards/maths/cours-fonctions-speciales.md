---
schema_version: 0
id: cours-fonctions-speciales
type: cours
titre: Fonctions de Bessel et de Hankel
domaine: maths
sous_domaine: fonctions-speciales
niveau: 1
statut: brouillon
symboles: {c: son, a: rayon, k: onde, r: distance, D: directivite, theta: axe, x: argument, 'n': entier, t: temps}
---

## Équation de Bessel

1. Le laplacien en coordonnées cylindriques, avec séparation des variables, donne l'équation de Bessel d'ordre $n$.
2. Ses solutions régulières en $r = 0$ sont les fonctions $J_n$.
3. Les solutions singulières en $r = 0$ sont les fonctions $Y_n$ (Neumann).

## Zéros utiles

1. Premier zéro de $J_0$ : $j_{0,1} \approx 2{,}405$.
2. Premier zéro de $J_1$ : $j_{1,1} \approx 3{,}832$.
3. Membrane circulaire fixée au bord, mode $(0,1)$ :

$$f_{01} = \frac{j_{0,1}\,c}{2\pi a}$$

## Fonctions de Hankel

1. Définition :

$$H_n^{(2)} = J_n - jY_n$$

2. Avec la convention $e^{j\omega t}$, $H_0^{(2)}(kr)$ est l'onde cylindrique sortante.
3. Comportement pour $kr \gg 1$ :

$$H_0^{(2)}(kr) \approx \sqrt{\frac{2}{\pi kr}}\,e^{-j(kr-\pi/4)}$$

4. L'amplitude décroît en $1/\sqrt{r}$ : −3 dB par doublement de distance.

## Piston bafflé

1. Directivité en champ lointain :

$$D(\theta) = \frac{2J_1(x)}{x}$$

2. Avec $x = ka\sin\theta$. Premier zéro pour $x = 3{,}832$.
