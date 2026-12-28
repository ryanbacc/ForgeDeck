---
schema_version: 0
id: cours-systemes-lineaires
type: cours
titre: Systèmes linéaires et transformées
domaine: maths
sous_domaine: systemes-lineaires
niveau: 1
statut: brouillon
symboles: {h: impulsionnelle, x: signal, t: temps, tau: retard, delta: dirac, f: fonction, a: facteur, 'y': sortie, 'Y': spectre, H: frf, X: spectre, 'N': nombre, M: taille, s: laplace, zeta: amortissement, E: esperance, B: bande}
---

## Distribution de Dirac

1. $\int \delta(t)\,\mathrm{d}t = 1$. Si $t$ est en secondes, $\delta(t)$ est en $\mathrm{s^{-1}}$.
2. Filtrage : $\int f(t)\,\delta(t - t_0)\,\mathrm{d}t = f(t_0)$.
3. Changement d'échelle : $\delta(at) = \delta(t)/|a|$.
4. La réponse impulsionnelle $h(t)$ est la réponse à $\delta(t)$.

## Convolution

1. Système linéaire invariant : $y = h * x$.

$$(h*x)(t) = \int h(\tau)\,x(t-\tau)\,\mathrm{d}\tau$$

2. Théorème : la convolution devient un produit en fréquence, $Y = H X$.
3. En discret, la FFT donne une convolution circulaire. Il faut compléter par des zéros jusqu'à $N + M - 1$.

## Transformée de Laplace

1. $H(s) = Y(s)/X(s)$, conditions initiales nulles.
2. Pôles : racines du dénominateur. Stable si tous les pôles ont une partie réelle négative.
3. Oscillateur : $s = -\zeta\omega_0 \pm j\omega_0\sqrt{1-\zeta^2}$.
4. Sur l'axe imaginaire, $s = j\omega$ donne la FRF.

## Corrélation et Wiener-Khintchine

1. Autocorrélation : $R_{xx}(\tau) = E[x(t)\,x(t+\tau)]$.
2. Wiener-Khintchine : la DSP est la transformée de Fourier de $R_{xx}$.
3. Bruit blanc : $R_{xx}$ est un Dirac. Bande limitée $B$ : sinus cardinal, premier zéro en $1/(2B)$.
4. Intercorrélation : son pic donne le retard entre deux signaux.
