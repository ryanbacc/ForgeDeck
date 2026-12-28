---
schema_version: 0
id: cours-sdof
type: cours
titre: Oscillateur à un degré de liberté
domaine: vibrations
sous_domaine: sdof
niveau: 1
statut: brouillon
symboles: {m: masse, x: deplacement, c: amortissement, k: raideur, F: force, t: temps, X: deplacement, r: rapport, zeta: amortissement, T: transmissibilite, Q: surtension, eta: pertes, 'n': periodes, delta: decrement, x_i: crete, Delta f: mi-puissance, f_0: propre}
---

## Équation et grandeurs

$$m\ddot x + c\dot x + kx = F(t)$$

1. Pulsation propre : $\omega_0 = \sqrt{k/m}$.
2. Amortissement réduit : $\zeta = c / (2\sqrt{km}) = c/c_c$.
3. Pseudo-pulsation (réponse libre) : $\omega_d = \omega_0\sqrt{1-\zeta^2}$.
4. Facteur de qualité et facteur de perte : $Q = 1/(2\zeta)$, $\eta = 2\zeta$ à la résonance.

## Réponse libre

L'enveloppe décroît en $e^{-\zeta\omega_0 t}$.

1. Décrément logarithmique sur $n$ périodes : $\delta = \frac1n \ln\frac{x_i}{x_{i+n}}$.
2. $\zeta = \delta/\sqrt{4\pi^2+\delta^2} \approx \delta/2\pi$.
3. Décroissance de 60 dB : $T_{60} = \ln(1000)/(\zeta\omega_0) \approx 2{,}2/\Delta f$.

## Réponse forcée

Avec $r = \omega/\omega_0$, sous force d'amplitude constante :

$$\frac{X}{F/k} = \frac{1}{\sqrt{(1-r^2)^2 + (2\zeta r)^2}}$$

1. Pic en déplacement : $r = \sqrt{1-2\zeta^2}$.
2. Pic en vitesse : exactement $r = 1$.
3. Pic en accélération : $r = 1/\sqrt{1-2\zeta^2}$.
4. Amplification au pic : $\approx Q = 1/(2\zeta)$. Bande à −3 dB : $\Delta f \approx 2\zeta f_0$.

## Transmissibilité

$$T = \sqrt{\frac{1 + (2\zeta r)^2}{(1-r^2)^2 + (2\zeta r)^2}}$$

1. $T = 1$ à $r = \sqrt2$ pour tout $\zeta$.
2. Isolation seulement pour $r > \sqrt2$. Au-delà, l'amortissement dégrade l'isolation.
3. Loin au-dessus : $T \approx 1/r^2$ (−12 dB par octave) si $\zeta$ est faible.

## Ordres de grandeur

1. Flèche statique $\delta_{st}$ : $f_0 = \frac{1}{2\pi}\sqrt{g/\delta_{st}} \approx 15{,}8/\sqrt{\delta_{st}[\mathrm{mm}]}$ Hz.
2. Métal seul : $\zeta \approx 0{,}001$ à $0{,}01$. Plots élastomères : $\zeta \approx 0{,}05$ à $0{,}15$.

## Amortissement structural

Modèle $k(1+j\eta)$ : énergie dissipée par cycle $\pi\eta kX^2$, indépendante de la fréquence. Il n'est valable qu'en régime harmonique : en temporel, il n'est pas causal.
