---
schema_version: 0
id: cours-continus
type: cours
titre: Milieux continus
domaine: vibrations
sous_domaine: continus
niveau: 1
statut: brouillon
symboles: {rho: solide, A: section, E: young, I: quadratique, L: longueur, c: son, T: corde, mu: lineique, x: position, w: fleche, t: temps, 'n': continus, f: frequence, S: aire, h: epaisseur, D: flexion}
---

## Modèles

1. Corde : $c = \sqrt{T/\mu}$, ondes non dispersives.
2. Barre en traction-compression : $c_L = \sqrt{E/\rho}$, environ 5100 m/s pour l'acier.
3. Poutre d'Euler-Bernoulli : $EI\,\partial_x^4 w + \rho A\,\partial_t^2 w = 0$.
4. Timoshenko ajoute le cisaillement et l'inertie de rotation. Utile quand la longueur d'onde approche quelques épaisseurs.

## Ondes de flexion

$$k_f^4 = \omega^2 \frac{\rho A}{EI}$$

1. Vitesse de phase : $c_\varphi = \omega/k_f \propto \sqrt\omega$. L'onde est dispersive.
2. Vitesse de groupe : $c_g = 2c_\varphi$.

## Poutres simples

$$f_n = \frac{(\beta_n L)^2}{2\pi L^2}\sqrt{\frac{EI}{\rho A}}$$

1. Bi-appuyée : $\beta_n L = n\pi$, donc $f_n \propto n^2$.
2. Encastrée-libre : $\beta_1 L = 1{,}875$, $\beta_2 L = 4{,}694$.
3. Libre-libre et encastrée-encastrée : $\beta_1 L = 4{,}730$.

## Densité modale

1. Poutre en flexion : $n(f) \propto 1/\sqrt f$.
2. Plaque mince : $n = \dfrac{S}{2}\sqrt{\dfrac{\rho h}{D}}$ modes par hertz, indépendante de $f$.
