---
schema_version: 0
id: cours-complexes
type: cours
titre: Nombres complexes et notation harmonique
domaine: maths
sous_domaine: complexes
niveau: 1
statut: brouillon
symboles: {z: complexe, a: reel, b: imaginaire, varphi: phase, x: signal, t: temps, X: amplitude, A: complexe, B: complexe}
---

## Formes

1. Algébrique : $z = a + jb$. Exponentielle : $z = |z|\,e^{j\varphi}$.
2. Module : $|z| = \sqrt{a^2 + b^2}$.
3. Argument : $\varphi = \mathrm{atan2}(b, a)$. Le simple $\arctan(b/a)$ se trompe de quadrant si $a < 0$.
4. $|z_1 z_2| = |z_1||z_2|$ et $\arg(z_1 z_2) = \arg z_1 + \arg z_2$.

## Notation harmonique

1. Convention des ingénieurs : $x(t) = \mathrm{Re}(X e^{j\omega t})$.
2. Convention des physiciens : $x(t) = \mathrm{Re}(X e^{-i\omega t})$. Les phases changent de signe.
3. $X$ est une amplitude crête complexe : module = amplitude, argument = phase.

## Dérivation et intégration

1. En $e^{j\omega t}$ : dériver = multiplier par $j\omega$, soit une avance de $90{}^\circ$.
2. Intégrer = diviser par $j\omega$, soit un retard de $90{}^\circ$.
3. En $e^{-i\omega t}$ : dériver = multiplier par $-i\omega$.

## Moyennes

1. $\langle a\,b \rangle = \tfrac12 \mathrm{Re}(A B^*)$, avec $A$ et $B$ en amplitudes crête.
2. Cas particulier : $\langle x^2 \rangle = \tfrac12 |X|^2$, donc $x_\mathrm{eff} = |X|/\sqrt2$.
