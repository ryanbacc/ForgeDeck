---
schema_version: 0
id: cours-edo-analyse
type: cours
titre: Équations différentielles et analyse
domaine: maths
sous_domaine: edo
niveau: 1
statut: brouillon
symboles: {x: inconnue, tau: constante, t: temps, zeta: amortissement, A: matrice, lambda: propre, 'n': petit, varepsilon: petit, T: duree}
---

## Premier ordre

1. $\dot x + x/\tau = 0$ : $x = x_0\,e^{-t/\tau}$.
2. À $t = \tau$ : 37 %. À $3\tau$ : 5 %. À $4{,}6\tau$ : 1 %.

## Régime forcé

1. Solution = solution homogène (transitoire) + solution particulière (permanent).
2. En régime sinusoïdal, la solution particulière se trouve en notation complexe.
3. Le transitoire décroît en $e^{-\zeta\omega_0 t}$ : il dure longtemps si l'amortissement est faible.

## Systèmes linéaires

1. $\dot{\mathbf{x}} = A\mathbf{x}$ : solution en $e^{\lambda t}$, $\lambda$ valeurs propres de $A$.
2. Stable si toutes les parties réelles sont négatives. Oscillant si les $\lambda$ sont complexes.
3. Un oscillateur d'ordre 2 s'écrit comme un système d'ordre 1 de taille 2.

## Analyse

1. Développements utiles : $(1 + x)^n \approx 1 + nx$, $\ln(1 + x) \approx x$, $\sin x \approx x$.
2. $20\log_{10}(1 + \varepsilon) \approx 8{,}69\,\varepsilon$ dB.
3. Valeur moyenne : $\frac1T\int x\,\mathrm{d}t$. Valeur efficace : $\sqrt{\frac1T\int x^2\,\mathrm{d}t}$.
4. Analyse dimensionnelle : une loi physique ne combine que des groupes sans dimension.
5. Logarithmes : $\log_{10} 2 \approx 0{,}301$, $\log_{10} 3 \approx 0{,}477$, $\log_{10} 5 \approx 0{,}699$.
