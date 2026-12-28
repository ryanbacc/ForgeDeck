---
schema_version: 0
id: cours-fourier
type: cours
titre: Séries et transformée de Fourier
domaine: maths
sous_domaine: fourier
niveau: 1
statut: brouillon
symboles: {T: duree, 'n': entier, A: amplitude, x: signal, t: temps, tau: retard, X: spectre, f: frequence, f_s: echantillonnage, k: entier, 'N': nombre, Delta f: pas}
---

## Série de Fourier

1. Un signal de période $T$ se décompose en raies aux fréquences $n/T$.
2. Carré symétrique d'amplitude $A$ : harmoniques impaires, d'amplitude $4A/(n\pi)$.
3. Triangle : harmoniques impaires, en $1/n^2$.
4. Plus le signal est régulier, plus son spectre décroît vite.

## Transformée de Fourier

1. Retard : $x(t - \tau) \to X(f)\,e^{-j2\pi f\tau}$. Le module ne change pas.
2. Dilatation : un signal court a un spectre large.
3. Parseval : $\int |x|^2\,\mathrm{d}t = \int |X|^2\,\mathrm{d}f$.

## Échantillonnage

1. Shannon : $f_s > 2 f_\mathrm{max}$.
2. Une fréquence $f$ au-delà de $f_s/2$ apparaît en $|f - k f_s|$ (repliement).
3. Un filtre anti-repliement analogique est obligatoire avant le convertisseur.

## Résolution

1. Durée d'observation $T = N/f_s$. Résolution : $\Delta f = 1/T = f_s/N$.
2. Augmenter $f_s$ à $N$ fixé dégrade la résolution.
3. Le zéro-padding interpole le spectre. Il n'améliore pas la résolution.
